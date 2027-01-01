(()=>{
const HAVA=["yaprak","yaprak","koz","","yaprak","","koz","yildiz","yaprak","ruzgar","ruzgar","yagmur","yaprak","yagmur","ruzgar","yildiz","","koz","yildiz","koz"];
const dalga=(a,b)=>((a%b)+b)%b;
const cizgi=(renk,k,...n)=>{x.strokeStyle=renk;x.lineWidth=k;x.lineCap=x.lineJoin="round";x.beginPath();x.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)x.lineTo(n[i],n[i+1]);x.stroke()};
let kv=0,hv=0,kacisOnce=0,yanDunya=-1;

const te0=tepeler;
tepeler=(renk,taban,boy,kayma)=>{
 const d=DN(),D=DUNYA[d],gece=GECE.includes(d),tip=d%5;
 x.save();
 x.globalAlpha=.09;for(let i=0;i<5;i++)sekil("#fff3c4",W*.75-tilki*12,110,W*.1+i*W*.22,taban,W*.1+i*W*.22+45,taban);
 x.globalAlpha=gece?.16:.75;for(let i=0;i<5;i++){const px=dalga(i*190+yol*.012-kayma*.15,W+200)-100,py=50+(i*47)%100;oval("#fff",px,py,42,12);oval("#fff",px-16,py-7,22,14);oval("#fff",px+12,py-9,20,13)}
 x.globalAlpha=.45;te0(D[3],taban-12,boy+38,kayma*.25+d*37);
 x.globalAlpha=.7;
 for(let i=-1;i<W/95+2;i++){
  const px=i*95-dalga(kayma*.55,95),h=35+dalga((i+Math.floor(kayma*.55/95))*29+d*13,45),r=D[4];
  x.fillStyle=r;
  if(tip===0){x.fillRect(px,taban-h,26,h);x.fillRect(px+30,taban-h*.6,20,h*.6);for(let y=8;y<h-6;y+=12){x.fillStyle="#ffd27a";x.fillRect(px+6,taban-h+y,4,4);x.fillRect(px+16,taban-h+y,4,4)}}
  else if(tip===1){for(let k=0;k<3;k++)sekil(r,px+k*9,taban-h+k*14,px+62-k*9,taban-h+k*14,px+31,taban-h-16+k*14);x.fillRect(px+18,taban-h+30,26,h-30)}
  else if(tip===2){x.fillRect(px,taban-h,95,8);for(let k=0;k<3;k++){x.fillRect(px+k*40,taban-h,9,h)}}
  else if(tip===3){sekil(r,px,taban,px+14,taban-h,px+30,taban-h*.5,px+44,taban-h*.9,px+66,taban)}
  else{x.fillRect(px,taban-h*.6,70,h*.6);sekil("#c8503a",px-6,taban-h*.6,px+35,taban-h,px+76,taban-h*.6);oval("#fff4df",px+35,taban-h*.4,7,7)}
 }
 x.restore();
 te0(renk,taban+8,boy*.55,kayma);
};

const ce0=cevre;
cevre=(tema,D)=>{
 oval("#0004",0,0,70,12);ce0(tema,D);
 const h=DN()%4;
 if(h===0)for(let i=0;i<5;i++){oval(D[3],-60+i*22,-8,17,13);oval(["#ff7a9a","#ffd23f","#fff"][i%3],-60+i*22,-18,4,4)}
 else if(h===1){cizgi("#20263f",9,70,0,70,-120,48,-135);oval("#ffe9a0",46,-128,11,11);x.globalAlpha*=.25;oval("#ffe9a0",46,-128,30,30);x.globalAlpha/=.25}
 else if(h===2){sekil("#807a88",35,0,48,-34,72,-40,92,0);sekil("#a49eac",48,-34,72,-40,62,-14)}
 else{for(let i=0;i<4;i++)cizgi("#8a5a38",7,36+i*24,0,36+i*24,-38);cizgi("#a8744a",6,36,-28,108,-28)}
};

tilkiCiz=()=>{
 if(koruma>0&&Math.floor(koruma*10)%2)return;
 if(window.govdeGizle)return;
 const hn=HN(),[,,,,kulak,kuyruk]=HAYVAN[hn],[k,krem,koyu]=hn?HAYVAN[hn].slice(1,4):RENK;
 const t=yol/28,kos=(1-hv)*(1-kv),bob=Math.abs(Math.sin(t))*5*kos,yatik=Math.max(-.22,Math.min(.22,kayma/2200));
 oval("#0005",TX,TY,32-Math.min(18,yuk/8),9);
 x.save();x.translate(TX,TY-yuk);x.rotate(yatik);
 const es=Math.max(0,ez);x.scale(1+es*.9,1-es*.9);
 const g=1-kv*.42,kalca=-34*g-bob;
 for(const i of[-1,1]){
  const a=Math.max(0,Math.sin(t+(i>0?Math.PI:0)))*kos;
  const ax=i*(12+hv*6+kv*18),ay=-3-a*22-hv*14,dx=i*(16+hv*8+kv*10),dy=(kalca+ay)/2-a*3;
  cizgi(k,12,i*11,kalca,dx,dy,ax,ay);oval(koyu,ax,ay,8,6+kv*3);
 }
 x.translate(0,-bob+kv*22);x.scale(1+kv*.18,1-kv*.3);
 for(let i=0;i<9;i++){const u=i/8,s=Math.sin(t*.9-u*2.2)*11*u-kq*u*2;
  if(kuyruk===1){oval(krem,s*.4,-30,12,11);break}
  oval(i>6?krem:(hn===8&&i%2?koyu:k),s,-34+u*(30-hv*28),(kuyruk?6:9)+Math.sin(u*2.8)*(kuyruk?2:11),7+Math.sin(u*2.8)*7)}
 oval(k,0,-50,22,26);
 for(const i of[-1,1]){const s=Math.sin(t+(i>0?0:Math.PI))*13*kos,el=i*(34+hv*10-kv*4),ey=-44+s-hv*30+kv*14;cizgi(k,9,i*18,-62,i*29,-52+s*.4-hv*14,el,ey);oval(koyu,el,ey,6,6)}
 const by=Math.sin(t*2)*1.5*kos,kt=Math.sin(t*2-1)*.09*kos+hv*.18;
 x.translate(0,by);
 if(hn===9)for(const i of[-1,1])sekil(koyu,i*18,-52,i*68,-84-Math.sin(t)*14,i*56,-44,i*34,-34);
 for(const i of[-1,1]){x.save();x.translate(i*13,-92);x.rotate(i*(.12+kt+kv*.5));
  if(kulak===1){oval(k,0,-25,8,27);oval("#f4a7b0",0,-25,3,19)}
  else if(kulak===2)oval(koyu,i*5,-4,11,11);
  else if(kulak===3){sekil(krem,-6,0,i*10,-36,6,0)}
  else{sekil(k,-11,4,i*8,-28,12,2);sekil(koyu,i*2,-16,i*8,-28,i*9,-13)}
  x.restore()}
 oval(k,0,-80,23,20);oval(krem,-20,-73,8,7,.5);oval(krem,20,-73,8,7,-.5);
 if(hn===8)for(const y of[-58,-46])for(const i of[-1,1])oval(koyu,i*15,y,8,3,i*-.3);
 x.restore();
 if(kay>0&&yuk<2)for(let i=0;i<6;i++){const f=dalga(yol/45+i/6,1),yon=i%2?1:-1;oval("#d9b98c99",TX+yon*(20+f*34),TY-f*12,6*(1-f)+1,5*(1-f)+1);cizgi("#ffd23f",2,TX+yon*22,TY-3,TX+yon*(30+f*20),TY+f*12)}
};

const g0=guncelle;
guncelle=dt=>{
 const once=yuk;g0(dt);if(!oyun||dur||reklamDurak)return;
 const y=Math.min(1,dt*18);kv+=((kay>0?1:0)-kv)*y;hv+=((yuk>4&&vy!==0?1:0)-hv)*y;
 if(once>20&&(yuk===0||vy===0))sarsinti=Math.max(sarsinti,.07);
 if(kacis>kacisOnce)for(const i of[-1,1])patla(TX+i*38,TY-45-yuk,"#ffd23f");
 kacisOnce=kacis;
};

const c0=ciz;
ciz=()=>{
 const d=DN(),D=DUNYA[d];
 if(d!==yanDunya){yanDunya=d;document.body.style.background=`radial-gradient(circle at 10% 25%,${D[2]}99,transparent 30%),radial-gradient(circle at 92% 70%,${D[3]}cc,transparent 35%),linear-gradient(${D[1]},${D[4]} 60%,${D[5]})`}
 c0();
 const h=HAVA[d];if(!h)return;
 x.save();x.globalAlpha=.75;
 for(let i=0;i<40;i++){
  const hz=h==="yagmur"?1.6:h==="koz"?-.18:.16,py=dalga(i*97+yol*hz,H),px=dalga(i*61+(h==="ruzgar"?yol*.9:Math.sin(yol/160+i)*24),W);
  if(h==="yagmur")cizgi("#bfd8ff",1.5,px,py,px-4,py+16);
  else if(h==="ruzgar")cizgi("#fff7",1.5,px,py,px+26,py+2);
  else if(h==="yaprak")oval(i%2?"#8fcf5a":"#e0a23c",px,py,5,2.5,yol/90+i);
  else if(h==="koz")oval(i%3?"#ff8a2a":"#ffd23f",px,py,2.2,2.2);
  else oval("#dff6ff",px,py,1.6+Math.sin(yol/80+i),1.6);
 }
 x.restore();
};
})();
