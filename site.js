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
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=/Android|iPhone|iPad/i.test(ua)||innerWidth<820;
let sel=/Android/i.test(ua)?'android':/iPhone|iPad/i.test(ua)?'iphone':/Mac/i.test(ua)?'mac':/Windows/i.test(ua)?'windows':'android',view='',L=/^(he|iw)/i.test(navigator.language||'')?'he':'en';
try{L=localStorage.getItem('eclipse-lang')||L}catch(e){}

/* sky: one live eclipse, drawn on the graphics chip; every tab moves it somewhere else */
const S={x:0,y:0,r:1,ox:2.6,oy:1.2,c:[1,.16,.07],k:0,flash:0},G={x:0,y:0,r:1,c:[1,.16,.07]},M={x:0,y:0,tx:0,ty:0},rip=[];
const COL={get:[1,.16,.07],trailer:[1,.42,.09],opening:[.36,.62,1],poster:[.86,.16,.78]};
const place=()=>{const w=innerWidth,h=innerHeight,m=Math.min(w,h);if(view==='get'){const b=$('orb').getBoundingClientRect();G.x=b.left+b.width/2;G.y=b.top+b.height/2;G.r=b.width*.275}
 else{const f=document.querySelector(`[data-view=${view}] .film`).getBoundingClientRect();if(view==='trailer'){G.x=f.left+f.width/2;G.y=f.top+f.height*.42;G.r=Math.max(f.width*.66,m*.3)}else if(view==='opening'){G.x=w/2;G.y=h*1.02;G.r=Math.max(w*.42,h*.46)}else{G.x=f.left+f.width*(w<820?.5:.1);G.y=f.top+f.height*.2;G.r=m*(w<820?.42:.36)}}G.c=COL[view]};
const gl=$('sky').getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});let U,px=phone?.75:.7;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 uR,uC,uO,uM;uniform float uT,uD,uP,uF;uniform vec3 uK;uniform vec3 uW[4];
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*8.7+1.)*.08;}
 void main(){vec2 p=gl_FragCoord.xy/uP;float wg=0.;
  for(int i=0;i<4;i++){vec2 d=p-uW[i].xy;float a=uW[i].z,l=length(d);float w=exp(-pow((l-a*760.)/(34.+a*70.),2.))*exp(-a*2.4)*step(0.,a);p-=d/max(l,1.)*w*46.;wg+=w;}
  vec2 q=(p-uC)/uD;float l=length(q);vec2 e=q/max(l,.001);
  vec2 s=p/uR*uP;vec3 c=uK*.10*pow(fb(p*.0022+vec2(uT*.012,-uT*.008)+uM*.05),2.2)*2.;
  for(int k=0;k<2;k++){float z=k==0?26.:44.;vec2 g=(p+uM*(k==0?26.:12.))/z,i=floor(g),f=fract(g)-.5;float r=h(i+float(k)*17.);vec2 o=(vec2(h(i+3.),h(i+9.))-.5)*.7;c+=smoothstep(.93,1.,r)*exp(-dot(f-o,f-o)*z*z*.55)*(.45+.55*sin(uT*(1.+r*2.)+r*90.))*vec3(1.,.9,.86);}
  float x=max(l-.985,0.),f=fb(e*2.3+e.yx*l*.35+vec2(uT*.05,-uT*.035)),f2=fb(e*6.5-e*l*2.2+vec2(uT*.13,uT*.09)),f3=fb(e*15.+vec2(-uT*.05,uT*.04)-e*l);
  float len=.10+.95*f*f+uF*.35,g=exp(-x/len)*(.25+1.35*f2)*(.55+.9*f3),rim=exp(-x*26.);
  vec3 hot=mix(uK,vec3(1.,.93,.86),.72);c+=uK*g*1.05+hot*g*g*.75+hot*rim*(.65+.6*f2)+uK*exp(-x*1.5)*.16;
  vec2 mq=q-uO;float ml=length(mq),moon=1.-smoothstep(.975,.99,ml),sun=1.-smoothstep(.97,.99,l);
  vec3 su=mix(uK*1.15,vec3(1.,.9,.8),.28+.45*fb(q*3.+uT*.12)+.2*(1.-l));c=mix(c,su*(1.+.4*f2),sun);
  float cr=fb(mq*3.6+4.)*.6+fb(mq*9.+9.)*.4;vec3 mc=vec3(.012,.006,.009)+uK*(.05*pow(clamp(ml,0.,1.),5.)*cr*4.+.018*cr);c=mix(c,mc,moon);
  float dd=max(dot(e,normalize(vec2(.72,.69)+.05*sin(uT*.3))),0.);c+=(vec3(1.)*pow(dd,260.)*exp(-abs(l-1.)*9.)*2.2+hot*pow(dd,40.)*exp(-abs(l-1.)*7.)*.5)*(1.-smoothstep(.0,.6,length(uO)))*(.8+.2*sin(uT*1.7));
  c+=hot*wg*.32+uK*uF*.10;c*=1.-.35*dot(s-.5,s-.5);c=1.-exp(-c*1.25);c+=(h(gl_FragCoord.xy+fract(uT))-.5)*.016;gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);U=n=>gl.getUniformLocation(p,n);const u={};'uR uC uO uM uT uD uP uF uK uW'.split(' ').forEach(n=>u[n]=U(n));U=u}
const fit=()=>{for(const c of [$('sky'),$('fx')]){const k=c.id==='sky'?px:Math.min(2,devicePixelRatio||1);c.width=innerWidth*k;c.height=innerHeight*k}$('fx').getContext('2d').scale(...[1,1].map(()=>Math.min(2,devicePixelRatio||1)));if(gl)gl.viewport(0,0,$('sky').width,$('sky').height);place();spot()};

/* sparks: small burning pieces, thrown by every press and drifting on their own */
const g=$('fx').getContext('2d'),P=[];
const burst=(x,y,n,f,up=0)=>{for(let i=0;i<n&&P.length<240;i++){const a=Math.random()*6.283,v=f*(.2+Math.random());P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,l:1,d:.7+Math.random()*1.2,r:1+Math.random()*3.2,a:Math.random()*6,w:Math.random()*8-4})}};
// the broken ring: cut stones stand in order around the eclipse; a press throws them out and they find their places again
const rnd=(n=>()=>{n=(n*16807)%2147483647;return n/2147483647})(77),RING=[];
[[24,1.49,.178,.05],[12,2.03,.15,-.028]].forEach(([n,R,z,w],b)=>{for(let i=0;i<n;i++){const big=i%3===0,q=z*(b?(big?1.5:.8):1),pts=[[-1,-.1],[-.45,-.42-rnd()*.2],[.35,-.38-rnd()*.22],[1,-.05+rnd()*.15],[.3,.34+rnd()*.2],[-.5,.3+rnd()*.2]];RING.push({a:i/n*6.2832,R:R+(b&&big?.06:0),q,w,b,pts,rx:-.25+rnd()*.4,ry:-.12+rnd()*.2,ph:rnd()*6.28,x:0,y:0,vx:0,vy:0})}});
const stone=(x,y,q,rot,tilt,pts,rx,ry,al,lit)=>{const c=Math.cos(rot),n=Math.sin(rot),f=(u,v)=>[x+(u*c-v*tilt*n)*q,y+(u*n+v*tilt*c)*q],P2=pts.map(p=>f(...p)),m=f(rx,ry),[r,gg,b]=S.c;
 for(let i=0;i<P2.length;i++){const A=P2[i],B=P2[(i+1)%P2.length],ex=B[0]-A[0],ey=B[1]-A[1],l=Math.hypot(ex,ey)||1,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;let nx=ey/l,ny=-ex/l;if(nx*(mx-m[0])+ny*(my-m[1])<0){nx=-nx;ny=-ny}const tx=S.x-x,ty=S.y-y,d=Math.hypot(tx,ty)||1,k=Math.max(0,(nx*tx+ny*ty)/d),L=lit*(.05+.95*k*k);
  g.fillStyle=`rgba(${14+L*(60+195*r)|0},${9+L*(30+190*gg)|0},${11+L*(26+185*b)|0},${al})`;g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...m);g.closePath();g.fill();
  if(k>.35){g.strokeStyle=`rgba(255,${200+30*gg|0},${180+60*b|0},${al*(k-.35)*1.3*lit})`;g.lineWidth=Math.max(.7,q*.045);g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke()}}};
const throwRing=(x,y,f)=>{for(const o of RING){const dx=o.sx-x,dy=o.sy-y,d=Math.hypot(dx,dy)||1,k=f*Math.exp(-d/(S.r*1.3));o.vx+=dx/d*k;o.vy+=dy/d*k}};
const wave=(x,y)=>{rip.unshift([x,innerHeight-y,0]);rip.length=Math.min(rip.length,4)};
addEventListener('pointerdown',e=>{if(calm)return;wave(e.clientX,e.clientY);const b=e.target.closest('button,a');throwRing(e.clientX,e.clientY,b?900:620);burst(e.clientX,e.clientY,b?16:7,b?280:150);if(b)navigator.vibrate?.(12)},{passive:true});
addEventListener('pointermove',e=>{M.tx=e.clientX/innerWidth-.5;M.ty=e.clientY/innerHeight-.5},{passive:true});

/* the dial */
$('orb').insertAdjacentHTML('beforeend',K.map(k=>`<button type="button" class="world" data-k="${k}"><i></i><svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="${ART[k]}"/></svg><b></b></button>`).join(''));
const W=all('.world'),spin={a:K.indexOf(sel)*90+130,v:0};let goal=K.indexOf(sel)*90;
const core=()=>{const t=T[L],f=FILES[sel];$('core').innerHTML=`<strong>${t.names[sel]}</strong>${f.url?`<a class="hot" href="${f.url}" id="dl">${t.dl}</a><small>${t.beta}, <span dir="ltr">${f.size}</span></small>`:`<small>${t.soon}</small>`}`;$('dl')?.addEventListener('click',()=>setTimeout(help,500));$('how').textContent=t.how;W.forEach((b,i)=>{b.lastChild.textContent=t.names[K[i]];b.setAttribute('aria-pressed',K[i]===sel)})};
const pick=k=>{if(k===sel)return;let d=(K.indexOf(k)-K.indexOf(sel))*90;d=((d+540)%360)-180;goal+=d;sel=k;throwRing(S.x,S.y,1500);S.ox=d>0?2.4:-2.4;S.oy=.5;S.flash=1;core()};
W.forEach(b=>b.onclick=()=>pick(b.dataset.k));

/* tabs */
const spot=()=>{const b=document.querySelector(`#dock [data-go=${view}]`);if(b)$('spot').style.transform=`translateX(${b.offsetLeft+b.offsetWidth/2-22}px)`};
const go=(v,push)=>{if(!V.includes(v))v='get';if(v===view)return;const first=!view;view=v;body.dataset.v=v;all('section').forEach(s=>{const on=s.dataset.view===v,f=s.querySelector('video');s.classList.toggle('on',on);if(f){if(on){f.preload='auto';f.play().catch(()=>{})}else{f.pause();f.muted=true;label(f)}}});
 all('#dock button').forEach(b=>b.dataset.go===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));place();spot();if(!first){throwRing(S.x,S.y,1800);S.ox=1.9;S.oy=-.7;S.flash=1}if(push)history.pushState(null,'',v==='get'?location.pathname:'#'+v)};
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

let last=0,T0=0,slow=0; const run=t=>{requestAnimationFrame(run);const raw=(t-last)/1000,dt=Math.min(.07,raw);last=t;if(document.hidden)return;T0+=calm?0:dt;
 if(raw<1){slow+=(raw>.1?4:raw>.03?1:-.5);slow=Math.max(0,slow);if(slow>50&&px>.32){px*=.75;slow=0;fit()}}
 const k=calm?1:1-Math.exp(-dt*3.6);S.x+=(G.x-S.x)*k;S.y+=(G.y-S.y)*k;S.r+=(G.r-S.r)*k;S.c=S.c.map((v,i)=>v+(G.c[i]-v)*k);const o=calm?1:1-Math.exp(-dt*4.2);S.ox-=S.ox*o;S.oy-=S.oy*o;S.flash*=Math.exp(-dt*1.8);M.x+=(M.tx-M.x)*k;M.y+=(M.ty-M.y)*k;
 spin.v+=((goal-spin.a)*46-spin.v*8.5)*dt;spin.a+=spin.v*dt;if(calm)spin.a=goal;const R=$('orb').offsetWidth*.41;if(view==='get')W.forEach((b,i)=>{const a=(i*90-90-spin.a+(K[i]===sel?0:Math.sin(T0*.7+i*1.9)*5))*Math.PI/180,q=1+Math.sin(T0*1.1+i*2)*.012;b.style.transform=`translate(${Math.cos(a)*R*q}px,${Math.sin(a)*R*q}px)`});
 if(view==='poster')$('tilt').style.transform=`perspective(1100px) rotateY(${(M.x*16+Math.sin(T0*.8)*4).toFixed(2)}deg) rotateX(${(-M.y*12+Math.cos(T0*.63)*3).toFixed(2)}deg)`;
 if(gl){gl.uniform2f(U.uR,$('sky').width,$('sky').height);gl.uniform2f(U.uC,S.x,innerHeight-S.y);gl.uniform1f(U.uD,S.r*(1+Math.sin(T0*.9)*.006));gl.uniform2f(U.uO,S.ox,S.oy);gl.uniform2f(U.uM,M.x,-M.y);gl.uniform1f(U.uT,T0+20);gl.uniform1f(U.uP,px);gl.uniform1f(U.uF,S.flash);gl.uniform3fv(U.uK,S.c);const w=[];for(let i=0;i<4;i++){const r=rip[i];if(r)r[2]+=dt;w.push(...(r||[0,0,-1]))}gl.uniform3fv(U.uW,w);gl.drawArrays(gl.TRIANGLES,0,3)}
 g.clearRect(0,0,innerWidth,innerHeight);
 for(const o of RING){const a=o.a+T0*o.w+M.x*.12,br=1+Math.sin(T0*.8+o.ph)*.008,hx=S.x+Math.cos(a)*S.r*o.R*br+M.x*(o.b?-22:-9),hy=S.y+Math.sin(a)*S.r*o.R*br+M.y*(o.b?-22:-9);o.vx+=(-o.x*20-o.vx*4.2)*dt;o.vy+=(-o.y*20-o.vy*4.2)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.sx=hx+o.x;o.sy=hy+o.y;
  const away=Math.min(1,Math.hypot(o.x,o.y)/90),q=S.r*o.q;if(o.sx<-q||o.sy<-q||o.sx>innerWidth+q||o.sy>innerHeight+q)continue;stone(o.sx,o.sy,q,a+(o.b?0:1.5708)+Math.sin(T0*.6+o.ph)*.05+away*o.ph,.82+.18*Math.sin(T0*.9+o.ph*2),o.pts,o.rx,o.ry,o.b?.8:1,(o.b?.6:1)*(.85+S.flash*.6))}
 for(let i=P.length;i--;){const p=P[i];p.l-=dt*p.d;if(p.l<=0){P.splice(i,1);continue}p.vx*=1-dt*2;p.vy=p.vy*(1-dt*2)+60*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;stone(p.x,p.y,p.r*2.2*Math.min(1,p.l*2),p.a,.5+.5*Math.sin(p.a*1.7),RING[i%30].pts,-.1,0,Math.min(1,p.l*2),1.3)}
};
words();go(location.hash.slice(1)||'get');fit();S.x=G.x;S.y=G.y;S.r=G.r*.4;S.c=[...G.c];addEventListener('resize',fit);document.fonts?.ready.then(fit);requestAnimationFrame(run);
