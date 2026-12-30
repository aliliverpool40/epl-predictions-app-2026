import http from "node:http";
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {clubs,fixtures} from "./fixtures.mjs";
const base=new URL("./public/",import.meta.url);
const byPair=new Map(fixtures.map(m=>[m.home+m.away,m]));
const err=(message)=>new Error(message);
const number=x=>Number.isInteger(x)&&x>=0&&x<=99;
const dateOk=x=>typeof x==="string"&&Number.isFinite(Date.parse(x))&&x.slice(0,10)>="2026-08-01"&&x.slice(0,10)<="2027-07-01";
const logo=x=>typeof x==="string"&&/^https:\/\/(imagecache\.365scores\.com|crests\.football-data\.org)\//i.test(x)?x:null;
function team(t){
 if(!t)return null;
 const s=String(t.symbol||t.tla||"").toUpperCase(),n=String(t.name||"").toLowerCase().replace(/-/g," ");
 return Object.keys(clubs).find(k=>clubs[k][1]===s)||Object.keys(clubs).find(k=>clubs[k].slice(5).some(a=>n.includes(a)))||null;
}
export function normalize(m,provider){
 const ap=provider==="365Scores";
 if(ap&&Number(m.league?.id??7)!==7)return null;
 const start=ap?m.start_time:m.utcDate;if(!dateOk(start))return null;
 const h=ap?m.home_team:m.homeTeam,a=ap?m.away_team:m.awayTeam;
 const home=team(h),away=team(a),known=byPair.get(home+away);
 if(!known)return null;
 const round=Number(ap?m.round:m.matchday);
 if(!Number.isInteger(round)||round<1||round>38||round!==known.round)return null;
 const rawStatus=String(m.status||"").toLowerCase();
 const status=rawStatus==="finished"?"finished":(["postponed","cancelled","called_off","abandoned","suspended"].includes(rawStatus)?(rawStatus==="postponed"?"postponed":"cancelled"):(["live","in_play","paused","halftime"].includes(rawStatus)?"live":"scheduled"));
 const hs=ap?m.home_score:m.score?.fullTime?.home,as=ap?m.away_score:m.score?.fullTime?.away;
 if(status==="finished"&&(!number(hs)||!number(as)))return null;
 return {id:known.id,round,home,away,start,date:start.slice(0,10),status,score:status==="finished"?[hs,as]:null,homeLogo:logo(ap?h.logo:h.crest),awayLogo:logo(ap?a.logo:a.crest),provider};
}
async function get(url,headers,fetcher=fetch){
 let res;try{res=await fetcher(url,{headers,signal:AbortSignal.timeout(30000),redirect:"error"})}catch{throw err("تعذر الاتصال بخدمة النتائج أو انتهت مهلة الاتصال.")}
 if(!res.ok)throw err(({401:"مفتاح الوصول مفقود أو غير صالح",402:"انتهى رصيد الخدمة",403:"المفتاح لا يسمح بهذا المسار",429:"تم تجاوز حد الطلبات"})[res.status]||"خطأ من المصدر ("+res.status+")");
 let json;try{json=await res.json()}catch{throw err("رد غير صالح من المصدر.")}
 if(json.success===false||!Array.isArray(json.matches))throw err("صيغة بيانات المصدر غير متوقعة.");
 return json;
}
export async function apiSh(key,fetcher=fetch){
 if(!key)throw err("لم يتم إعداد مفتاح API.SH على الخادم.");
 const found=new Map();let calls=0;
 for(const type of ["results","fixtures"]){
 let cursor=null;const seen=new Set();
 for(let page=0;page<20;page++){
 const url=new URL("https://api.api.sh/365scores/v1/league/matches");
 url.searchParams.set("league_id","7");url.searchParams.set("type",type);url.searchParams.set("language","en");url.searchParams.set("fresh","true");url.searchParams.set("raw","false");
 if(cursor)url.searchParams.set("cursor",cursor);
 const json=await get(url,{"x-api-key":key},fetcher);calls++;
 let inSeason=false;
 for(const item of json.matches){if(dateOk(item.start_time))inSeason=true;const m=normalize(item,"365Scores");if(m&&(!found.has(m.id)||m.status==="finished"))found.set(m.id,m)}
 const next=json.next_cursor;
 if(!next||seen.has(String(next))||!json.matches.length||!inSeason)break;
 seen.add(String(next));cursor=String(next);
 }
 }
 if(!found.size)throw err("لم يعثر المصدر على مباريات مطابقة لموسم 2026/27.");
 return {provider:"365Scores عبر API.SH",matches:[...found.values()],calls};
}
export async function footballData(key,fetcher=fetch){
 if(!key)throw err("لم يتم إعداد مفتاح Football-Data.org على الخادم.");
 const json=await get("https://api.football-data.org/v4/competitions/PL/matches?season=2026",{"X-Auth-Token":key},fetcher);
 const matches=json.matches.map(x=>normalize(x,"Football-Data.org")).filter(Boolean);
 if(!matches.length)throw err("لم يعثر المصدر البديل على مباريات مطابقة.");
 return {provider:"Football-Data.org",matches,calls:1};
}
export function score(p,a){
 if(!Array.isArray(p)||!Array.isArray(a)||p.length!==2||a.length!==2||![...p,...a].every(number))return null;
 return p[0]===a[0]&&p[1]===a[1]?3:Math.sign(p[0]-p[1])===Math.sign(a[0]-a[1])?1:0;
}
let cached=null,attemptAt=0,inflight=null,lastError=null;
async function synchronize(){
 if(inflight)return inflight;
 if(Date.now()-attemptAt<300000){if(lastError)throw err(lastError);if(cached)return {...cached,cached:true}}
 attemptAt=Date.now();
 inflight=(async()=>{
  let warning=null,result;
  try{result=await apiSh(process.env.APISH_KEY)}catch(e){warning=e.message;try{result=await footballData(process.env.FOOTBALL_DATA_TOKEN)}catch(f){throw err(warning+" | البديل: "+f.message)}}
  const previous=new Map((cached?.matches||[]).map(m=>[m.id,m]));for(const m of result.matches){const prev=previous.get(m.id);if(prev?.status==="finished"&&m.status!=="finished")continue;previous.set(m.id,m)}
  cached={...result,matches:[...previous.values()],updated:new Date().toISOString(),warning};lastError=null;return cached;
 })();
 try{return await inflight}catch(e){lastError=e.message;throw e}finally{inflight=null}
}
function json(res,status,data){res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(JSON.stringify(data))}
function authorized(req,res){
 const password=process.env.APP_PASSWORD;
 if(!password)return true;
 const header=String(req.headers.authorization||"");
 let supplied="";
 if(header.startsWith("Basic ")){try{supplied=Buffer.from(header.slice(6),"base64").toString("utf8").split(":").slice(1).join(":")}catch{}}
 if(supplied&&supplied===password)return true;
 res.writeHead(401,{"WWW-Authenticate":'Basic realm="Tawaqoati", charset="UTF-8"',"Cache-Control":"no-store"});res.end("تسجيل الدخول مطلوب");return false;
}
const syncHits=new Map();
export function createServer(){return http.createServer(async(req,res)=>{
 const url=new URL(req.url,"http://localhost");
 try{
 if(req.method==="GET"&&url.pathname==="/health")return json(res,200,{ok:true});
 if(!authorized(req,res))return;
 if(req.method==="GET"&&url.pathname==="/api/bootstrap")return json(res,200,{clubs,fixtures,configured:{primary:Boolean(process.env.APISH_KEY),fallback:Boolean(process.env.FOOTBALL_DATA_TOKEN)}});
 if(req.method==="POST"&&url.pathname==="/api/sync"){
 // Basic per-IP guard to limit accidental repeated credit use.
 const ip=String(req.socket.remoteAddress||"unknown"),now=Date.now(),hits=(syncHits.get(ip)||[]).filter(t=>now-t<60000);
 if(hits.length>=10)return json(res,429,{error:"تم تجاوز عدد التحديثات المسموح مؤقتاً. حاول بعد دقيقة."});
 hits.push(now);syncHits.set(ip,hits);
 // Same-origin only. Provider endpoints and credentials are never user-controlled.
 if(req.headers["sec-fetch-site"]==="cross-site")return json(res,403,{error:"طلب من موقع خارجي مرفوض"});
 try{return json(res,200,await synchronize())}catch(e){return json(res,503,{error:e.message})}
 }
 if(req.method==="GET"&&(url.pathname==="/"||url.pathname==="/index.html")){
 const content=await readFile(new URL("index.html",base));
 res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"});return res.end(content)
 }
 return json(res,404,{error:"غير موجود"});
 }catch(e){return json(res,500,{error:"حدث خطأ داخلي"})}
})}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const host=process.env.HOST||"0.0.0.0",port=Number(process.env.PORT||8080);
 createServer().listen(port,host,()=>console.log("توقعاتي: http://"+host+":"+port));
}
