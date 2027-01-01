// Bağımlılıksız, sunucu-otoriteli yerel shard. node server/server.js
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const KOK=path.join(__dirname,'..'),G=require('../shared/schemas/game.json');
const PORT=+process.env.PORT||8080,HOST=process.env.HOST||'127.0.0.1',KAYIT=process.env.KAYIT||path.join(__dirname,'profiller.json');
let profiller={};
for(const f of[KAYIT,KAYIT+'.yedek'])try{profiller=JSON.parse(fs.readFileSync(f));break}catch{}
const sakla=()=>{const v=JSON.stringify(profiller);try{if(fs.existsSync(KAYIT))fs.copyFileSync(KAYIT,KAYIT+'.yedek');fs.writeFileSync(KAYIT+'.tmp',v);fs.renameSync(KAYIT+'.tmp',KAYIT)}catch(e){console.error(e.message)}};
const oyuncular=new Map(),simdi=()=>Date.now()/1000;
const dunya=G.bolgeler.map((b,i)=>({
 dusmanlar:Array.from({length:i===4?1:4},(_,k)=>({id:i*10+k,ad:b.dusman[0],max:b.dusman[1],can:b.dusman[1],x:i===4?0:-9+k*6,z:-10-(k%2)*5,bekle:0})),
 damarlar:[{x:-10,z:6,bos:0},{x:10,z:4,bos:0}],uyari:null}));
const uz=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),max=p=>100+p.sv*10;
function yolla(s,o){if(s.destroyed)return;const b=Buffer.from(JSON.stringify(o)),n=b.length;let h;
 if(n<126)h=Buffer.from([129,n]);else if(n<65536)h=Buffer.from([129,126,n>>8,n&255]);else{h=Buffer.alloc(10);h[0]=129;h[1]=127;h.writeUInt32BE(n,6)}
 s.write(Buffer.concat([h,b]))}
const yay=(bolge,o)=>{for(const q of oyuncular.values())if(q.p.bolge===bolge)yolla(q.s,o)};
const olay=(q,metin)=>yolla(q.s,{t:'olay',metin});
function odul(q,xp){const p=q.p;p.xp+=xp;while(p.xp>=p.sv*100){p.xp-=p.sv*100;p.sv++;p.can=max(p);olay(q,'Seviye '+p.sv+'!')}
 if(++p.gorev===5){p.gorev=0;p.xp+=100;p.cevher+=2;olay(q,'Görev tamam: +100 XP, +2 cevher')}}
const EYLEM={
 git(q,m){const p=q.p,t=simdi(),dt=Math.min(.25,t-q.son);q.son=t;
  const dx=Math.sign(+m.x||0),dz=Math.sign(+m.z||0),l=Math.hypot(dx,dz);if(!l)return;
  const h=(t<q.kacis?16:7)*dt/l;p.x=Math.max(-18,Math.min(18,p.x+dx*h));p.z=Math.max(-18,Math.min(18,p.z+dz*h))},
 vur(q,m){const p=q.p,t=simdi();if(!['hafif','agir','yetenek'].includes(m.tur))return;
  const[menzil,hasar,cd,mana=0]=G.dallar[p.dal][m.tur];
  if(t<(q.cd[m.tur]||0)||p.mana<mana)return;
  if(hasar<0){q.cd[m.tur]=t+cd;p.mana-=mana;for(const o of oyuncular.values())if(o.p.bolge===p.bolge&&uz(o.p,p)<=menzil){o.p.can=Math.min(max(o.p),o.p.can-hasar);yay(p.bolge,{t:'sayi',x:o.p.x,z:o.p.z,n:hasar})}return}
  const d=dunya[p.bolge].dusmanlar.find(d=>d.id===m.hedef&&d.can>0);
  if(!d||uz(p,d)>menzil)return;
  q.cd[m.tur]=t+cd;p.mana-=mana;const n=hasar+p.sv*2+p.guc;d.can-=n;yay(p.bolge,{t:'sayi',x:d.x,z:d.z,n});
  if(d.can<=0){d.bekle=t+(p.bolge===4?60:10);const b=G.bolgeler[p.bolge];odul(q,b.dusman[3]);
   let r=Math.random();const[ad,,guc]=G.nadirlik.find(n=>(r-=n[1])<0)||G.nadirlik[0];
   if(Math.random()<.4||p.bolge===4){if(guc>p.guc){p.guc=guc;p.silah=ad+' silah'}olay(q,'Ganimet: '+ad+' silah')}}},
 kac(q){const t=simdi();if(t<(q.cd.kac||0))return;q.cd.kac=t+1.5;q.kacis=t+.4},
 topla(q){const d=dunya[q.p.bolge].damarlar.find(d=>uz(d,q.p)<3&&d.bos<simdi());if(d){d.bos=simdi()+15;q.p.cevher++;olay(q,'+1 cevher')}},
 uret(q){if(q.p.cevher<5)return olay(q,'5 cevher gerekli');q.p.cevher-=5;q.p.guc+=3;olay(q,'Silah güçlendirildi (+3)')},
 portal(q){const p=q.p;if(Math.hypot(p.x,p.z+17)>4)return olay(q,'Portala yaklaş');p.bolge=(p.bolge+1)%G.bolgeler.length;p.x=0;p.z=12},
 sohbet(q,m){const metin=String(m.metin||'').slice(0,120).trim(),t=simdi();if(!metin||t<(q.cd.s||0))return;q.cd.s=t+1;for(const o of oyuncular.values())yolla(o.s,{t:'sohbet',ad:q.p.ad,metin})}
};
function gir(s,m){
 let token=typeof m.token==='string'&&Object.hasOwn(profiller,m.token)?m.token:null;
 if(!token){token=crypto.randomBytes(16).toString('hex');
  profiller[token]={ad:String(m.ad||'Tilki').replace(/[<>]/g,'').slice(0,16),dal:Object.hasOwn(G.dallar,m.dal)?m.dal:'yakin',sv:1,xp:0,can:110,mana:100,bolge:0,x:0,z:12,guc:0,silah:'Başlangıç silahı',cevher:0,gorev:0}}
 oyuncular.get(token)?.s.destroy();
 const q={s,p:profiller[token],token,son:simdi(),cd:{},kacis:0};oyuncular.set(token,q);yolla(s,{t:'hos',token,ben:q.p});return q}
const srv=http.createServer((req,res)=>{
 let u=req.url.split('?')[0];if(u==='/')return res.writeHead(302,{Location:'/client/index.html'}).end();
 const f=path.join(KOK,path.normalize(u));
 if(!['client','shared'].some(k=>f.startsWith(path.join(KOK,k)+path.sep)))return res.writeHead(404).end();
 fs.readFile(f,(e,d)=>{if(e)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':{'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.glb':'model/gltf-binary'}[path.extname(f)]||'text/plain'}).end(d)})});
srv.on('upgrade',(req,s)=>{
 const k=req.headers['sec-websocket-key'],o=req.headers.origin;
 if(!k||(o&&o.replace(/^https?:\/\//,'')!==req.headers.host))return s.destroy();
 s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(k+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');
 let buf=Buffer.alloc(0),q=null,sayac=0,pencere=0;
 s.on('data',d=>{buf=Buffer.concat([buf,d]);
  while(buf.length>=6){let n=buf[1]&127,i=2;if(n===126){if(buf.length<8)return;n=buf.readUInt16BE(2);i=4}
   if((buf[0]&15)!==1||!(buf[0]&128)||!(buf[1]&128)||n===127||n>1024)return s.destroy();
   if(buf.length<i+4+n)return;
   const maske=buf.subarray(i,i+4),veri=Buffer.from(buf.subarray(i+4,i+4+n)).map((b,j)=>b^maske[j%4]);buf=buf.subarray(i+4+n);
   const t=Math.floor(simdi());if(t!==pencere){pencere=t;sayac=0}if(++sayac>60)return s.destroy();
   try{const m=JSON.parse(Buffer.from(veri).toString());if(!q){if(m.t==='gir')q=gir(s,m)}else if(Object.hasOwn(EYLEM,m.t)&&oyuncular.get(q.token)===q)EYLEM[m.t](q,m)}catch{}}});
 s.on('error',()=>{});s.on('close',()=>{if(q&&oyuncular.get(q.token)===q){oyuncular.delete(q.token);sakla()}})});
setInterval(()=>{const t=simdi();
 dunya.forEach((w,i)=>{
  const oy=[...oyuncular.values()].filter(q=>q.p.bolge===i);
  for(const d of w.dusmanlar){if(d.can<=0){if(t>d.bekle)d.can=d.max;continue}
   const h=oy.find(q=>uz(q.p,d)<9);if(h&&!w.uyari&&t>d.bekle)
    {w.uyari={x:h.p.x,z:h.p.z,r:i===4?6:2.5,an:t+1.2,hasar:G.bolgeler[i].dusman[2]};d.bekle=t+3}}
  if(w.uyari&&t>=w.uyari.an){const u=w.uyari;w.uyari=null;for(const q of oy)if(uz(q.p,u)<u.r&&t>q.kacis){q.p.can-=u.hasar;yay(i,{t:'sayi',x:q.p.x,z:q.p.z,n:u.hasar});if(q.p.can<=0){q.p.can=max(q.p);q.p.x=0;q.p.z=12;olay(q,'Yenildin, girişte doğdun')}}}
  for(const q of oy){q.p.mana=Math.min(100,q.p.mana+.8);
   yolla(q.s,{t:'durum',ben:q.p,oyuncular:oy.filter(o=>o!==q).map(o=>({ad:o.p.ad,x:o.p.x,z:o.p.z})),dusmanlar:w.dusmanlar.filter(d=>d.can>0),damarlar:w.damarlar.filter(d=>d.bos<t),uyari:w.uyari})}})},100);
setInterval(sakla,10000);
process.on('SIGINT',()=>{sakla();process.exit()});
srv.listen(PORT,HOST,()=>console.log('http://'+(HOST==='0.0.0.0'?'localhost':HOST)+':'+PORT));
