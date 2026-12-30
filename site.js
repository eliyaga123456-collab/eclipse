// The four downloads. An empty url shows "not ready yet".
const FILES={android:{url:'https://github.com/eliyaga123456-collab/eclipse/releases/download/beta-android/Eclipse-Android.apk',size:'2 GB'},iphone:{url:'',size:''},mac:{url:'',size:''},windows:{url:'',size:''}};
const URL0='https://eliyaga123456-collab.github.io/eclipse/';
const T={he:{lang:'English',nGet:'הורדה',nTrailer:'טריילר',nOpen:'פתיחה',nPoster:'פוסטר',nShare:'שיתוף',dl:'להורדה',soon:'עוד לא מוכן',beta:'גרסת בטא, בחינם',how:'איך מתקינים?',close:'סגירה',on:'עם קול',off:'בלי קול',
tT:'הטריילר',tP:'שבעים שניות מתוך המשחק. הכי טוב עם קול.',oT:'הפתיחה',oP:'הסרט שפותח את המשחק.',pT:'הפוסטר החי',pP:'סרטון קצר לסטורי ולטיקטוק. סריקה של הירח פותחת את האתר.',pS:'לשתף בסטורי',sV:'שמירת הסרטון',sG:'שמירת הגיף',sP:'שמירת התמונה',
shT:'לשתף את Eclipse',shN:'שליחת הקישור',shS:'סטורי וטיקטוק',shC:'העתקת הקישור',ok:'הקישור הועתק',wait:'מכין את הסרטון',saved:'הסרטון נשמר. מעלים אותו מהגלריה',msg:'Eclipse, משחק אקשן אנימה. להורדה בחינם:',names:{android:'אנדרואיד',iphone:'אייפון',mac:'מק',windows:'Windows'},
steps:{android:['לוחצים על ההורדה ופותחים את הקובץ שירד.','אם הטלפון שואל, מאשרים לדפדפן להתקין אפליקציות.','לוחצים על התקנה ופותחים את Eclipse.'],iphone:['אפל לא מאפשרת התקנה ישירה מאתר, לכן צריך מחשב.','מורידים למחשב את הקובץ ואת התוכנה החינמית Sideloadly, ומחברים את האייפון בכבל.','גוררים את הקובץ לתוכנה, נכנסים עם חשבון אפל שלכם ולוחצים Start.','באייפון: הגדרות, כללי, ניהול מכשיר, ומאשרים את החשבון. ההתקנה תקפה לשבעה ימים, ואז חוזרים עליה.'],mac:['פותחים את הקובץ שירד וגוררים את המשחק לתיקיית היישומים.','אם המק חוסם את הפתיחה: הגדרות המערכת, פרטיות ואבטחה, פתיחה בכל זאת.'],windows:['לוחצים על הקובץ שירד בלחצן הימני ובוחרים בחילוץ הכול.','פותחים את התיקייה ומפעילים את EclipseUE.exe.','אם Windows מציג אזהרה: מידע נוסף, הפעל בכל זאת.']}},
en:{lang:'עברית',nGet:'Download',nTrailer:'Trailer',nOpen:'Opening',nPoster:'Poster',nShare:'Share',dl:'Download',soon:'Not ready yet',beta:'Free beta',how:'How do I install it?',close:'Close',on:'Sound on',off:'Sound off',
tT:'The trailer',tP:'Seventy seconds from the game. Best with sound.',oT:'The opening',oP:'The film that opens the game.',pT:'The living poster',pP:'A short clip for stories and TikTok. Scanning the moon opens this site.',pS:'Share to a story',sV:'Save the clip',sG:'Save the GIF',sP:'Save the picture',
shT:'Share Eclipse',shN:'Send the link',shS:'Story and TikTok',shC:'Copy the link',ok:'Link copied',wait:'Getting the clip ready',saved:'Clip saved. Post it from your gallery',msg:'Eclipse, a dark anime action game. Free download:',names:{android:'Android',iphone:'iPhone',mac:'Mac',windows:'Windows'},
steps:{android:['Tap the download, then open the file.','If the phone asks, allow your browser to install apps.','Tap Install and open Eclipse.'],iphone:['Apple does not allow installing straight from a website, so you need a computer.','On the computer, get this file and the free Sideloadly app, and connect the iPhone by cable.','Drag the file into Sideloadly, sign in with your own Apple account and press Start.','On the iPhone: Settings, General, Device Management, and trust your account. It works for seven days, then repeat.'],mac:['Open the file and drag the game into Applications.','If your Mac blocks it: System Settings, Privacy & Security, Open Anyway.'],windows:['Right-click the file and choose Extract All.','Open the folder and run EclipseUE.exe.','If Windows shows a warning: More info, Run anyway.']}}};
const ART={iphone:'M20 3h24a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6zm-1 9v38h26V12zm7-5v2h12V7zm6 45a2.600 2.600 0 1 0 0 5.200 2.600 2.600 0 0 0 0-5.200z',android:'M7 38a25 25 0 0 1 11-19l-5-8a2 2 0 0 1 3-2l5 9a28 28 0 0 1 22 0l5-9a2 2 0 0 1 3 2l-5 8a25 25 0 0 1 11 19zm14-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm22 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM10 42h44v6H10z',mac:'M8 10h48v34H8zm5 5v24h38V15zM2 48h60v5l-4 3H6l-4-3z',windows:'M6 13l23-4v22H6zm27-5l25-4v27H33zM6 35h23v22L6 53zm27 0h25v27l-25-4z'};
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],body=document.body,ua=navigator.userAgent,K=['android','iphone','mac','windows'],V=['get','trailer','opening','poster'];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=/Android|iPhone|iPad/i.test(ua)||innerWidth<820;
let sel=/Android/i.test(ua)?'android':/iPhone|iPad/i.test(ua)?'iphone':/Mac/i.test(ua)?'mac':/Windows/i.test(ua)?'windows':'android',view='',L=/^(he|iw)/i.test(navigator.language||'')?'he':'en';
try{L=localStorage.getItem('eclipse-lang')||L}catch(e){}

/* sky: the moon that breaks. Opening: whole moon, eclipse, hit, explosion, and the pieces close again into the eclipse behind the downloads.
   Every other tab opens it into its flying pieces; choosing a platform cracks it open for a moment. */
const S={x:0,y:0,r:1,c:[1,.16,.07],flash:0},G={x:0,y:0,r:1},M={x:0,y:0,tx:0,ty:0};
const sky={story:0,drift:0,gather:0,ax:0,ay:0,mx:0,my:0,lift:.02,calm,jump:true,rpx:0,hx:0,hy:0,hs:1,stage:{video:[],box:[],a:0,b:0,c:0,full:0}},WAY={trailer:.12,opening:.5,poster:.88};
let seen=calm;try{seen=seen||sessionStorage.getItem('eclipse-seen')}catch(e){}let intro=seen?9:0,gat=seen?1:0,crackT=9;if(seen)sky.story=1;
const HO={x:0,y:0,s:1},FI={el:null,t:9},BY={el:null,t:9};
const place=()=>{const b=$('orb').getBoundingClientRect();G.x=b.left+b.width/2;G.y=b.top+b.height/2;G.r=b.width*.275;sky.rpx=G.r;sky.ax=(G.x/innerWidth-.5)*2;sky.ay=(.5-G.y/innerHeight)*2;if(view&&view!=='get'){const s=document.querySelector(`[data-view=${view}]`),f=s.querySelector('.film'),w=innerWidth<820;HO.x=((s.offsetLeft+f.offsetLeft+f.offsetWidth/2)/innerWidth-.5)*2;HO.y=(.5-(s.offsetTop+f.offsetTop+f.offsetHeight/2)/innerHeight)*2;HO.s=(view==='opening'?f.offsetWidth*.47:f.offsetWidth*.74)/innerHeight*(w?9.6:9.2)}};
const fit=()=>{const c=$('fx'),k=Math.min(2,devicePixelRatio||1);c.width=innerWidth*k;c.height=innerHeight*k;c.getContext('2d').scale(k,k);place();spot()};
const skip=()=>{if(intro<9){intro=9;sky.story=1;body.classList.remove('intro');try{sessionStorage.setItem('eclipse-seen','1')}catch(e){}}};
if(!seen)body.classList.add('intro');
let ready=false;setTimeout(()=>ready||skip(),6500);
new Promise(r=>setTimeout(r,seen?800:350)).then(()=>import('./scene.js?v=7')).then(m=>{sky.shown=()=>{ready=true;window.tShown=performance.now();body.classList.add('gl')};m.start($('sky'),sky,phone)}).catch(e=>{console.warn('3D scene off:',e);$('sky').style.display='none';skip()});

/* sparks: small burning pieces, thrown by every press and drifting on their own */
const g=$('fx').getContext('2d'),P=[];
const burst=(x,y,n,f,up=0)=>{for(let i=0;i<n&&P.length<240;i++){const a=Math.random()*6.283,v=f*(.2+Math.random());P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,l:1,d:.7+Math.random()*1.2,r:1+Math.random()*3.2,a:Math.random()*6,w:Math.random()*8-4})}};
// the broken ring: cut stones stand in order around the eclipse; a press throws them out and they find their places again
const rnd=(n=>()=>{n=(n*16807)%2147483647;return n/2147483647})(77),RING=[];
[[20,1.49,.09,.05],[40,1.49,.034,.05],[phone?22:46,1.67,.017,.034],[phone?14:30,1.33,.013,.075]].forEach(([n,R,z,w],b)=>{for(let i=0;i<n;i++){const pts=[[-1,-.1],[-.45,-.42-rnd()*.2],[.35,-.38-rnd()*.22],[1,-.05+rnd()*.15],[.3,.34+rnd()*.2],[-.5,.3+rnd()*.2]];RING.push({a:(i+(b===1?.25+(i%2?.12:-.12):b>1?rnd()*.7:0))/n*6.2832,R:R+(b?(rnd()-.5)*(b>1?.09:.07):0),q:z*(b?.7+rnd()*.7:.86+.3*(i%2)),w,b,pts,ph:rnd()*6.28,z:(rnd()-.5)*60,vt:.15+rnd()*.35,x:0,y:0,vx:0,vy:0,sx:0,sy:0,s:0,ax:0,ay:0,az:0})}});
// each platform is a small world of its own, with two little moons
const PL=K.map((k,i)=>({k,x:0,y:0,r:1,on:0,m:[0,1].map(n=>({n,sx:0,sy:0,z:0,s:0,ax:0,ay:0,az:0}))})),DIAL={x:0,y:0,r:1,a:0,flash:0,rocks:[...RING,...PL.flatMap(p=>p.m)],worlds:PL};sky.dial=DIAL;
const stone=(x,y,q,rot,tilt,pts,rx,ry,al,lit)=>{const c=Math.cos(rot),n=Math.sin(rot),f=(u,v)=>[x+(u*c-v*tilt*n)*q,y+(u*n+v*tilt*c)*q],P2=pts.map(p=>f(...p)),m=f(rx,ry),[r,gg,b]=S.c;
 for(let i=0;i<P2.length;i++){const A=P2[i],B=P2[(i+1)%P2.length],ex=B[0]-A[0],ey=B[1]-A[1],l=Math.hypot(ex,ey)||1,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;let nx=ey/l,ny=-ex/l;if(nx*(mx-m[0])+ny*(my-m[1])<0){nx=-nx;ny=-ny}const tx=S.x-x,ty=S.y-y,d=Math.hypot(tx,ty)||1,k=Math.max(0,(nx*tx+ny*ty)/d),L=lit*(.05+.95*k*k);
  g.fillStyle=`rgba(${14+L*(60+195*r)|0},${9+L*(30+190*gg)|0},${11+L*(26+185*b)|0},${al})`;g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...m);g.closePath();g.fill();
  if(k>.35){g.strokeStyle=`rgba(255,${200+30*gg|0},${180+60*b|0},${al*(k-.35)*1.3*lit})`;g.lineWidth=Math.max(.7,q*.045);g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke()}}};
const throwRing=(x,y,f)=>{for(const o of RING){const dx=o.sx-x,dy=o.sy-y,d=Math.hypot(dx,dy)||1,k=f*Math.exp(-d/(S.r*1.3));o.vx+=dx/d*k;o.vy+=dy/d*k}};

/* red leaves on the wind, always */
const LEAF=new Path2D('M0-10L1.300-6.200 3-7.200 2.700-4 6.200-6 5.800-4.200 9.500-3 6-.5 7.200 1.400 3.200 1.800 3.600 4.200.5 3 .3 9.500-.3 9.500-.5 3-3.600 4.200-3.200 1.800-7.200 1.400-6-.5-9.500-3-5.800-4.200-6.200-6-2.700-4-3-7.200-1.300-6.200z'),HALF=new Path2D('M0-10L1.300-6.200 3-7.200 2.700-4 6.200-6 5.800-4.200 9.500-3 6-.5 7.200 1.400 3.200 1.800 3.600 4.200.5 3 .3 9.500 0 9.500z');
const LV=Array.from({length:calm?0:phone?13:24},(_,i)=>({x:Math.random(),y:Math.random()*1.1-.1,z:.35+Math.random()**2*1.1,q:Math.random()*6,w:(Math.random()-.5)*2.4,f:Math.random()*6,s:.8+Math.random()*1.6,vx:0,vy:0}));let wind=0;
const leaves=dt=>{wind*=Math.exp(-dt*.9);const gust=.6+.4*Math.sin(T0*.37)+.25*Math.sin(T0*1.13)+wind;for(const l of LV){l.vx*=1-dt*1.6;l.vy*=1-dt*1.6;l.x+=(l.z*.055*gust+Math.sin(T0*l.s+l.f)*.012)*dt+l.vx*dt/innerWidth;l.y+=(l.z*.045+Math.cos(T0*l.s*.8+l.f)*.03)*dt+l.vy*dt/innerHeight;l.q+=l.w*dt*(1+wind);if(l.x>1.08||l.y>1.08||l.x<-.12){if(Math.random()<.65){l.x=-.06;l.y=Math.random()*.9-.1}else{l.y=-.06;l.x=Math.random()}l.vx=l.vy=0}
 const k=Math.cos(T0*l.s*1.3+l.f),b=.35+.65*Math.abs(k),z=l.z*(phone?1.15:1.6);g.save();g.translate(l.x*innerWidth,l.y*innerHeight);g.rotate(l.q);g.scale(z*(.18*Math.sign(k)+.82*k),z);g.globalAlpha=Math.min(1,.45+l.z*.5);g.fillStyle=`rgb(${170*b+30|0},${26*b|0},${20*b|0})`;g.fill(LEAF);g.fillStyle=`rgba(255,120,80,${.28*b})`;g.fill(HALF);g.restore()}};
const wave=(x,y)=>{wind=Math.min(3,wind+1.1);for(const l of LV){const dx=l.x*innerWidth-x,dy=l.y*innerHeight-y,d=Math.hypot(dx,dy)||1,k=520*Math.exp(-d/220);l.vx+=dx/d*k;l.vy+=dy/d*k}};
addEventListener('pointerdown',e=>{skip();if(calm)return;wave(e.clientX,e.clientY);const b=e.target.closest('button,a');throwRing(e.clientX,e.clientY,b?900:620);burst(e.clientX,e.clientY,b?16:7,b?280:150);if(b)navigator.vibrate?.(12)},{passive:true});
addEventListener('pointermove',e=>{M.tx=e.clientX/innerWidth-.5;M.ty=e.clientY/innerHeight-.5},{passive:true});

/* the dial */
$('orb').insertAdjacentHTML('beforeend',K.map(k=>`<button type="button" class="world" data-k="${k}"><i></i><svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="${ART[k]}"/></svg><b></b></button>`).join(''));
const W=all('.world'),spin={a:K.indexOf(sel)*90+130,v:0};let goal=K.indexOf(sel)*90;
const core=()=>{const t=T[L],f=FILES[sel];$('core').innerHTML=`<strong>${t.names[sel]}</strong>${f.url?`<a class="hot" href="${f.url}" id="dl">${t.dl}</a><small>${t.beta}, <span dir="ltr">${f.size}</span></small>`:`<small>${t.soon}</small>`}`;$('dl')?.addEventListener('click',()=>setTimeout(help,500));$('how').textContent=t.how;W.forEach((b,i)=>{b.lastChild.textContent=t.names[K[i]];b.setAttribute('aria-pressed',K[i]===sel)})};
const pick=k=>{if(k===sel)return;let d=(K.indexOf(k)-K.indexOf(sel))*90;d=((d+540)%360)-180;goal+=d;sel=k;throwRing(S.x,S.y,1500);S.flash=1;crackT=0;core()};
W.forEach(b=>b.onclick=()=>pick(b.dataset.k));

/* tabs */
const spot=()=>{const b=document.querySelector(`#dock [data-go=${view}]`);if(b)$('spot').style.transform=`translate(${b.offsetLeft+b.offsetWidth/2-31}px,${b.offsetTop-2}px)`};
const go=(v,push)=>{if(!V.includes(v))v='get';if(v===view)return;const first=!view,old=document.querySelector('section.on');view=v;if(old&&!first){old.classList.add('bye');setTimeout(()=>old.classList.remove('bye'),650);BY.el=old.querySelector('.film');BY.t=0}FI.el=document.querySelector(`[data-view=${v}] .film`);FI.t=0;body.dataset.v=v;all('section').forEach(s=>{const on=s.dataset.view===v,f=s.querySelector('video');s.classList.toggle('on',on);if(f){if(on){f.preload='auto';f.play().catch(()=>{})}else{f.pause();f.muted=true;label(f)}}});
 all('#dock button').forEach(b=>b.dataset.go===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(v!=='get')skip();place();spot();if(!first){throwRing(S.x,S.y,1800);S.flash=1}if(push)history.pushState(null,'',v==='get'?location.pathname:'#'+v)};
all('#dock button').forEach(b=>b.onclick=()=>go(b.dataset.go,1));addEventListener('popstate',()=>go(location.hash.slice(1)));
const label=f=>{const b=f.parentNode.querySelector('.snd');if(b){b.textContent=T[L][f.muted?'on':'off'];f.parentNode.classList.toggle('loud',!f.muted)}};
all('.snd').forEach(b=>b.onclick=()=>{const f=b.parentNode.querySelector('video');f.muted=!f.muted;if(!f.muted)f.currentTime=0;f.play().catch(()=>{});label(f)});
let sx=0,sy=0;addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if($('dlg').open)return;const d=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(d)<70||Math.abs(y)>60)return;const i=V.indexOf(view)+(d>0?1:-1)*(L==='he'?1:-1);if(V[i])go(V[i],1)},{passive:true});

/* windows: how to install, share */
const dlg=$('dlg'),open=h=>{$('box').innerHTML=h+`<button type="button" class="shut">${T[L].close}</button>`;$('box').querySelector('.shut').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal()};dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const help=()=>open(`<h3>${T[L].names[sel]}</h3><ol>${T[L].steps[sel].map(s=>`<li>${s}</li>`).join('')}</ol>`);$('how').onclick=help;
let nt;const say=x=>{$('note').textContent=x;$('note').classList.add('up');clearTimeout(nt);nt=setTimeout(()=>$('note').classList.remove('up'),2600)};
let clip;const load=()=>clip??=fetch('story.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>new File([b],'Eclipse.mp4',{type:'video/mp4'})).catch(()=>{clip=null});
const story=async()=>{if(dlg.open)dlg.close();say(T[L].wait);const f=await load(),d={files:[f],text:T[L].msg+' '+URL0};if(f&&navigator.canShare?.(d))try{$('note').classList.remove('up');await navigator.share(d);return}catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href='story.mp4';a.download='Eclipse-story.mp4';a.click();say(T[L].saved)};$('story').onclick=story;
const copy=async()=>{try{await navigator.clipboard.writeText(URL0);say(T[L].ok)}catch(e){prompt('',URL0)}dlg.close()};
$('share').onclick=()=>{const t=T[L],m=encodeURIComponent(t.msg+' '+URL0);load();open(`<h3>${t.shT}</h3><div class="ways">${navigator.share?`<button type="button" class="big" id="w1">${t.shN}</button>`:''}<a href="https://wa.me/?text=${m}" target="_blank" rel="noopener">WhatsApp</a><a href="https://t.me/share/url?url=${encodeURIComponent(URL0)}&text=${encodeURIComponent(t.msg)}" target="_blank" rel="noopener">Telegram</a><button type="button" id="w2">${t.shS}</button><button type="button" id="w3">${t.shC}</button></div>`);
 if($('w1'))$('w1').onclick=()=>navigator.share({title:'Eclipse',text:t.msg,url:URL0}).then(()=>dlg.close()).catch(()=>{});$('w2').onclick=story;$('w3').onclick=copy};

const words=()=>{const t=T[L],r=document.documentElement;r.lang=L;r.dir=L==='he'?'rtl':'ltr';all('[data-t]').forEach(e=>{const x=t[e.dataset.t];if(e.tagName==='H2'){let n=0;e.setAttribute('aria-label',x);e.innerHTML=x.split(' ').map(w=>`<span style="all:unset;display:inline-block;white-space:nowrap" aria-hidden="true">${[...w].map(l=>`<span style="--n:${n++}">${l}</span>`).join('')}</span>`).join(' ')}else e.textContent=x});all('[data-a]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.a]));$('lang').textContent=t.lang;all('video').forEach(label);core();if(view){place();spot()}};
$('lang').onclick=()=>{L=L==='he'?'en':'he';try{localStorage.setItem('eclipse-lang',L)}catch(e){}words()};

let last=0,T0=0,ringA=0;const ease=x=>x*x*(3-2*x);const run=t=>{requestAnimationFrame(run);const wall=Math.min(.5,(t-last)/1000),dt=Math.min(.07,wall);last=t;if(document.hidden)return;T0+=calm?0:dt;const k=calm?1:1-Math.exp(-dt*3.6);
 if(intro<9){if(ready)intro+=Math.min(wall,.3);sky.story=clamp(intro/5.2);if(intro>3.6)body.classList.remove('intro');if(intro>6){skip()}}
 const home=view==='get';crackT+=dt;gat+=((home&&intro>=9?1:0)-gat)*(1-Math.exp(-dt*(home?2.2:3)));if(calm)gat=home?1:0;sky.gather=clamp(gat*1.02)-(home&&crackT<1.1?.5*Math.sin(Math.PI*crackT/1.1)*gat:0);if(!home)sky.drift+=(WAY[view]+Math.sin(T0*.11)*.06-sky.drift)*(1-Math.exp(-dt*1.6));sky.mx=M.x;sky.my=-M.y;
 S.x+=(G.x-S.x)*k;S.y+=(G.y-S.y)*k;S.r+=(G.r-S.r)*k;S.flash*=Math.exp(-dt*1.8);M.x+=(M.tx+Math.sin(T0*.31)*.12-M.x)*k;M.y+=(M.ty+Math.cos(T0*.27)*.1-M.y)*k;
 spin.v+=((goal-spin.a)*46-spin.v*8.5)*dt;spin.a+=spin.v*dt;if(calm)spin.a=goal;const R=$('orb').offsetWidth*.41;if(home)W.forEach((b,i)=>{const a=(i*90-90-spin.a+(K[i]===sel?0:Math.sin(T0*.7+i*1.9)*5))*Math.PI/180,q=1+Math.sin(T0*1.1+i*2)*.012;b.px=Math.cos(a)*R*q;b.py=Math.sin(a)*R*q;b.style.transform=`translate(${Math.cos(a)*R*q}px,${Math.sin(a)*R*q}px)`});
 for(const n of['x','y','s']){const q=n==='s'?'hs':'h'+n;sky[q]+=(HO[n]-sky[q])*k}
 // a film flies out of the black hole behind it, and falls back into it when another tab opens
 FI.t+=wall;BY.t+=wall;const ry=M.x*26+Math.sin(T0*.7)*7,rx=-M.y*18+Math.cos(T0*.53)*4;
 if(FI.el){const p=calm?1:clamp((FI.t-.25)/1.15),o=1-p,b=p?1+2.2*(p-1)**3+1.2*(p-1)**2:0;FI.el.style.transform=`perspective(1200px) translateZ(${Math.sin(T0*.9)*14}px) rotateY(${(ry+o*o*150).toFixed(2)}deg) rotateX(${(rx-o*o*50).toFixed(2)}deg) rotateZ(${(-o*o*110).toFixed(1)}deg) scale(${Math.max(.001,b).toFixed(3)})`;FI.el.style.opacity=Math.min(1,p*5)}
 if(BY.el&&BY.el!==FI.el&&BY.t<.65){const p=clamp(BY.t/.55),e=p*p;BY.el.style.transform=`perspective(1200px) rotateY(${ry-e*160}deg) rotateZ(${e*170}deg) scale(${1-e*.98})`;BY.el.style.opacity=1-e*e}
 document.documentElement.style.setProperty('--lx',(-M.x*1.5+Math.sin(T0*.6)*.45).toFixed(3));document.documentElement.style.setProperty('--ly',(.75-M.y*.8).toFixed(3));
 g.clearRect(0,0,innerWidth,innerHeight);
 ringA+=((home&&!body.classList.contains('intro')?1:0)-ringA)*k;DIAL.x=S.x;DIAL.y=S.y;DIAL.r=S.r;DIAL.a=ringA<.02?0:ringA;DIAL.flash=S.flash;
 if(ringA>.02){for(const o of RING){const a=o.a+T0*o.w+M.x*.12,br=(1+Math.sin(T0*.8+o.ph)*.008)*(2-ringA),d=o.b>1?-20:-9;o.vx+=(-o.x*20-o.vx*4.2)*dt;o.vy+=(-o.y*20-o.vy*4.2)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.sx=S.x+Math.cos(a)*S.r*o.R*br+M.x*d+o.x;o.sy=S.y+Math.sin(a)*S.r*o.R*br+M.y*d+o.y;const away=Math.min(3,Math.hypot(o.x,o.y)/70);o.s=S.r*o.q*(1+away*.25);o.az=a+1.5708+Math.sin(T0*.5+o.ph)*.12+away*o.ph*.4;o.ax=T0*o.vt+o.ph+away;o.ay=o.b?T0*o.vt*.7+o.ph:Math.sin(T0*.4+o.ph)*.5}
  const c=$('orb').getBoundingClientRect(),cx=c.left+c.width/2,cy=c.top+c.height/2;PL.forEach((p,i)=>{p.on+=((p.k===sel?1:0)-p.on)*k;p.x=cx+(W[i].px||0);p.y=cy+(W[i].py||0);p.r+=(c.width*(.079+.004*p.on)*(W[i].matches(':active')?.8:W[i].matches(':hover')?1.12:1)*(.4+.6*ringA)-p.r)*Math.min(1,dt*14);p.m.forEach(m=>{const u=T0*(m.n?-.75:1.05)+i*1.7+m.n*2.6,R=p.r*(1.42+m.n*.26),t=m.n?-.5:.42,x=Math.cos(u)*R,y=Math.sin(u)*R*.34;m.sx=p.x+x*Math.cos(t)-y*Math.sin(t);m.sy=p.y+x*Math.sin(t)+y*Math.cos(t);m.z=Math.sin(u)*80;m.s=p.r*(m.n?.085:.13);m.ax=u*2;m.ay=u;m.az=u})})}
 leaves(dt);
 for(let i=P.length;i--;){const p=P[i];p.l-=dt*p.d;if(p.l<=0){P.splice(i,1);continue}p.vx*=1-dt*2;p.vy=p.vy*(1-dt*2)+60*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;stone(p.x,p.y,p.r*2.2*Math.min(1,p.l*2),p.a,.5+.5*Math.sin(p.a*1.7),RING[i%20].pts,-.1,0,Math.min(1,p.l*2),1.3)}
};
all('.film').forEach(f=>{for(let i=1;i<=9;i++){const s=document.createElement('i');s.className='slab';s.style.transform=`translateZ(${-i*3.4}px)`;s.style.setProperty('--d',i/9);f.prepend(s)}});
words();go(location.hash.slice(1)||'get');fit();S.x=G.x;S.y=G.y;S.r=G.r;addEventListener('resize',fit);document.fonts?.ready.then(fit);requestAnimationFrame(run);
