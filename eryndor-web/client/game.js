const $=id=>document.getElementById(id),tus={};
let ws,durum,G,hedef=null,bolge=-1;
fetch('/shared/schemas/game.json').then(r=>r.json()).then(j=>G=j);
const al=k=>{try{return localStorage.getItem(k)}catch{return null}},koy=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const yolla=o=>ws?.readyState===1&&ws.send(JSON.stringify(o));
const log=m=>{const d=document.createElement('div');d.textContent=m;$('log').append(d);while($('log').children.length>6)$('log').firstChild.remove()};
function baglan(){
 ws=new WebSocket(location.origin.replace('http','ws'));
 ws.onopen=()=>yolla({t:'gir',token:al('eryndor_token'),ad:$('ad').value,dal:$('dal').value});
 ws.onclose=()=>{$('ust').textContent='Bağlantı koptu, yeniden deneniyor…';setTimeout(baglan,2000)};
 ws.onmessage=e=>{const m=JSON.parse(e.data);
  if(m.t==='hos'){koy('eryndor_token',m.token);$('giris').hidden=true}
  if(m.t==='olay')log(m.metin);if(m.t==='sohbet')log(m.ad+': '+m.metin);
  if(m.t==='sayi')sayi(m);
  if(m.t==='durum'){durum=m;hud()}};
}
function hud(){const p=durum.ben;if(!G)return;
 $('kart').textContent=`${p.ad} · Sv ${p.sv} · ♥ ${p.can} · ✦ ${Math.floor(p.mana)} · XP ${p.xp}/${p.sv*100}`;
 $('ust').textContent=`${G.bolgeler[p.bolge].ad} · Kanal 1 · ${durum.oyuncular.length+1} oyuncu`;
 $('sag').textContent=`Görev: düşman avla ${p.gorev}/5 · Cevher ${p.cevher} · ${p.silah} (+${p.guc})`;
}
const yakin=()=>durum&&[...durum.dusmanlar].sort((a,b)=>Math.hypot(a.x-durum.ben.x,a.z-durum.ben.z)-Math.hypot(b.x-durum.ben.x,b.z-durum.ben.z));
function vur(tur){const l=yakin();if(!l?.length)return;if(!l.some(d=>d.id===hedef))hedef=l[0].id;yolla({t:'vur',tur,hedef});anim=tur==='hafif'?'LightAttack':tur==='agir'?'HeavyAttack':'CastSkill';animT=.4}
const EYLEM=[['1 Hafif','Digit1',()=>vur('hafif')],['2 Ağır','Digit2',()=>vur('agir')],['3 Yetenek','Digit3',()=>vur('yetenek')],['Boşluk Kaçın','Space',()=>{yolla({t:'kac'});anim='Roll';animT=.4}],['F Topla','KeyF',()=>yolla({t:'topla'})],['C Üret','KeyC',()=>yolla({t:'uret'})],['E Portal','KeyE',()=>yolla({t:'portal'})],['Tab Hedef','Tab',()=>{const l=yakin();if(l?.length)hedef=l[(l.findIndex(d=>d.id===hedef)+1)%l.length].id}]];
for(const[ad,,f]of EYLEM){const b=document.createElement('button');b.textContent=ad;b.onclick=f;$('bar').append(b,' ')}
addEventListener('keydown',e=>{if(e.target.id==='yaz'){if(e.key==='Enter'){yolla({t:'sohbet',metin:e.target.value});e.target.value='';e.target.blur()}return}
 if(e.target.id==='ad')return;
 if(e.code==='Enter'){e.preventDefault();return $('yaz').focus()}
 const a=EYLEM.find(a=>a[1]===e.code);if(a){e.preventDefault();if(!e.repeat)a[2]()}tus[e.code]=true});
addEventListener('keyup',e=>tus[e.code]=false);addEventListener('blur',()=>{for(const k in tus)tus[k]=false});
$('basla').onclick=()=>{$('basla').disabled=true;baglan()};
setInterval(()=>{const x=(tus.KeyD||tus.ArrowRight?1:0)-(tus.KeyA||tus.ArrowLeft?1:0),z=(tus.KeyS||tus.ArrowDown?1:0)-(tus.KeyW||tus.ArrowUp?1:0);yolla({t:'git',x,z})},66);

let anim='Idle',animT=0;const sayilar=[],sayi=m=>sayilar.push({...m,o:1});
const ust=document.createElement('canvas'),c=ust.getContext('2d');
let R3=null;
try{if(window.THREE){const T=THREE,r=new T.WebGLRenderer({antialias:true});document.body.prepend(r.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.1,200),M={},mat=k=>M[k]||(M[k]=new T.MeshLambertMaterial({color:k}));
 sc.add(new T.HemisphereLight(0xfff0dd,0x334455,.9));const gunes=new T.DirectionalLight(0xffd9a0,.7);gunes.position.set(5,10,4);sc.add(gunes);
 const KUTU=new T.BoxGeometry(1,1,1),TOP=new T.SphereGeometry(1,12,8),KONI=new T.ConeGeometry(1,1,8);
 const ek=(p,g,k,x,y,z,a,b=a,d=a)=>{const m=new T.Mesh(g,mat(k));m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m);return m};
 const yer=ek(sc,KUTU,'#5d8a4a',0,-.5,0,44,1,44);yer.material=new T.MeshLambertMaterial();
 for(let i=0;i<14;i++){const s=i%2?1:-1,z=-20+i*3;ek(sc,KONI,'#2f6a4a',s*(20+i%3),2,z,1.4,4,1.4);ek(sc,TOP,'#ffd27a',s*18,2,z,.25);ek(sc,KUTU,'#4a3428',s*18,1,z,.15,2,.15)}
 ek(sc,KUTU,'#b59a72',0,2,-23,10,4,3);ek(sc,KONI,'#b5533c',0,5.5,-23,7,3,3);ek(sc,KUTU,'#9fe3ff',9,3,-22,2,8,.5);ek(sc,KUTU,'#8a5a38',0,.02,0,3,.05,36);
 ek(sc,TOP,'#b388ff',0,1.5,-17,1,1.5,.2);
 const tilki=k=>{const g=new T.Group(),v=new T.Group();g.add(v);ek(g,TOP,'#222222',0,.03,0,.6,.02,.6);ek(v,TOP,k,0,.8,0,.35,.5,.3);ek(v,TOP,k,0,1.5,0,.33);ek(v,TOP,'#fff4df',0,1.4,-.28,.15);
  for(const s of[-1,1]){ek(v,KONI,k,s*.2,1.9,0,.13,.35,.13);v.userData[s]=ek(v,KUTU,'#3a1b1d',s*.16,.25,0,.14,.5,.14)}ek(v,TOP,k,0,.7,.55,.18,.2,.45);sc.add(g);return g};
 const ben=tilki('#e8462b'),dig=[];let mix,klip={},calan;
 if(T.GLTFLoader)new T.GLTFLoader().load('assets/eryndor-fox.glb',g=>{const m=g.scene,k=new T.Box3().setFromObject(m),o=2/(k.max.y-k.min.y||1);m.scale.setScalar(o);m.position.y=-k.min.y*o;m.rotation.y=Math.PI;ben.children[0].visible=false;ben.add(m);mix=new T.AnimationMixer(m);for(const a of g.animations)klip[a.name.split('/')[0]]=mix.clipAction(a)},undefined,()=>{});
 const havuz=new Map();
 R3=(dt,t,yurur)=>{const p=durum.ben,b=G.bolgeler[p.bolge];
  if(bolge!==p.bolge){bolge=p.bolge;sc.background=new T.Color(b.gok);sc.fog=new T.Fog(b.gok,20,60);yer.material.color.set(b.zemin)}
  gunes.intensity=.5+.3*Math.sin(t/20);
  ben.position.set(p.x,0,p.z);const yon=(tus.KeyA?1:0)-(tus.KeyD?1:0),ileri=(tus.KeyW?1:0)-(tus.KeyS?1:0);if(yon||ileri)ben.rotation.y=Math.atan2(yon,ileri);
  const v=ben.children[0];for(const s of[-1,1])v.userData[s].rotation.x=yurur?Math.sin(t*12)*s*.7:0;
  v.rotation.x=anim==='Roll'&&animT>0?-animT*15:0;v.rotation.z=anim.includes('Attack')&&animT>0?Math.sin(animT*15)*.4:0;
  if(mix){const a=klip[animT>0?anim:yurur?'Run':'Idle']||klip.Idle;if(a&&a!==calan){calan?.fadeOut(.1);a.reset().fadeIn(.1).play();calan=a}mix.update(dt)}
  const canli=new Set(),koyV=(id,yap,x,z)=>{let m=havuz.get(id);if(!m){m=yap();havuz.set(id,m)}canli.add(id);m.position.set(x,0,z);return m};
  const grup=f=>()=>{const g=new T.Group();f(g);sc.add(g);return g};
  for(const d of durum.dusmanlar)koyV('d'+d.id,grup(g=>{const s=p.bolge===4?2.5:1;ek(g,TOP,'#5b3b78',0,s*.8,0,s*.7);for(const i of[-1,1])ek(g,TOP,'#ffe14a',i*s*.25,s,s*.6,s*.12)}),d.x,d.z);
  for(const[i,d]of durum.damarlar.entries())koyV('m'+i+d.x,grup(g=>ek(g,KONI,'#6fd6ff',0,.6,0,.6,1.2,.6)),d.x,d.z);
  for(const o of durum.oyuncular)koyV('o'+o.ad,()=>tilki('#4a8fd8'),o.x,o.z);
  const u=durum.uyari;if(u)koyV('u'+u.r,grup(g=>ek(g,TOP,'#ff3030',0,.02,0,u.r,.02,u.r)),u.x,u.z);
  const h=durum.dusmanlar.find(d=>d.id===hedef);if(h)koyV('h',grup(g=>ek(g,KONI,'#ffd23f',0,4,0,.3,-.6,.3)),h.x,h.z);
  for(const[id,m]of havuz)if(!canli.has(id)){sc.remove(m);havuz.delete(id)}
  if(r.domElement.width!==innerWidth){r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
  cam.position.set(p.x,9,p.z+12);cam.lookAt(p.x,1,p.z-2);r.render(sc,cam);
  c.clearRect(0,0,ust.width,ust.height);
  const yaz=(s,x,y,z,k)=>{const v3=new T.Vector3(x,y,z).project(cam);c.fillStyle=k;c.fillText(s,(v3.x+1)/2*ust.width,(1-v3.y)/2*ust.height)};
  for(const d of durum.dusmanlar)yaz(`${d.ad} ${d.can}/${d.max}`,d.x,2.4,d.z,'#fff');
  for(const s of sayilar)yaz(Math.abs(s.n),s.x,3-s.o,s.z,s.n<0?'#7dff9a':'#ffd23f')};
}}catch(e){console.warn(e);R3=null}
document.body.append(ust);ust.style.pointerEvents='none';
// WebGL/Three yoksa kuşbakışı yedek sahne
function duz(){const p=durum.ben,k=Math.min(ust.width,ust.height)/42,b=G.bolgeler[p.bolge];
 c.fillStyle=b.zemin;c.fillRect(0,0,ust.width,ust.height);
 const nokta=(x,z,r,renk,ad)=>{const px=ust.width/2+x*k,pz=ust.height/2+z*k;c.fillStyle=renk;c.beginPath();c.arc(px,pz,r*k,0,7);c.fill();if(ad){c.fillStyle='#fff';c.fillText(ad,px,pz-r*k-4)}};
 if(durum.uyari)nokta(durum.uyari.x,durum.uyari.z,durum.uyari.r,'#ff303099');
 nokta(0,-17,1,'#b388ff','Portal');for(const d of durum.damarlar)nokta(d.x,d.z,.6,'#6fd6ff');
 for(const d of durum.dusmanlar)nokta(d.x,d.z,d.id===hedef?1.1:.8,'#5b3b78',d.ad+' '+d.can);
 for(const o of durum.oyuncular)nokta(o.x,o.z,.7,'#4a8fd8',o.ad);
 nokta(p.x,p.z,.22,'#0006');nokta(p.x,p.z,.7,'#e8462b',p.ad);
 for(const s of sayilar)nokta(s.x,s.z-2+s.o,0,'#fff',Math.abs(s.n))}
let son=0;
(function kare(ms){requestAnimationFrame(kare);const t=ms/1000||0,dt=Math.min(.05,t-son);son=t;animT-=dt;
 if(ust.width!==innerWidth||ust.height!==innerHeight){ust.width=innerWidth;ust.height=innerHeight}
 if(!durum||!G)return;c.font='bold 14px system-ui';c.textAlign='center';
 for(let i=sayilar.length;i--;)if((sayilar[i].o-=dt)<=0)sayilar.splice(i,1);
 if(R3)R3(dt,t,['KeyW','KeyA','KeyS','KeyD'].some(k=>tus[k]));else duz()})();
