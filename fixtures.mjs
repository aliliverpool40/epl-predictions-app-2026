export const clubs={
A:["أرسنال","ARS","الإمارات","Emirates Stadium","#bd243b","arsenal"],
B:["أستون فيلا","AVL","فيلا بارك","Villa Park","#84284c","aston villa"],
C:["بورنموث","BOU","فيتاليتي","Vitality Stadium","#af2437","bournemouth"],
D:["برينتفورد","BRE","جي تك كوميونيتي","Gtech Community Stadium","#bd243b","brentford"],
E:["برايتون","BHA","أمريكان إكسبريس","American Express Stadium","#1a69b5","brighton"],
F:["تشيلسي","CHE","ستامفورد بريدج","Stamford Bridge","#2153a8","chelsea"],
G:["كوفنتري سيتي","COV","كوفنتري بيلدينغ سوسايتي أرينا","Coventry Building Society Arena","#3494b7","coventry"],
H:["كريستال بالاس","CRY","سيلهرست بارك","Selhurst Park","#234ba0","crystal palace"],
I:["إيفرتون","EVE","هيل ديكنسون","Hill Dickinson Stadium","#2458ab","everton"],
J:["فولهام","FUL","كرافن كوتيج","Craven Cottage","#273139","fulham"],
K:["هال سيتي","HUL","إم كي إم","MKM Stadium","#bb7a21","hull"],
L:["إيبسويتش تاون","IPS","بورتمان رود","Portman Road","#2060ad","ipswich"],
M:["ليدز يونايتد","LEE","إيلاند رود","Elland Road","#948311","leeds"],
N:["ليفربول","LIV","أنفيلد","Anfield","#b61d32","liverpool"],
O:["مانشستر سيتي","MCI","الاتحاد","Etihad Stadium","#4189b3","manchester city","man city"],
P:["مانشستر يونايتد","MUN","أولد ترافورد","Old Trafford","#bb2836","manchester united","man utd"],
Q:["نيوكاسل يونايتد","NEW","سانت جيمس بارك","St James' Park","#252c35","newcastle"],
R:["نوتنغهام فورست","NFO","سيتي غراوند","City Ground","#b92538","nottingham forest","nott'm forest"],
S:["سندرلاند","SUN","ملعب النور","Stadium of Light","#bc2d40","sunderland"],
T:["توتنهام","TOT","توتنهام هوتسبير","Tottenham Hotspur Stadium","#243957","tottenham","spurs"]};
const raw=`2026-08-21 AG0:2000 KP1:1230 IH1 LS1 RM1 DT1:1730 EB2:1400 OC2:1400 QN2:1630 JF3:2000
2026-08-28 HO0:2000 NR1:1230 CI1 GK1 TQ1:1730 FE2:1400 MD2:1400 SJ2:1400 PL2:1630 BA3:2000
2026-09-04 LN0:2000 QC1:1230 DS1 EM1 JH1 OG1 RT1 KB1:1730 IP2:1400 AF2:1630
2026-09-12 CD0 BR0 FK0 HL0 NJ0 TI0:1730 SA0:2000 GE1:1400 PO1:1630 MQ2:2000
2026-09-18 DF0:2000 TB1:1230 EA1 IL1 QK1 RG1:1730 CN2:1400 MH2:1400 OS2:1400 JP2:1630
2026-10-10 AM0:1230 BD0 FC0 LJ0 SE0 PT0:1730 HR1:1400 KI1:1400 NO1:1630 GQ2:2000
2026-10-17 IF0:1230 DN0 JK0 OL0 QB0:1730 CS1:1400 EH1:1400 MP1:1400 RA1:1630 TG2:2000
2026-10-23 LR0:2000 BO1:1230 AI1 GJ1 FT1:1730 HQ2:1400 NE2:1400 KD2:1400 PC2:1400 SM2:1630
2026-10-31 FP0:1230 CM0 DR0 GS0 KL0 OE0 TH0:1730 BJ0:2000 NA1:1630 QI2:2000
2026-11-06 IG0:2000 MT1:1230 AK1 JQ1 RO1:1730 ED2:1400 HN2:1400 LC2:1400 SF2:1400 PB2:1630
2026-11-21 OJ0:1230 CR0 BS0 FM0 GH0 TL0 QA0:1730 KE1:1400 NP1:1630 DI2:2000
2026-11-27 RF0:2000 MG1 PD1 LB1:1730 IN2:1200 EQ2:1405 HK2:1405 JC2:1405 ST2:1405 AO2:1630
2026-12-01 GL0:2000 FH1:1930 KR1:1930 NS1:1930 OM1:1930 CE1:2015 BI1:2015 DA1:2015 QP1:2015 TJ2:2000
2026-12-05 FN0:1230 BH0 CK0 PG0 ML0 RE0:1730 DO0:2000 IJ1:1400 QS1:1400 TA1:1630
2026-12-12 JD0 LQ0 NM0 OF0:1730 AC1:1400 EI1:1400 SR1:1400 GB1:1630 HP1:1900 KT2:2000
2026-12-19 DQ0:1230 CG0 MJ0 OK0 RI0 NT0:1730 EL1:1400 SH1:1400 AP1:1630 FB2:2000
2026-12-26 BM0:1230 IS0 JE0 LD0 TC0 KN0:1730 QO0:2000 GF1:1400 PR1:1630 HA1:1900
2026-12-29 KM0:1930 TE0:1930 IO0:2015 GD1:1930 HC1:1930 JA1:1930 PS1:1930 QR1:1930 BN1:2015 LF1:2015
2027-01-01 MI0:2000 EP1:1230 AL1 DH1 NG1 RJ1 SK1 CB1:1730 FQ2:1400 OT2:1630
2027-01-05 AD0:1930 EC0:1930 IB0:1930 RK0:1930 SN0:2015 HF1:1930 JT1:1930 LG1:1930 MO1:2015 PQ2:2000
2027-01-16 GI0:1230 FS0 KA0 NH0 OR0 QJ0 BP0:1730 CL1:1400 TM1:1630 DE2:2000
2027-01-23 JB0 LK0 AQ0:1730 EO0:2000 HT1:1400 ID1:1400 RC1:1400 SG1:1400 PN1:1630 MF2:2000
2027-01-30 NI0:1230 BL0 QE0 FR0:1730 CJ1:1400 GM1:1400 KH1:1400 TS1:1400 OA1:1630 DP2:2000
2027-02-05 MC0:2000 LT1:1230 EK1 HG1 RD1 SB1 PF1:1730 IQ2:1400 JO2:1400 AN2:1630
2027-02-09 BC0:1930 HD0:1930 KS0:1930 PE0:2015 GN1:1930 IM1:1930 JR1:1930 QF1:1930 TO1:2015 LA2:2000
2027-02-20 AJ0:1230 CH0 DG0 FL0 MB0 SI0 OQ0:1730 NK1:1400 RP1:1630 ET2:2000
2027-02-26 JM0:2000 KO1:1230 GC1 HS1 IR1 LE1 QD1 TN1:1730 BF2:1400 PA2:1630
2027-03-03 CT0:2000 AH0:2000 DL0:2000 EJ0:2000 FG0:2000 MK0:2000 NB0:2000 OI0:2000 RQ0:2000 SP0:2000
2027-03-13 CQ0 BK0 FA0 GO0 HJ0 ME0 NL0 PI0 SD0 TR0
2027-03-20 AS0 DC0 EG0 IT0 JN0 KF0 LH0 OP0 QM0 RB0
2027-04-10 CO0 BE0 FJ0 GA0 HI0 MR0 NQ0 PK0 SL0 TD0
2027-04-17 AB0 DM0 EF0 IC0 JS0 KG0 LP0 OH0 QT0 RN0
2027-04-24 CA0 BG0 DJ0 FO0 IE0 MN0 PH0 QL0 RS0 TK0
2027-05-01 AT0 ER0 GP0 HB0 JI0 KC0 LM0 NF0 OD0 SQ0
2027-05-08 CP0 DB0 ES0 IK0 JL0 MA0 ON0 QG0 RH0 TF0
2027-05-15 AR0 BQ0 FI0 GT0 HE0 KJ0 LO0 ND0 PM0 SC0
2027-05-23 CF0 DK0 EN0 IA0 JG0 MS0 OB0 QH0 RL0 TP0
2027-05-30 AE0 BT0 FD0 GR0 HM0 KQ0 LI0 NC0 PJ0 SO0`;
export const fixtures=raw.split("\n").flatMap((line,i)=>{
 const [base,...tokens]=line.split(" ");
 return tokens.map((token,j)=>{
 const [p,t]=token.split(":");
 const date=new Date(Date.parse(base)+Number(p.slice(2))*86400000).toISOString().slice(0,10);
 const time=t?t.slice(0,2)+":"+t.slice(2):i<28?"15:00":null;
 const offset=date<"2026-10-25"||date>="2027-03-28"?"+01:00":"+00:00";
 return {id:`${i+1}-${j}`,round:i+1,home:p[0],away:p[1],date,start:time?new Date(date+"T"+time+":00"+offset).toISOString():null,status:"scheduled",score:null};
 });
});
