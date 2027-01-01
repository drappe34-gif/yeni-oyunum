(()=>{
const AYAR={
 powerups:{"jetpack":{"sure":6,"renk":"#ff7a2f","ad":"Jetpack"},"ayakkabi":{"sure":10,"renk":"#4dff9a","ad":"Süper Ayakkabı"},"miknatis":{"sure":12,"renk":"#ff4d6d","ad":"Mıknatıs"},"kalkan":{"sure":8,"renk":"#6fd6ff","ad":"Kalkan"},"x2":{"sure":10,"renk":"#ffd23f","ad":"2x Skor"},"kaykay":{"sure":8,"renk":"#c08bff","ad":"Kaykay","bedel":2}},
 patterns:[[["v",-1,0,600,1],["b",0,0],["u",1,0]],[["v",0,0,700,1],["c",-1,250],["b",1,250]],[["v",-1,0,500],["v",1,0,500],["c",0,200]],[["u",-1,0],["u",0,0],["b",1,0]],[["v",1,0,900,1],["v",0,450,600],["b",-1,300]],[["c",-1,0],["c",0,0],["c",1,0]]],
 levels:{"ilkDesen":3,"aralik":6,"enKisaAralik":3.5,"dunyaBasiAzalma":0.15,"gucAraligi":9},
 themes:{"travers":"#5b3a29","ray":"#e9eef5","vagon":[["#d7412f","#8f2418"],["#2f7fd7","#1a4d8a"],["#2faa66","#176b3d"],["#e0a21f","#93660a"]]}};
for(const a in AYAR)fetch("data/"+a+".json").then(r=>r.ok?r.json():Promise.reject()).then(v=>AYAR[a]=v).catch(()=>{});
const H_=90,P=()=>AYAR.powerups,aktif=()=>oyun&&!dur&&!reklamDurak;
let sb=[],ogeler=[],t={},taban=0,desen=3,guc=7,takip=0,takla=0,kamera=0,hizli=false;

izdusum=(sx,sy,z)=>{const k=KAM/(Math.max(-200,z)+KAM);return{k,x:W/2+(sx-kamera)*LW()*k,y:UFUK+(310+yuk*.25-sy)*k}};

function carp(){
 if(kalkan>0||koruma>0)return;
 takip=5;koruma=1.5;sarsinti=.35;ses(150,.3,"sawtooth",40);patla(TX,TY-40-yuk,"#ff5a4a");
 if(t.kaykay>0){t.kaykay=0;return}
 can--;hasar++;kombo=0;yavas=.35;
}
function al_(tip){
 const s=P()[tip].sure;ses(900,.2,"triangle",1800);
 if(tip==="kalkan")kalkan=s;else if(tip==="miknatis")miknatis=s;else t[tip]=s;
 if(tip==="jetpack")for(let i=0;i<40;i++)coinler.push({s:Math.round(Math.sin(i/6)),z:400+i*140,y:250});
}
function kaykay(){
 const b=P().kaykay.bedel;
 if(!aktif()||t.kaykay>0||mermi<b)return;
 mermi-=b;al_("kaykay");
}
function desenKur(){
 const L=AYAR.levels,d=AYAR.patterns[Math.floor(R()*AYAR.patterns.length)],ayna=R()<.5?-1:1;
 let son=0;
 for(const[tip,s,dz,len=0,rampa]of d){
  const o={sb:tip,tur:"sb",s:s*ayna,z:UZAK+dz,len,rampa,renk:Math.floor(R()*4)};
  o.hizli=tip==="v"&&!rampa&&R()<.5;sb.push(o);
  if(tip==="b")for(let i=0;i<5;i++)coinler.push({s:o.s,z:o.z+(i-2)*80,y:30+90*Math.sin(Math.PI*i/4)});son=Math.max(son,dz+len);
  if(tip==="v")for(let i=220;i<len;i+=110)coinler.push({s:o.s,z:o.z+i,y:H_+30});
 }
 bekle=Math.max(bekle,1.2+son/700);
 desen=Math.max(L.enKisaAralik,L.aralik-DN()*L.dunyaBasiAzalma);
}

const g0=guncelle;
guncelle=dt=>{
 if(dur||reklamDurak)return;
 if(!oyun){g0(dt);return}
 const s0=skor,vz=Math.min(180+Z()*70,500+Z()*18)*(1+Math.floor(sure/10)*.05)*Math.min(1,.65+W/1000)*1.7*(yavas>0?.35:1);
 desen-=dt;guc-=dt;takip-=dt;takla-=dt;for(const a in t)t[a]-=dt;
 if(desen<=0&&gelecek>0&&!boss&&!(t.jetpack>0))desenKur();
 if(guc<=0){const l=["jetpack","ayakkabi","miknatis","kalkan","x2"];ogeler.push({sb:"g",tur:"sb",tip:l[Math.floor(Math.random()*5)],s:Math.floor(Math.random()*3)-1,z:UZAK});guc=AYAR.levels.gucAraligi}
 if(t.kaykay>0&&koruma<=0&&kalkan<=0){
  const i=kayalar.findIndex(k=>k.z>-40&&k.z<110&&Math.abs(tilki-k.s)<.6&&(k.tur==="kartal"?kay<=0&&yuk<80:yuk<40));
  if(i>=0){kayalar.splice(i,1);kalan--;gecilen++;carp()}
 }
 const h0=can;g0(dt);if(can<h0)takip=5;
 kamera+=(tilki*.55-kamera)*Math.min(1,dt*6);
 if(!oyun)return;
 const onceki=taban;taban=0;
 for(const o of sb){
  o.z-=vz*dt*(o.hizli?1.3:1);
  const yan=Math.abs(tilki-o.s)<.6,ic=o.z<=30&&o.z+o.len>=-30;
  if(yan&&ic&&!o.vurdu&&!(t.jetpack>0)){
   if(o.sb==="v"){
    const f=o.rampa?H_*Math.max(0,Math.min(1,-o.z/180)):H_;
    if(yuk>=f-35)taban=Math.max(taban,f);
    else if(degisim>0&&o.s===serit&&o.z<-40){serit=eski;degisim=0;tamSerit=o.s-eski;tamSure=.25;carp()}
    else{o.vurdu=true;carp()}
   }else if(o.sb==="b"?yuk<45:o.sb==="u"?kay<=0&&yuk<150:kay<=0&&yuk<60){o.vurdu=true;carp()}
  }
  if(!o.gecti&&o.z+o.len<-40){o.gecti=true;if(yan&&!o.vurdu&&!(t.jetpack>0)){kacis++;skor+=25;takip=Math.max(takip,1.5);bildiri={m:"Son anda! +25",t:.9}}}
 }
 for(const o of ogeler){o.z-=vz*dt;if(Math.abs(o.z)<50&&Math.abs(tilki-o.s)<.6&&yuk<150){al_(o.tip);o.z=-999}}
 sb=sb.filter(o=>o.z+o.len>-150);ogeler=ogeler.filter(o=>o.z>-100);
 if(t.jetpack>0){yuk=220;vy=0;hizli=true}
 else{
  if(hizli){hizli=false;koruma=1.5}
  if(taban>0&&yuk<=taban){yuk=taban;vy=0;cift=false;if(tampon>0){tampon=0;zipla()}}
  else if(onceki>0&&!taban)cift=true;
 }
 if(t.x2>0)skor+=skor-s0;
 if(tamKay&&yuk<=taban+1){tamKay=false;if(kay<=0)e0()}
 if(tamSure>0){tamSure-=dt;const h=serit+tamSerit;if(!sb.some(o=>o.sb==="v"&&o.s===h&&o.z<30&&o.z+o.len>-30&&yuk<60)){const y=tamSerit;tamSure=0;gc0(y)}}
};

window.RAY=()=>[sb,ogeler,t];
const z0=zipla;
zipla=()=>{
 if(!aktif())return;
 if(taban>0&&Math.abs(yuk-taban)<12){vy=ZIP;cift=true;kay=0;yuk+=2;ses(300,.15,"square",700)}else z0();
 if(t.ayakkabi>0&&vy>0)vy*=1.3;
};
let tamKay=false,tamSerit=0,tamSure=0;
const gc0=gec;
gec=y=>{const o=serit;gc0(y);if(aktif()&&serit===o&&Math.abs(o+y)<=1){tamSerit=y;tamSure=.25}};
const e0=egil;
egil=()=>{if(aktif()&&yuk>taban+5)takla=.45,tamKay=true;e0()};
$("egil").onpointerdown=()=>egil();

const b0=basla;
basla=async()=>{await b0();sb=[];ogeler=[];t={};taban=0;takip=0;takla=0;kamera=0;tamKay=false;tamSure=0;hizli=false;desen=AYAR.levels.ilkDesen;guc=7};

const d0=dortgen;
dortgen=(renk,s1,s2,z1,z2)=>{
 if(s2-s1<.06&&Math.abs(Math.abs((s1+s2)/2)-.5)<.01)return;
 d0(renk,s1,s2,z1,z2);
 if(s1!==-1.55)return;
 const T=AYAR.themes,k=(yol*1.7)%110;
 for(let z=UZAK-k;z>-90;z-=110)for(const s of[-1,0,1])d0(T.travers,s-.4,s+.4,z,z+35);
 for(const s of[-1,0,1])for(const r of[-.28,.25])d0(T.ray,s+r,s+r+.035,-90,UZAK*2);
 for(const s of[-.5,.5])d0("#fff6",s-.012,s+.012,300,800);
};

function yuz(renk,...n){sekil(renk,...n.flatMap(([s,y,z])=>{const p=izdusum(s,y,z);return[p.x,p.y]}))}
const e1=engelCiz;
engelCiz=k=>{
 const o=k.o;if(!o)return e1(k);
 if(o.sb==="g"){const a=P()[o.tip];oval("#fff",0,-45,30,30);oval(a.renk,0,-45,25,25);x.fillStyle="#141a38";x.font="bold 24px sans-serif";x.textAlign="center";x.fillText({jetpack:"J",ayakkabi:"A",miknatis:"M",kalkan:"K",x2:"2x"}[o.tip],0,-37);return}
 x.restore();x.save();
 const a=o.s-.44,b=o.s+.44,z=Math.max(-180,o.z);
 if(o.sb==="v"){
  const[c,d]=AYAR.themes.vagon[o.renk],son=o.z+o.len,on=o.rampa?Math.max(z,o.z+180):z,yan=o.s>kamera?a:b;
  if(son<=-180)return;
  if(on<son){
   yuz(d,[yan,0,on],[yan,H_,on],[yan,H_,son],[yan,0,son]);
   yuz(c,[a,H_,on],[b,H_,on],[b,H_,son],[a,H_,son]);
   for(let i=on+60;i<son-60;i+=150)yuz("#bfe8ff",[yan,45,i],[yan,75,i],[yan,75,i+80],[yan,45,i+80]);
  }
  if(o.rampa&&o.z+180>-180)yuz("#ffd23f",[a,0,z],[b,0,z],[b,H_,o.z+180],[a,H_,o.z+180]);
  else if(!o.rampa&&o.z>-180){yuz(c,[a,0,z],[b,0,z],[b,H_,z],[a,H_,z]);yuz("#bfe8ff",[a+.15,50,z],[b-.15,50,z],[b-.15,80,z],[a+.15,80,z])}
  return;
 }
 const[alt,ust]={b:[0,45],u:[70,150],c:[35,60]}[o.sb],renk={b:"#ff4d2e",u:"#ffd23f",c:"#c08bff"}[o.sb];
 for(const s of[a,b-.07])yuz("#222b45",[s,0,z],[s+.07,0,z],[s+.07,ust,z],[s,ust,z]);
 yuz(renk,[a,alt,z],[b,alt,z],[b,ust,z],[a,ust,z]);
 for(let s=a+.06;s<b-.14;s+=.22)yuz("#fff9",[s,ust-9,z],[s+.09,ust-9,z],[s+.14,ust,z],[s+.05,ust,z]);
 const p=izdusum(o.s,(alt+ust)/2,z);x.fillStyle="#141a38";x.textAlign="center";x.font="bold "+30*p.k+"px sans-serif";x.fillText(o.sb==="u"?"▼":o.sb==="b"?"▲":"▲▼",p.x,p.y+10*p.k);
};

const t0=tilkiCiz;
tilkiCiz=()=>{
 x.save();
 if(takla>0&&kay>0){x.translate(TX,TY-yuk-35);x.rotate((.45-takla)*14);x.translate(-TX,-TY+yuk+35)}
 if(t.kaykay>0)oval(P().kaykay.renk,TX,TY-yuk+2,44,9);
 if(t.jetpack>0)for(const i of[-1,1])oval("#ff7a2f",TX+i*22,TY-yuk-5,7,16+Math.random()*12);
 t0();x.restore();
};

const c0=ciz;
ciz=()=>{
 const asil=kayalar,v=[];
 for(const o of sb)if(o.z+o.len>-100)v.push({tur:"sb",o,s:o.s,z:Math.min(o.z+o.len,UZAK*1.19)});
 for(const o of ogeler)v.push({tur:"sb",o,s:o.s,z:o.z});
 const hiz=oyun&&titre?Math.min(1,sure/60)+(t.jetpack>0?1:0):0;
 x.save();const f=1+hiz*.025;x.translate(W/2,UFUK);x.scale(f,f);x.translate(-W/2,-UFUK);
 kayalar=asil.concat(v);try{c0()}finally{kayalar=asil;x.restore()}
 if(!oyun)return;
 if(hiz>.3){x.strokeStyle="#fff5";x.lineWidth=2;for(let i=0;i<14;i++){const yon=i%2?1:-1,m=(yol*2+i*71)%200,px=W/2+yon*(W*.3+m*.6),py=UFUK+((i*47)%300)-60+m*.4;x.beginPath();x.moveTo(px,py);x.lineTo(px+yon*30*hiz,py+14*hiz);x.stroke()}}
 if(takip>0){const px=TX+62,py=TY+75-Math.min(1,takip/2)*45;oval("#1b2140",px,py,24,34);oval("#f1c7a0",px,py-42,14,14);oval("#1b2140",px,py-53,19,6);oval("#ffd23f",px-22,py-8,7,7)}
 x.textAlign="left";x.font="bold 14px sans-serif";let y=150;
 for(const a in P()){const k=a==="kalkan"?kalkan:a==="miknatis"?miknatis:t[a];if(k>0){x.fillStyle="#141a38dd";x.fillRect(8,y,150,22);x.fillStyle=P()[a].renk;x.fillText(P()[a].ad+" "+Math.ceil(k)+" sn",15,y+16);y+=26}}
 $("kaykay").disabled=t.kaykay>0||mermi<P().kaykay.bedel;
};

let bas=null;
addEventListener("pointerdown",e=>{bas=e.pointerType!=="mouse"&&!e.target.closest("button,#panel,#menu")?{x:e.clientX,y:e.clientY,id:e.pointerId}:null});
addEventListener("pointermove",e=>{
 if(!bas||e.pointerId!==bas.id)return;
 const dx=e.clientX-bas.x,dy=e.clientY-bas.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;
 bas=null;
 if(Math.abs(dx)>Math.abs(dy))gec(Math.sign(dx));else dy<0?zipla():egil();
});
addEventListener("pointerup",e=>{if(bas&&e.pointerId===bas.id){zipla();bas=null}});
addEventListener("pointercancel",()=>bas=null);
addEventListener("keydown",e=>{if(e.code==="KeyH"&&!e.repeat)kaykay()});
$("kaykay").onclick=kaykay;
$("yazi").textContent="Kaydır veya A/D, W/Boşluk, S: şerit, zıpla, kay. H: kaykay (2 mermi). X / sol tık: ateş. Sarı rampadan vagonların üstüne çık.";
})();
