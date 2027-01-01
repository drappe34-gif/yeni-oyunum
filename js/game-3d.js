(()=>{
if(!window.THREE)return;
const T=THREE;let r;try{r=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}catch(_){return}
const el=r.domElement;el.style.cssText="position:absolute;pointer-events:none";cv.parentNode.insertBefore(el,cv);
if(getComputedStyle(cv).position==="static")cv.style.position="relative";
let kayip=false;el.addEventListener("webglcontextlost",()=>{kayip=true;el.remove();window.govdeGizle=false});
const sc=new T.Scene(),cam=new T.PerspectiveCamera(66,1,.1,200);
sc.add(new T.HemisphereLight(0xffffff,0x445533,.85));const gun_=new T.DirectionalLight(0xfff0cc,.75);gun_.position.set(4,9,3);sc.add(gun_);
const M={},mat=c=>M[c]||(M[c]=new T.MeshLambertMaterial({color:c}));
const yap={zemin:new T.MeshLambertMaterial(),yaprak:new T.MeshLambertMaterial(),kaya:new T.MeshLambertMaterial()};
const KUTU=new T.BoxGeometry(1,1,1),TOP=new T.SphereGeometry(1,12,8),TAS=new T.DodecahedronGeometry(1),KONI=new T.ConeGeometry(1,1,7),DISK=new T.CylinderGeometry(1,1,1,16);
const koy=(p,g,c,x_,y,z,sx,sy=sx,sz=sx)=>{const m=new T.Mesh(g,typeof c==="string"?mat(c):c);m.position.set(x_,y,z);m.scale.set(sx,sy,sz);p.add(m);return m};
const grup=(p=sc)=>{const g=new T.Group();p.add(g);return g};

koy(sc,KUTU,yap.zemin,0,-.35,-60,60,.4,160);koy(sc,KUTU,"#7a6a58",0,-.14,-60,6,.14,160);
for(const s of[-1,0,1])for(const a of[-.45,.45])koy(sc,KUTU,new T.MeshPhongMaterial({color:"#cfd6df",shininess:90}),s*1.8+a,.02,-60,.09,.09,160);
const tr=grup();for(let i=0;i<70;i++)for(const s of[-1,0,1])koy(tr,KUTU,"#6a4330",s*1.8,-.05,8-i*1.1,1.4,.08,.4);
const N=8,L=12,seg=[];
for(let i=0;i<N;i++){const g=grup();seg.push(g);
 for(const y of[-1,1]){
  koy(g,DISK,"#6b4a2f",y*4.6,.7,-2,.18,1.5);koy(g,KONI,yap.yaprak,y*4.6,2.3,-2,1.1,2.4);
  koy(g,TAS,yap.kaya,y*(6.5+i%3),.8,-7,1.4,1.8+i%3,1.6);
  koy(g,DISK,"#33384a",y*3.4,1,-8,.06,2);koy(g,TOP,new T.MeshBasicMaterial({color:"#ffdc7a"}),y*3.4,2.05,-8,.17);
 }
 if(i%2===0){for(const y of[-1,1])koy(g,KUTU,"#4a5068",y*3,1.9,0,.14,3.8,.14);koy(g,KUTU,"#4a5068",0,3.8,0,6.2,.12,.12);for(const s of[-1,0,1])koy(g,KUTU,"#22263a",s*1.8,3.5,-6,.02,.02,L)}
 if(i%4===1){const y=i%8===1?-1:1;for(let k=0;k<3;k++)koy(g,KUTU,"#c9a66b",y*8,.5+k*1.1,-4,3.4-k,1,3-k*.7);koy(g,KONI,"#b5533c",y*8,4,-4,1.5,1)}
 if(i%4===3){const y=i%8===3?-1:1;koy(g,KUTU,yap.kaya,y*9,3,-4,3,6,4);koy(g,KUTU,new T.MeshBasicMaterial({color:"#9fe3ff",transparent:true,opacity:.8}),y*7.4,3,-4,.1,6,1.4);koy(g,DISK,"#5cc4e8",y*7,-.1,-4,2,.1)}
 if(i%3===0)for(const a of[-1,1])koy(g,KUTU,"#aeb6c2",a*.9,.01,-6,.08,.07,6).rotation.y=a*.28;
}
const zep=grup();koy(zep,TOP,"#d8624a",0,0,0,2.2,.8,.8);koy(zep,KUTU,"#5a3b2e",0,-.9,0,1,.3,.4);
const kuslar=[0,1,2].map(i=>{const g=grup();for(const a of[-1,1])koy(g,KUTU,"#f4f4f4",a*.2,0,0,.4,.04,.15).rotation.z=a*.4;return g});

function model(tip,o){
 const g=grup();
 if(tip==="coin"){const m=koy(g,DISK,new T.MeshPhongMaterial({color:"#ffd23f",emissive:"#6a4a00"}),0,0,0,.2,.07,.2);m.rotation.x=Math.PI/2}
 else if(tip==="mermi")koy(g,TOP,new T.MeshBasicMaterial({color:"#fff4a8"}),0,.45,0,.13);
 else if(tip==="meteor"){g.tas=koy(g,TAS,"#ff6a2a",0,.25,0,.28);koy(g,KUTU,new T.MeshBasicMaterial({color:"#ff3b3b",transparent:true,opacity:.4}),0,.06,0,1.4,.01,1.4)}
 else if(tip==="kartal"){koy(g,TOP,"#5a3a2a",0,1,0,.25,.22,.4);g.kanat=[-1,1].map(a=>koy(g,KUTU,"#7a5238",a*.5,1,0,.7,.05,.3))}
 else if(tip==="yilan"){for(let i=0;i<5;i++)koy(g,TOP,"#4c9a3c",(i-2)*.22,.1,Math.sin(i*2)*.15,.15);koy(g,TOP,"#d8e04a",.55,.18,0,.14)}
 else if(tip==="domuz"){koy(g,TOP,"#8a5a44",0,.25,0,.45,.28,.4);koy(g,TOP,"#c98a7a",0,.22,.4,.14);for(const a of[-1,1])koy(g,KONI,"#fff",a*.18,.2,.45,.04,.18)}
 else if(tip==="kaya"||tip==="lav")koy(g,TAS,tip==="lav"?"#e8541e":yap.kaya,0,.22,0,.45,.36,.4);
 else if(tip==="v"){const c=["#d7412f","#2f7fd7","#2faa66","#e0a21f"][o.renk],L_=o.len/100,bas=o.rampa?1.8:0;
  koy(g,KUTU,c,0,.5,-(bas+L_)/2,1.6,.8,L_-bas);koy(g,KUTU,"#dfe6ee",0,.92,-(bas+L_)/2,1.4,.06,L_-bas);
  for(let z=bas+.5;z<L_-.4;z+=1.1)for(const a of[-1,1]){koy(g,KUTU,"#bfe8ff",a*.81,.62,-z,.02,.3,.6);koy(g,DISK,"#222",a*.6,.12,-z,.16,.15,.16).rotation.z=Math.PI/2}
  if(o.rampa){const h=Math.hypot(1.8,.9);koy(g,KUTU,"#ffd23f",0,.43,-.9,1.6,.08,h).rotation.x=Math.atan(.5)}
  else{koy(g,KUTU,"#bfe8ff",0,.65,.02,1.1,.3,.02);if(o.hizli)for(const a of[-1,1])koy(g,TOP,new T.MeshBasicMaterial({color:"#fff7b0"}),a*.5,.3,.03,.12)}}
 else if(tip==="g"){koy(g,TOP,({jetpack:"#ff7a2f",ayakkabi:"#4dff9a",miknatis:"#ff4d6d",kalkan:"#6fd6ff",x2:"#ffd23f"})[o.tip],0,.6,0,.3);koy(g,TAS,"#fff",0,1.05,0,.1)}
 else if(tip==="boss"){koy(g,TOP,"hsl("+(DN()*47)%360+",55%,35%)",0,0,0,1.1,1,.9);for(const a of[-1,1]){koy(g,TOP,"#ffe14a",a*.4,.2,.82,.2);koy(g,KONI,"#fff4df",a*.6,1,0,.2,.8)}g.kanat=[-1,1].map(a=>koy(g,KUTU,"#2a0f22",a*1.8,0,0,1.6,.1,.7))}
 else{const[a,b,c]={b:[0,.45,"#ff4d2e"],u:[.7,1.5,"#ffd23f"],c:[.35,.6,"#c08bff"]}[tip];
  for(const s of[-.75,.75])koy(g,KUTU,"#222b45",s,b/2,0,.1,b,.1);koy(g,KUTU,c,0,(a+b)/2,0,1.6,b-a,.15);
  for(let i=-2;i<3;i++)koy(g,KUTU,"#fff",i*.32,b-.08,.09,.14,.12,.01)}
 return g;
}
const havuz=new Map();let kare=0;
function es(o,tip,s,y,z){let m=havuz.get(o);if(!m){m=model(tip,o);havuz.set(o,m)}m.kare=kare;m.position.set(s*1.8,y,-z/100);return m}

const oyuncu=grup(),golge=koy(sc,DISK,new T.MeshBasicMaterial({color:"#000",transparent:true,opacity:.35}),0,.06,0,.5,.01,.4);
const kalkanM=koy(sc,TOP,new T.MeshBasicMaterial({color:"#8fe3ff",transparent:true,opacity:.25}),0,0,0,.85);
const takipci=grup();koy(takipci,DISK,"#1b2140",0,.6,0,.3,1.1);koy(takipci,TOP,"#f1c7a0",0,1.35,0,.22);koy(takipci,DISK,"#1b2140",0,1.55,0,.3,.14);
let glb=null,mix=null,klip={},simdiki="",govde=null;
if(location.protocol!=="file:"&&T.GLTFLoader)new T.GLTFLoader().load("assets/kizil-tilki.glb",d=>{
 govde=d.scene;const b=new T.Box3().setFromObject(govde),h=b.max.y-b.min.y||1,o=1.4/h;
 govde.scale.setScalar(o);govde.position.y=-b.min.y*o;govde.rotation.y=Math.PI;govde.traverse(n=>n.frustumCulled=false);
 oyuncu.add(govde);mix=new T.AnimationMixer(govde);
 for(const ad of["Run","Jump","Roll","Slide","Hit","Happy"]){const c=d.animations.find(a=>a.name.toLowerCase().includes(ad.toLowerCase()));if(c)klip[ad]=mix.clipAction(c)}
 glb=oyuncu;
},undefined,()=>{});
function oynat(ad){
 if(ad===simdiki)return;const y=klip[ad]||klip.Run,e=klip[simdiki]||klip.Run;simdiki=ad;if(!y||y===e)return;
 if(e)e.fadeOut(.12);y.reset().fadeIn(.12).play();
}

let son=performance.now(),kx=0,boy="",oncekiVy=0,takla=0,takip=0,oncekiCan=5,dunya=-1,inis=0,onceki=0;
const v3=new T.Vector3(),c2=ciz;
const ciz3=()=>{
 const sim=performance.now(),dt=Math.min(.05,(sim-son)/1000);son=sim;kare++;
 const calis=!dur&&!reklamDurak,d=DN(),D_=DUNYA[d],[sb,ogeler,guc_]=window.RAY();
 if(d!==dunya){dunya=d;sc.background=new T.Color(D_[1]);sc.fog=new T.Fog(D_[2],SIS.includes(d)?6:22,SIS.includes(d)?35:75);yap.zemin.color.set(D_[4]);yap.yaprak.color.set(D_[3]);yap.kaya.color.set(D_[3]).lerp(new T.Color("#999"),.5);
  document.body.style.background=`linear-gradient(${D_[1]},${D_[4]} 60%,${D_[5]})`}
 const olc=cv.offsetWidth+","+cv.offsetHeight+","+cv.offsetLeft+","+cv.offsetTop;
 if(olc!==boy&&cv.offsetWidth){boy=olc;r.setPixelRatio(Math.min(1.5,devicePixelRatio));r.setSize(cv.offsetWidth,cv.offsetHeight);el.style.left=cv.offsetLeft+"px";el.style.top=cv.offsetTop+"px";cam.aspect=cv.offsetWidth/cv.offsetHeight;cam.updateProjectionMatrix()}
 const yz=yol*1.7/100;tr.position.z=yz%1.1;
 seg.forEach((g,i)=>g.position.z=((yz-i*L)%(N*L)+N*L)%(N*L)-N*L+14);
 zep.position.set(Math.sin(sim/9000)*12,9,-45);kuslar.forEach((k,i)=>k.position.set(Math.sin(sim/3000+i*2)*7,5+i*.5,-22-i*4));
 for(const k of kayalar){const m=es(k,k.tur,k.s,0,k.z);if(m.kanat)m.kanat.forEach((w,i)=>w.rotation.z=(i?-1:1)*Math.sin(sim/90)*.5)}
 for(const m of meteorlar)es(m,"meteor",m.s,0,m.z).tas.position.y=.25+Math.max(0,m.z*.3)/100;
 for(const c of coinler)es(c,"coin",c.s,c.y/100+.15,c.z).rotation.y=sim/200;
 for(const m of mermiler)es(m,"mermi",m.s,0,m.z);
 for(const o of sb)es(o,o.sb,o.s,0,o.z);
 for(const o of ogeler)es(o,"g",o.s,0,o.z).rotation.y=sim/300;
 if(boss){const m=es(boss,"boss",boss.s,2+Math.sin(sim/500)*.2,boss.z);m.kanat.forEach((w,i)=>w.rotation.z=(i?-1:1)*Math.sin(sim/130)*.5)}
 for(const[o,m]of havuz)if(m.kare!==kare){sc.remove(m);havuz.delete(o)}
 const px=tilki*1.8,py=yuk/100,hava=py>.04;
 if(calis){
  if(vy>oncekiVy+200&&onceki>5)takla=.5;oncekiVy=vy;
  if(onceki>20&&(!hava||vy===0))inis=.18;onceki=yuk;
  if(can<oncekiCan)takip=4;oncekiCan=can;takla-=dt;takip-=dt;inis-=dt;
 }
 const ucd=!!glb&&HN()===0&&RENK[0]==="#e8462b";
 oyuncu.visible=ucd;window.govdeGizle=ucd;
 oyuncu.position.set(px,py,0);oyuncu.rotation.z=-kayma/3000;
 const ez_=Math.max(0,inis),hz=hava&&vy>0?.08:0;oyuncu.scale.set(1+ez_*.8-hz*.5,1-ez_+hz,1+ez_*.8-hz*.5);
 if(ucd){
  oynat(!oyun&&kalan<=0?"Happy":koruma>1.2?"Hit":kay>0?"Slide":takla>0?"Roll":hava?"Jump":"Run");
  if(kay>0&&!klip.Slide){oyuncu.scale.y*=.5;oyuncu.scale.z*=1.3}
  govde.rotation.x=takla>0&&!klip.Roll?-(.5-takla)*12.6:0;
  if(mix&&calis)mix.update(dt*(oyun?1+Math.min(.5,sure/120):.5));
 }
 golge.position.set(px,.06,0);golge.scale.x=golge.scale.z=.45/(1+py*.5);golge.visible=ucd;
 kalkanM.visible=oyun&&kalkan>0;kalkanM.position.set(px,py+.65,0);
 takipci.visible=takip>0;takipci.position.set(px*.7,0,2.6-Math.min(1,takip/2));
 const hizli=oyun?Math.min(1,sure/60)+(guc_.jetpack>0?1:0):0;
 kx+=(px*.6-kx)*Math.min(1,dt*6);
 const sar=sarsinti>0&&titre?(Math.random()-.5)*.15:0;
 cam.position.set(kx+sar,3.5+py*.6+sar,5.2);cam.lookAt(kx*.7,.9+py*.4,-4);
 const fov=66+(titre?hizli*6:0);if(Math.abs(cam.fov-fov)>.1){cam.fov+=(fov-cam.fov)*.05;cam.updateProjectionMatrix()}
 r.render(sc,cam);
 v3.set(px,py,0).project(cam);
 const ex=(v3.x+1)/2*W-TX,ey=(1-v3.y)/2*H-(TY-yuk);
 x.clearRect(0,0,W,H);x.save();x.translate(ex,ey);if(oyun||!ucd)tilkiCiz();for(const q of parca){x.fillStyle=q.renk;x.fillRect(q.x,q.y,5,5)}x.restore();
 x.strokeStyle="#fff8";x.lineWidth=2;if(titre&&hizli>.3)for(let i=0;i<14;i++){const y_=i%2?1:-1,m=(yol*2+i*71)%200,a=W/2+y_*(W*.3+m*.6),b=180+(i*47)%300+m*.4;x.beginPath();x.moveTo(a,b);x.lineTo(a+y_*30*hizli,b+14*hizli);x.stroke()}
 const yazi=(m,y,b,c="#ffd23f")=>{x.textAlign="center";x.font="bold "+b+"px Trebuchet MS,sans-serif";x.lineWidth=4;x.strokeStyle="#141a38";x.strokeText(m,W/2,y);x.fillStyle=c;x.fillText(m,W/2,y)};
 if(boss){x.fillStyle="#0008";x.fillRect(W/2-100,160,200,12);x.fillStyle="#ff4d5e";x.fillRect(W/2-100,160,200*boss.can/boss.max,12);yazi(BOSS[d],150,18)}
 if(oyun&&bildiri.t>0)yazi(bildiri.m,205,28);
 if(oyun&&afis>0){yazi("LVL "+bolum,290,52);yazi(DUNYA[d][0]+" · "+GOREV(bolum)[0],320,16,"#fff")}
 let y_=220;for(const[ad,s]of[["Jetpack",guc_.jetpack],["Süper Ayakkabı",guc_.ayakkabi],["2x Skor",guc_.x2],["Kaykay",guc_.kaykay]])if(s>0){x.textAlign="left";x.font="bold 14px sans-serif";x.fillStyle="#fff";x.fillText(ad+" "+Math.ceil(s),12,y_+=20)}
 const h=[3,16].includes(d)?"#fff":KUM.includes(d)?"#e8c078":SIS.includes(d)?"#cfd8e0":"";
 if(h){x.fillStyle=h;for(let i=0;i<50;i++)x.fillRect((i*83)%W,(yol*.5+i*131)%H,3,3)}
};
ciz=()=>{if(kayip)return c2();try{ciz3()}catch(e){console.warn("3D kapatildi: "+e);kayip=true;el.remove();window.govdeGizle=false;c2()}};
})();
