// The living background: the eclipse, the beam, the moon breaks, a flight between its pieces, and at the end they close again into the eclipse.
// Driven by the scroll in index.html: view.story (0..1), view.drift (0..1), view.gather (0..1) and view.ax / view.ay, the place of the last title on the screen.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { MOON } from './models.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
uniform sampler2D tNz;   // smooth 3D noise from one small picture: one read instead of eight sums
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 g=textureLod(tNz,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/256.,0.).rg;return mix(g.x,g.y,f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 fire(float x){x=clamp(x,0.,1.);return vec3(1.08,.74,.55)*vec3(smoothstep(0.,.55,x),pow(smoothstep(.16,1.,x),2.1),pow(smoothstep(.55,1.05,x),3.));}
`;

const bytes = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
const points = (d, s) => { const q = new Int16Array(bytes(d)), f = new Float32Array(q.length); for (let i = 0; i < q.length; i++) f[i] = q[i] * s; return f; };

export function start(canvas, view, small) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !view.lite, powerPreference: small ? 'default' : 'high-performance' });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); view.lost?.(); });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;   // the shaders below already give screen colours
  renderer.setClearColor(0x050102);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .05, 80);
  const OCT = small ? 3 : 4, defines = { OCT };
  const load = new THREE.TextureLoader(), tex = (n, rep) => { const t = load.load(n); t.wrapS = THREE.RepeatWrapping; t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 4; return t; };
  const time = { value: 0 };
  const nz = new Uint8Array(256 * 256 * 4), rn = new Uint8Array(65536); { let z = 11; for (let i = 0; i < 65536; i++) rn[i] = (z = (z * 16807) % 2147483647) & 255; for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const o = (y * 256 + x) * 4; nz[o] = rn[y * 256 + x]; nz[o + 1] = rn[((y + 239) & 255) * 256 + ((x + 37) & 255)]; nz[o + 3] = 255; } }
  const tNz = new THREE.DataTexture(nz, 256, 256); tNz.wrapS = tNz.wrapT = THREE.RepeatWrapping; tNz.magFilter = tNz.minFilter = THREE.LinearFilter; tNz.needsUpdate = true;
  const mat = (uniforms, vertexShader, fragmentShader, more) => new THREE.ShaderMaterial({ uniforms: { tNz: { value: tNz }, uT: time, ...uniforms }, vertexShader, fragmentShader: NOISE + 'uniform float uT;\n' + fragmentShader, defines, ...more });
  const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  // ---------- sky: stars and a red mist ----------
  const uVio = { value: 0 }, sky = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 20), mat({ uVio },
    `varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.9999;}`,
    `uniform float uVio;varying vec3 vD;void main(){vec3 d=normalize(vD),g=d*150.,i=floor(g);float r=h3(i),s=smoothstep(.988,1.,r)*smoothstep(.5,.05,length(fract(g)-.5));
      float neb=fbm(d*2.6+4.);vec3 c=mix(vec3(.018,.004,.008),vec3(.010,.004,.022),uVio)+mix(vec3(.13,.012,.018),vec3(.085,.018,.21)+vec3(.10,0.,0.)*smoothstep(.45,.75,fbm(d*4.+9.)),uVio)*pow(neb,3.2)*mix(2.2,3.4,uVio)+vec3(1.,.9,.86)*s*(.55+.45*sin(uT*2.+r*900.));gl_FragColor=vec4(c,1.);}`, { side: THREE.BackSide, depthWrite: false }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

  // ---------- the moon, 23 real pieces in one draw ----------
  const mg = new THREE.BufferGeometry(), mp = points(MOON.p, MOON.s), ids = new Uint8Array(bytes(MOON.k));
  mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('piece', new THREE.BufferAttribute(Float32Array.from(ids), 1));
  mg.setIndex(new THREE.BufferAttribute(MOON.w ? new Uint32Array(bytes(MOON.i)) : new Uint16Array(bytes(MOON.i)), 1));
  const centres = MOON.c.map(c => new THREE.Vector3(...c)), tC = tex('moon.jpg'), tN = tex('moon_n.jpg');
  const mu = { uC: { value: centres }, tC: { value: tC }, tN: { value: tN }, uL: { value: new THREE.Vector3() }, uLc: { value: new THREE.Color() }, uAmb: { value: new THREE.Color() }, uCrack: { value: 0 }, uBurst: { value: 0 }, uHot: { value: 0 },
    uClear: { value: 0 }, uHit: { value: new THREE.Vector3(.16, -.24, .95).normalize() } };
  const MV = `attribute float piece;uniform vec3 uC[${centres.length}],uHit;uniform float uCrack,uBurst,uT,uClear;varying vec3 vR,vW,vN;varying float vHot,vId;
    mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
    void main(){int k=int(piece+.5);vec3 c=uC[k],d=normalize(c+vec3(.001));float r=fract(sin(piece*91.7+3.)*437.5),near=clamp(1.2-distance(d,uHit)*.62,0.,1.);
      vec3 ax=normalize(vec3(r-.5,fract(r*7.3)-.5,fract(r*13.7)-.4));mat3 R=mat3(1.);vec3 o=vec3(0.);
      float open=uCrack*(.018+.05*near);o=d*open+d*uBurst*(1.5+2.6*r)-uHit*uBurst*.5;R=rot(ax,uBurst*(1.2+3.*r));
      vec2 h=(c+o).xy;float L=length(h);o.xy+=h/max(L,.05)*uClear*max(0.,1.9-L)*smoothstep(-2.5,.5,(c+o).z);
      vec3 p=R*(position-c)+c+o;vR=position;vN=R*normalize(position);vHot=near;vId=piece;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const MF = `uniform sampler2D tC,tN;uniform vec3 uL,uLc,uAmb,uHit;uniform float uCrack,uHot,uBurst,uClear;varying vec3 vR,vW,vN;varying float vHot,vId;
    void main(){vec3 d=normalize(vR);float r=length(vR),u=atan(d.x,d.z)/6.2831853+.5,u2=fract(u+.5)-.5,a=fwidth(u),b=fwidth(u2);vec2 uv=vec2(a<b+1e-4?u:u2,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
      vec3 V=normalize(cameraPosition-vW),fl=normalize(cross(dFdx(vW),dFdy(vW)));float crust=smoothstep(.972,.99,r);
      vec3 N=normalize(vN),T=normalize(cross(vec3(0.,1.,.001),N)),B=cross(N,T),m=texture2D(tN,uv).xyz*2.-1.;vec3 nc=normalize(N+(T*m.x+B*m.y)*1.5);
      float rk=fbm(vR*9.),rk2=fbm(vR*24.);vec3 ni=normalize(fl+(vec3(n3(vR*19.),n3(vR*19.+5.),n3(vR*19.+9.))-.5)*1.1);
      vec3 n=normalize(mix(ni,nc,crust));vec3 alb=mix(vec3(.23,.20,.19)*(.35+rk*1.1),texture2D(tC,uv).rgb*1.12,crust);
      float l=max(dot(n,normalize(uL)),0.),shade=smoothstep(-.1,.25,dot(normalize(mix(fl,N,crust)),normalize(uL)));
      vec3 c=alb*(uLc*l*shade+uAmb);
      float heat=uHot*(1.-crust)*smoothstep(.50,.86,rk*.8+rk2*.4+vHot*.16);c+=fire(heat*.72)*heat*.95;
      float hit=uCrack*smoothstep(.95,0.,distance(d,uHit))*(1.-uBurst);c+=fire(hit*(.2+rk*.7))*hit*hit*crust*.55;
      c+=vec3(.5,.02,.03)*pow(1.-max(dot(normalize(mix(fl,N,crust)),V),0.),3.)*(.18+uClear*.55);gl_FragColor=vec4(c,1.);}`;
  const moon = new THREE.Mesh(mg, mat(mu, MV, MF)); moon.frustumCulled = false; scene.add(moon);
  const whole = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), moon.material); whole.frustumCulled = false; scene.add(whole);   // the unbroken moon: one skin, no hidden faces

  // fire seen through the cracks
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 4), mat({ uK: { value: 0 } }, `varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    `uniform float uK;varying vec3 vP;void main(){float n=fbm(vP*4.+vec3(0.,0.,uT*.5));gl_FragColor=vec4(fire(.15+n*.85)*uK*1.1,1.);}`)); scene.add(core);

  // corona behind the moon
  const quad = new THREE.PlaneGeometry(1, 1), QV = `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
  // ---------- the boss's black hole, the same one as in the game: light is bent around the ball step by step, a violet disc runs into it ----------
  // The bending of light never changes, so it is worked out once, in thin strips, into a small map: where each ray meets the disc. Every picture after that only paints the moving disc.
  const LW = 1296, LH = 564, STRIPS = 28; let holeOk = false, strip = -1;
  const holeT = new THREE.WebGLRenderTarget(LW, LH, { count: 2, depthBuffer: false, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }), holeS = new THREE.Scene(); holeT.scissorTest = true;
  const full = new THREE.Mesh(quad, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: `out vec2 vU;void main(){vU=uv;gl_Position=vec4(uv*2.-1.,0.,1.);}`, fragmentShader: `precision highp float;in vec2 vU;layout(location=0) out vec4 oA;layout(location=1) out vec4 oB;
    void main(){vec2 p=(vU-.5)*vec2(36.,15.6);float b0=length(p);oA=vec4(40.,0.,40.,0.);oB=vec4(9.,0.,0.,1.);if(b0>18.)return;
      vec3 nn=normalize(vec3(.07,.98,-.17)),e1=normalize(cross(nn,vec3(0.,0.,1.))),e2=cross(nn,e1),x=vec3(p,-sqrt(max(.1,326.-b0*b0))),v=vec3(0.,0.,1.),hh=cross(x,v);float h2=dot(hh,hh),mr=9.,d0=dot(x,nn);int hits=0;
      for(int i=0;i<90;i++){float r=length(x);mr=min(mr,r);if(r<1.){oB.y=1.;break;}if(x.z>18.)break;
        float s=min(clamp(.16*r,.07,1.4),.24+.6*abs(d0));v+=-1.5*h2*x/pow(max(r,.35),5.)*s;vec3 y=x+v*s;float d1=dot(y,nn);
        if(d0*d1<0.){vec3 c=mix(x,y,d0/(d0-d1));float q=length(c);if(q>1.5&&q<30.){vec2 k=vec2(dot(c,e1),dot(c,e2));if(hits==0)oA.xy=k;else if(hits==1)oA.zw=k;hits++;}}
        x=y;d0=d1;}
      oB.x=mr;}` })); full.frustumCulled = false; holeS.add(full);
  const hu = { tA: { value: holeT.textures[0] }, tB: { value: holeT.textures[1] }, uK: { value: 0 }, uIn: { value: 1.95 }, uOut: { value: 17.4 }, uH: { value: .95 }, uSp: { value: 0 }, uCn: { value: new THREE.Vector2() }, uSz: { value: new THREE.Vector2(1, 1) }, uUn: { value: 1 }, uAn: { value: 0 } };
  const hole = new THREE.Mesh(quad, mat(hu, `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(uv*2.-1.,.9998,1.);}`, `uniform sampler2D tA,tB;uniform float uK,uIn,uOut,uH,uSp,uUn,uAn;uniform vec2 uCn,uSz;varying vec2 vU;vec3 col;float A,T;
    float b2(vec2 p){return n3(vec3(p,3.))*.57+n3(vec3(p*2.1,9.))*.29+n3(vec3(p*4.3,15.))*.14;}
    void disc(vec2 c){float q=length(c);if(q<uIn||q>17.6||A>.985)return;vec2 k=c/q;float an=log(q)*3.1+T*2.3,ss=sin(an),cc=cos(an);vec2 w=vec2(k.x*cc-k.y*ss,k.x*ss+k.y*cc);
      float n1=b2(w*2.3+log(q)*6.+T*.4+20.),n2=b2(w*6.+log(q)*12.+T*.8+40.),fil=clamp(n1*.75+n2*.75-.28,0.,1.);
      float body=(1.-smoothstep(uOut*.49,uOut,q))*smoothstep(uIn,uIn+.75,q),heat=pow(3.3/max(q,2.35),1.25),dop=1.+.62*(-.0121*k.x-.9975*k.y);dop*=dop;
      vec3 cv=mix(vec3(.05,.002,.22),vec3(.34,.035,1.05),clamp(heat*1.75,0.,1.))+vec3(.26,.08,.60)*pow(clamp(heat*1.12,0.,1.),2.2)*(.4+n2);
      float a=clamp(body*(fil*1.9+.35*heat),0.,1.);fil=clamp(mix(fil,smoothstep(.18,.85,fil),.7)+.10*heat,0.,1.);col+=(1.-A)*a*cv*dop*(.25+1.3*fil)*uH;A+=(1.-A)*a;}
    void main(){vec2 p=(vU*uSz-uCn)/uUn;float ca=cos(uAn),sa=sin(uAn);p=vec2(p.x*ca+p.y*sa,p.y*ca-p.x*sa);float b0=length(p);gl_FragColor=vec4(0.);if(b0>18.||abs(p.y)>7.7)return;T=uT*.55+uSp;A=0.;col=vec3(0.);
      vec2 l=p/vec2(36.,15.6)+.5,sz=vec2(textureSize(tA,0)),g=l*sz-.5,f=fract(g);ivec2 o=ivec2(floor(g)),lim=ivec2(sz)-1;vec4 a0=texelFetch(tA,clamp(o,ivec2(0),lim),0),a1=texelFetch(tA,clamp(o+ivec2(1,0),ivec2(0),lim),0),a2=texelFetch(tA,clamp(o+ivec2(0,1),ivec2(0),lim),0),a3=texelFetch(tA,clamp(o+ivec2(1,1),ivec2(0),lim),0),a=mix(mix(a0,a1,f.x),mix(a2,a3,f.x),f.y),b=texture2D(tB,l),nr=f.y<.5?(f.x<.5?a0:a1):(f.x<.5?a2:a3),d1=abs(a0-a3),d2=abs(a1-a2),dm=max(d1,d2);if(max(dm.x,dm.y)>1.4)a.xy=nr.xy;if(max(dm.z,dm.w)>1.4)a.zw=nr.zw;disc(a.xy);disc(a.zw);
      float eat=smoothstep(.3,.7,b.y),ring=exp(-pow((b.x-1.58)/.21,2.))*(1.-eat);col+=(1.-A)*ring*vec3(1.,.45,2.1)*uH*.8;A=max(A,max(ring,eat));A=max(A,.88*exp(-max(0.,b0-2.6)/2.2)*(1.-smoothstep(3.8,6.4,length(p*vec2(.42,1.)))));
      float ed=smoothstep(18.,13.,b0)*smoothstep(7.7,6.2,abs(p.y));gl_FragColor=vec4(min(col,1.6)*ed,clamp(A,0.,1.)*ed)*uK;}`, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); hole.frustumCulled = false; hole.renderOrder = -1; hole.visible = false; scene.add(hole);
  const corona = new THREE.Mesh(quad, mat({ uK: { value: 1 }, uSide: { value: 0 } }, QV,
    `uniform float uK,uSide;varying vec2 vU;void main(){vec2 p=vU*4.2;float r=length(p);vec2 e=p/max(r,.001);float x=max(r-.985,0.);
      float w=fbm(vec3(e*2.4,uT*.07)),w2=fbm(vec3(e*7.,uT*.12+r*.6));float reach=.16+.75*pow(w,1.6);
      float g=exp(-x/reach)*(.45+.9*w2),rim=exp(-x*26.);float d=pow(max(dot(e,normalize(vec2(.62,.78))),0.),42.);
      vec3 c=vec3(1.,.07,.05)*g*.95+vec3(1.,.36,.16)*g*g*.75+vec3(1.,.83,.7)*rim*(.8+w2)+vec3(1.,.88,.8)*(d*exp(-x*7.)*2.2);
      gl_FragColor=vec4(c*uK*smoothstep(4.1,1.5,r)*mix(1.,smoothstep(.965,.992,r),uSide),1.);}`, glow)); corona.scale.setScalar(8.4); corona.position.z = -.35; corona.renderOrder = -1; scene.add(corona);

  // the quiet light round the ordinary moon, before anything happens
  const halo = new THREE.Mesh(quad, mat({ uK: { value: 1 } }, QV, `uniform float uK;varying vec2 vU;void main(){float r=length(vU)*5.,x=max(r-.98,0.);float n=fbm(vec3(vU*3.,uT*.05));gl_FragColor=vec4((vec3(.62,.60,.66)*exp(-x*2.6)*.42+vec3(.30,.16,.18)*exp(-x*.95)*.34*(.7+n*.6))*uK*smoothstep(5.,2.,r),1.);}`, glow)); halo.scale.setScalar(10); halo.position.z = -.4; halo.renderOrder = -1; scene.add(halo);

  // the beam: a long body of light into the middle of the moon
  const hitP = mu.uHit.value.clone().multiplyScalar(.93), from = new THREE.Vector3(1.05, -2.0, 7.6), len = from.distanceTo(hitP);
  const bg = new THREE.CylinderGeometry(.1, .26, 1, 40, 1, true); bg.translate(0, -.5, 0);
  const beam = new THREE.Mesh(bg, mat({ uK: { value: 0 }, uLen: { value: len } }, `varying vec3 vN,vV;varying vec2 vU;void main(){vU=uv;vec4 w=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-w.xyz;gl_Position=projectionMatrix*w;}`,
    `uniform float uK,uLen;varying vec3 vN,vV;varying vec2 vU;void main(){float f=abs(dot(normalize(vN),normalize(vV)));float n=fbm(vec3(vU.x*9.,vU.y*uLen*1.2-uT*9.,uT)),core=smoothstep(.62,.98,f+n*.22);
      vec3 hot=mix(vec3(1.,.24,.06),vec3(1.,.5,.2),n);gl_FragColor=vec4((hot*pow(f,1.6)*(.5+n)+vec3(1.,.95,.86)*core*1.5)*uK,1.);}`, { ...glow, side: THREE.DoubleSide })); scene.add(beam);
  const dir = hitP.clone().sub(from).normalize(); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

  // fire of the hit and of the burst, always turned to the camera
  const FIREF = `uniform float uK,uR,uSeed;varying vec2 vU;void main(){float r=length(vU);vec2 e=vU/max(r,.001);float w=fbm(vec3(e*2.2,uSeed+uT*.25)),t=fbm(vec3(e*3.2*(.4+r),r*3.-uT*1.3-uR*3.));
      float edge=uR*(.42+w*.85),x=1.-smoothstep(edge*.15,edge,r+(t-.5)*.38);float h=x*(.5+t*.8);float smoke=smoothstep(.1,.5,h)*smoothstep(1.,.35,uR);
      gl_FragColor=vec4(fire(h*uK*1.15)*uK*(.3+x*.65)*mix(.6,1.1,smoke),1.);}`;
  const mkFire = s => { const m = new THREE.Mesh(quad, mat({ uK: { value: 0 }, uR: { value: 0 }, uSeed: { value: s } }, QV, FIREF, { ...glow, depthTest: false })); m.renderOrder = 5; scene.add(m); return m; };
  const hitFire = mkFire(1.7), boom = mkFire(6.1); hitFire.position.copy(hitP).multiplyScalar(1.12);

  // embers: burst out with the moon, later float between the pieces
  const EN = small ? 700 : 1800, eg = new THREE.BufferGeometry(), ep = new Float32Array(EN * 3), er = new Float32Array(EN); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < EN; i++) { const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(.4 + rnd()); ep.set([v.x, v.y, v.z], i * 3); er[i] = rnd(); }
  eg.setAttribute('position', new THREE.BufferAttribute(ep, 3)); eg.setAttribute('r', new THREE.BufferAttribute(er, 1));
  const embers = new THREE.Points(eg, mat({ uB: { value: 0 }, uAct: { value: 0 }, uPx: { value: 1 } }, `attribute float r;uniform float uB,uAct,uT,uPx;varying float vA,vR;void main(){vR=r;vec3 p;
      if(uAct<.01){p=position*(.7+uB*(3.+r*6.));p.y-=uB*uB*.8;vA=smoothstep(0.,.05,uB)*smoothstep(1.05,.45,uB);}
      else{float y=fract(r*7.+uT*(.012+.02*r));p=vec3(position.x*3.6+sin(uT*.5+r*30.)*.12,(y-.5)*4.6,position.z*2.4+.4);vA=uAct*smoothstep(0.,.08,y)*smoothstep(1.,.5,y)*(.35+.65*sin(uT*3.+r*70.)*sin(uT*1.3+r*20.))*step(.55,r);}
      vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(1.+3.2*fract(r*31.))/-v.z*(uAct<.01?6.:4.);gl_Position=projectionMatrix*v;}`,
    `varying float vA,vR;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.,.2,.05),vec3(1.,.6,.3),vR)*smoothstep(.5,.0,d)*vA*1.4,1.);}`, glow)); embers.frustumCulled = false; scene.add(embers);

  // ---------- picture finish ----------
  let composer, bloom, fin;
  if (!small && !view.lite) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 }));
    composer.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .55, .55, .72); composer.addPass(bloom);
    fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: time, uS: { value: 0 } }, vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `uniform sampler2D tDiffuse;uniform float uT,uS;varying vec2 vU;void main(){vec2 d=vU-.5;float r=dot(d,d);vec2 o=d*r*(.006+uS*.05);vec3 c=vec3(texture2D(tDiffuse,vU-o).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU+o).b);
        c=c/(1.+max(c-.8,0.)*.7);c*=1.-r*.85;c+=(fract(sin(dot(vU*vec2(917.,631.)+uT,vec2(12.9,78.2)))*43758.5)-.5)*.022;gl_FragColor=vec4(c,1.);}` }); composer.addPass(fin);
  }
  // ---------- the screen made of pieces: rock on one side, film on the other ----------
  const glass = shards(small ? 26 : 44), stage = view.stage, over = new THREE.Scene(), eye = new THREE.PerspectiveCamera(40, 1, 10, 60000), posters = ['trailer.jpg', 'opening.jpg'].map(n => { const t = load.load(n); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; });
  const moving = stage.video.map(v => { const t = new THREE.VideoTexture(v); t.generateMipmaps = false; return t; }); let still = false;
  const gu = { uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() }, uP: { value: new THREE.Vector3() }, uV: { value: new THREE.Vector3() }, tA: { value: posters[0] }, tB: { value: posters[1] }, tC: { value: tC } };
  const pane = new THREE.Mesh(glass, mat(gu, `attribute vec2 ctr;attribute vec3 rnd;attribute float rim,face;uniform vec4 uA,uB;uniform vec3 uP,uV;uniform float uT;varying vec2 vU;varying float vE,vF,vB,vK,vZ,vI;varying vec3 vN,vR,vP;
    mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
    float k(float t,float d){t=clamp(t*1.55-d*.55,0.,1.);return t*t*(3.-2.*t);}
    void main(){float far=length(ctr)*1.3,a=1.-k(uP.x,rnd.x*.6+far*.5),m=k(uP.y,rnd.x*.45+far*.6),o=k(uP.z,rnd.x);float h=sin(m*3.14159);h=h*h*(3.-2.*h);
      vec4 b=mix(uA,uB,smoothstep(.3,.7,m));vec2 home=b.xy+ctr*b.zw;float an=rnd.y*6.2832+rnd.x*3.,g=6.28318;
      vec3 off=vec3(cos(an)*uV.x*(.45+rnd.z),sin(an)*uV.y*(.4+rnd.z*.9),-uV.z*(.7+2.4*rnd.x))*a;
      vec2 d=ctr+(rnd.yz-.5)*.35;d/=max(length(d),.12);off+=vec3(d.x*uV.x*(.22+.3*rnd.x),d.y*uV.y*(.2+.28*rnd.z),uV.z*(rnd.y*.95-.6))*h;off+=vec3(sin(uT*.8+rnd.x*20.),cos(uT*.7+rnd.y*20.),0.)*uV.y*.02*(a+h);
      off+=vec3(-home*.75+vec2(cos(an),sin(an))*uV.y*.9*o*(1.-o),-uV.z*7.)*o;
      vec3 ax=normalize(vec3(cos(an),sin(an),(rnd.z-.5)*.5));mat3 R=rot(ax,a*(3.1416+rnd.z*4.)+m*g+o*(3.+rnd.y*5.));
      vec3 p=vec3((position.xy-ctr)*b.zw,-position.z*min(uV.y,uV.x*1.4)*(.012+.05*max(a,max(h,o))*(.4+rnd.z)));p=R*p+vec3(home,0.)+off;
      vU=position.xy+.5;vE=rim;vF=face;vB=step(.5,m);vK=max(a,max(h,o));vI=rnd.x;vN=R*normal;vR=vec3(position.xy*vec2(1.,1.4),position.z*.2+rnd.x);vP=p;vZ=p.z/uV.z;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    `uniform sampler2D tA,tB,tC;varying vec2 vU;varying float vE,vF,vB,vK,vZ,vI;varying vec3 vN,vR,vP;
    void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float w=smoothstep(0.,.25,vK),nz=fbm(vR*7.+vI*9.),fine=n3(vR*46.);vec3 c;
      float seam=1.-smoothstep(0.,.10+.24*vK,vE+(nz-.5)*.34*w),heat=seam*smoothstep(0.,.10,vK)*smoothstep(.30,.62,n3(vR*5.+vI*31.)*.7+nz*.4);
      if(vF<.5){vec3 f=vB<.5?texture2D(tA,vU).rgb:texture2D(tB,vU).rgb;float l=max(dot(N,normalize(vec3(.25,.4,1.))),0.);c=f*mix(1.,.30+.80*l,w)+vec3(1.,.72,.6)*pow(max(dot(reflect(-V,N),normalize(vec3(.5,.7,.6))),0.),18.)*.35*w;}
      else{vec3 n=normalize(N+(vec3(fine,n3(vR*46.+5.),n3(vR*46.+9.))-.5)*.9);float l=max(dot(n,normalize(vec3(.6,.7,.5))),0.);vec3 t=texture2D(tC,vR.xy*.33+vI).rgb;c=mix(t,vec3(nz*.8),vF>1.5?.75:.35)*(vec3(1.3,1.2,1.15)*l+vec3(.05,.022,.026));c+=vec3(.6,.03,.03)*pow(1.-abs(dot(N,V)),3.)*.55;}
      c=mix(c,c*.12,heat*.85)+fire(heat*(.35+.75*nz))*heat*1.1;c*=mix(1.,exp(min(vZ,0.)*.55),w);gl_FragColor=vec4(c,1.);}`, { side: THREE.DoubleSide })); pane.frustumCulled = false; over.add(pane);
  const screen = () => { if (!stage || view.calm || stage.a <= 0 || stage.c >= 1 || stage.full > .999) return; const D = H / 2 / Math.tan(eye.fov * Math.PI / 360); eye.aspect = W / H; eye.position.set(view.mx * W * .03, view.my * H * .03, D).multiplyScalar(1); eye.position.x *= 1 - stage.full; eye.position.y *= 1 - stage.full; const calmK = Math.min(1, Math.max(1 - stage.a, Math.sin(Math.min(1, stage.b) * Math.PI), stage.c) * 3); eye.position.x *= calmK; eye.position.y *= calmK; eye.updateProjectionMatrix();
    stage.box.forEach((e, i) => { const r = e.getBoundingClientRect(); (i ? gu.uB : gu.uA).value.set(r.left + r.width / 2 - W / 2, H / 2 - r.top - r.height / 2, r.width, r.height); const v = stage.video[i]; (i ? gu.tB : gu.tA).value = !still && v.readyState >= 2 && (v.currentTime > 1.2 || !v.muted) ? moving[i] : posters[i]; });
    gu.uP.value.set(stage.a, stage.b, stage.c); gu.uV.value.set(W, H, D); renderer.autoClear = false; renderer.clearDepth(); try { renderer.render(over, eye); } catch (e) { still = true; } renderer.autoClear = true; };
  // ---------- the dial: four small worlds and a belt of real rocks, measured in screen pixels ----------
  const dial = new THREE.Scene(), flat = new THREE.OrthographicCamera(0, 1, 0, 1, -1000, 1000), KINDS = 4, MAX = 60; flat.position.z = 0;
  const rockG = k => { const g = new THREE.IcosahedronGeometry(1, small ? 2 : 3), p = g.attributes.position, v = new THREE.Vector3(); const cut = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4 + k * 1.7, y = 1 - (i + .5) / 4.5; return [new THREE.Vector3(Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)), .62 + .24 * Math.abs(Math.sin(i * 5.3 + k * 3.1))]; });
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let r = 1; for (const [n, d] of cut) { const q = v.dot(n); if (q > .01) r = Math.min(r, d / q); } r *= 1 + .05 * Math.sin(v.x * 9 + k) * Math.sin(v.y * 8 + 2 * k) * Math.sin(v.z * 10); v.multiplyScalar(r); p.setXYZ(i, v.x * (1.25 - k * .06), v.y * (.78 + k * .05), v.z * .9); } g.computeVertexNormals(); return g; };
  const ru = { tC: { value: tC }, uO: { value: new THREE.Vector3() }, uF: { value: 0 }, uA: { value: 0 } };
  const rockM = mat(ru, `varying vec3 vN,vL,vW;varying float vH;attribute float heat;void main(){vL=position;vH=heat;mat3 m=mat3(instanceMatrix);vN=normalize(m*normal);vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `uniform sampler2D tC;uniform vec3 uO;uniform float uF,uA;varying vec3 vN,vL,vW;varying float vH;void main(){vec3 N=normalize(vN),d=uO-vW;float D=length(d.xy)/max(uO.z,1.);vec3 L=normalize(vec3(d.xy/max(length(d.xy),1.),.32));
      float a=fbm(vL*2.6+vH*9.),f=n3(vL*17.+vH*5.);vec3 q=normalize(N+(vec3(f,n3(vL*17.+7.),n3(vL*17.+13.))-.5)*.75);float l=max(dot(q,L),0.),k=max(dot(q,normalize(vec3(-.45,-.75,.6))),0.);
      vec3 c=vec3(.40,.34,.33)*(.45+.8*a)*(k*.75+.05)+vec3(1.,.30,.13)*l*(1.15/(.5+.5*D))*(.5+.8*a);
      float seam=smoothstep(.085,.0,abs(fbm(vL*1.7+vH*21.)-.47))*step(.35,vH);c=c*(1.-seam*.7)+fire(seam*(.5+.22*sin(uT*1.6+vH*40.)+uF*.5))*seam;
      c+=vec3(1.,.42,.2)*pow(1.-max(N.z,0.),3.)*(.25+.7*max(dot(N,L),0.));gl_FragColor=vec4(c,uA);}`, { transparent: true, side: THREE.BackSide });
  const belt = Array.from({ length: KINDS }, (_, k) => { const g = rockG(k); g.setAttribute('heat', new THREE.InstancedBufferAttribute(Float32Array.from({ length: MAX }, (_, i) => (i * .618 + k * .27) % 1), 1)); const m = new THREE.InstancedMesh(g, rockM, MAX); m.frustumCulled = false; m.renderOrder = 1; dial.add(m); return m; });
  const planets = [0, 1, 2, 3].map(k => { const m = new THREE.Mesh(quad, mat({ tC: { value: tC }, uK: { value: k }, uVi: { value: 0 }, uO: { value: new THREE.Vector2() }, uOn: { value: 0 }, uA: { value: 0 }, uPx: { value: .02 } }, `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,
    `uniform sampler2D tC;uniform float uK,uOn,uA,uPx,uVi;uniform vec2 uO;varying vec2 vU;void main(){vec2 p=vU*2.6;float r=length(p),in1=1.-smoothstep(1.-uPx,1.+uPx,r);vec3 c=vec3(0.);float al=0.;
      vec3 N=vec3(p,sqrt(max(0.,1.-r*r)));float ang=uT*(.16+.03*uK)+uK*2.,ca=cos(ang),sa=sin(ang);float ti=.35;vec3 q=vec3(N.x,N.y*cos(ti)-N.z*sin(ti),N.y*sin(ti)+N.z*cos(ti));q=vec3(q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca);
      vec3 L=normalize(vec3(uO,.42));vec3 b;float hot=0.,sp=0.,a=fbm(q*2.4+uK*7.);
      if(uK<.5){float s=smoothstep(.10,.0,abs(fbm(q*2.1+3.)-.48));b=vec3(.20,.13,.12)*(.4+a);hot=s*(.75+.25*sin(uT*1.4+a*20.));}
      else if(uK<1.5){float w=fbm(vec3(q.x*1.5,q.y*5.+fbm(q*3.)*1.6,q.z*1.5));b=mix(vec3(.30,.05,.03),vec3(.95,.52,.34),smoothstep(.25,.7,w));}
      else if(uK<2.5){vec2 uv=vec2(atan(q.x,q.z)/6.2831853+.5,asin(clamp(q.y,-1.,1.))/3.14159+.5);b=vec3(1.12,1.02,.96)*textureLod(tC,uv,2.).rgb*1.25;}
      else{float s=smoothstep(.05,.0,abs(n3(q*3.4)-.5));b=vec3(.07,.05,.065)+vec3(.55,.2,.17)*s*.55;sp=pow(max(dot(reflect(vec3(0.,0.,-1.),normalize(N+(a-.5)*.25)),L),0.),14.)*1.1;}
      float l=max(dot(normalize(N+(a-.5)*.5),L),0.);c=b*(l*vec3(1.25,.92,.82)+vec3(1.,.62,.55)*(.12+.42*max(dot(N,normalize(vec3(-.5,-.7,.6))),0.)))+sp*vec3(1.,.7,.55)+fire(hot*.8)*hot*(1.-uOn);
      c+=vec3(1.,.28,.12)*pow(1.-N.z,2.6)*(.22+.9*max(dot(N.xy,normalize(uO+1e-4)),0.));
      c*=1.-.42*exp(-dot(p,p)*3.2);                       // a calm middle for the sign
      c=mix(c,vec3(.012,.002,.002)+vec3(1.,.42,.2)*pow(1.-N.z,5.)*.9,uOn);c*=in1;al=in1;
      float o=max(r-1.,0.),t=atan(p.y,p.x);vec3 e=vec3(cos(t),sin(t),0.);float ray=fbm(vec3(e.xy*2.2,uT*.35-o*1.3)),fl=fbm(vec3(e.xy*3.6,uT*.8-o*2.4));
      float air=exp(-o*9.)*.30*(.4+max(dot(p/max(r,.01),normalize(uO+1e-4)),0.)),cor=exp(-o*(3.6-ray*2.6))*(.35+1.1*ray)+exp(-o*16.)*1.2*(.6+fl);
      float bead=exp(-pow(length(p-vec2(cos(uT*.5),sin(uT*.5)))*4.2,2.));vec3 g=mix(vec3(1.,.22,.1)*air,fire(clamp(cor*.95,0.,1.))*1.15+vec3(1.,.8,.66)*bead,uOn);g*=smoothstep(2.6,1.7,r);
      c+=g*(1.-in1*(1.-uOn*bead*.6));c=mix(c,vec3(c.r*.50+c.g*.40,c.g*.75+c.b*.1,c.r*1.10+c.b*.2),uVi);gl_FragColor=vec4(c*uA,al*uA);}`, { transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); m.frustumCulled = false; m.renderOrder = 2; dial.add(m); return m; });
  const uVi = { value: 0 }, land = new THREE.Mesh(quad, mat({ tC: { value: tC }, uC: { value: new THREE.Vector2() }, uR: { value: 1 }, uVi, uSun: { value: new THREE.Vector3() } }, `varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xy;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `uniform sampler2D tC;uniform vec2 uC;uniform float uR,uVi;uniform vec3 uSun;varying vec2 vP;void main(){vec2 d=vP-uC;float r=length(d),h=r-uR,a=atan(d.x,-d.y)*uR;vec3 hot=mix(vec3(1.,.27,.11),vec3(.50,.20,1.),uVi),pale=mix(vec3(1.,.80,.66),vec3(.90,.80,1.),uVi);
      float sd=length(vP-uSun.xy)/uSun.z,near=exp(-abs(vP.x-uSun.x)/(uSun.z*3.4));float in1=smoothstep(.7,-.7,h),dp=max(-h,0.);float th=acos(clamp(r/uR,0.,1.))*uR;
      vec2 q=vec2(a+uT*5.,th*.9)/210.;vec3 tx=texture2D(tC,q).rgb;float n=fbm(vec3(q*3.1,2.)),v=smoothstep(.075,.0,abs(fbm(vec3(q*2.3,7.+uT*.02))-.47));
      vec3 c=tx*tx*vec3(.42,.34,.36)*(exp(-dp/46.)*(.55+1.5*near)+.05);c+=mix(hot,pale,v*v*.5)*v*(.25+.75*n)*(exp(-dp/40.)*.75+.05)*(.8+.2*sin(uT*1.3+n*18.));
      c+=pale*exp(-dp/1.6)*(.55+.9*near)+hot*exp(-dp/9.)*(.35+.8*near);c+=hot*exp(-sd*sd*.55)*.35;c*=1.-.55*smoothstep(30.,80.,dp);
      float up=max(h,0.),fl=fbm(vec3(a/38.,uT*.35-up/26.,1.)),ray=fbm(vec3(a/90.,uT*.12,4.));vec3 g=hot*(exp(-up/5.)*.85+exp(-up/(12.+34.*ray+22.*near))*(.30+.55*fl)*(.45+near))+pale*exp(-up/1.3)*.8;g*=smoothstep(112.,60.,up);
      gl_FragColor=vec4(mix(g,c,in1),max(in1,clamp(max(g.r,g.b)*.35,0.,1.)));}`, { transparent: true, side: THREE.BackSide, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); land.frustumCulled = false; land.renderOrder = 3; dial.add(land);
  const sunM = new THREE.Mesh(quad, planets[0].material.clone()); sunM.material.uniforms.tNz.value = tNz; sunM.material.uniforms.uT = time; sunM.material.uniforms.tC.value = tC; sunM.material.uniforms.uVi = uVi; sunM.material.uniforms.uOn.value = 1; sunM.material.uniforms.uA.value = 1; sunM.material.depthTest = false; sunM.frustumCulled = false; sunM.renderOrder = 4; dial.add(sunM);
  const mt = new THREE.Matrix4(), qt = new THREE.Quaternion(), eu = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3();
  const drawDial = () => { const d = view.dial, k0 = view.dock; if (!d || !k0) return; uVi.value = view.vio; const up = 115, lh = H - k0.top + up; land.position.set(W / 2, k0.top - up + lh / 2, 0); land.scale.set(W, lh, 1); const lu = land.material.uniforms; lu.uC.value.set(k0.cx, k0.cy); lu.uR.value = k0.R; lu.uSun.value.set(k0.x, k0.y, k0.r); sunM.position.set(k0.x, k0.y, 0); sunM.scale.setScalar(k0.r * 5.2); sunM.material.uniforms.uPx.value = 1.2 / (k0.r * renderer.getPixelRatio()); const show = d.a >= .02; belt.forEach(m => m.visible = show); planets.forEach(m => m.visible = show); flat.right = W; flat.bottom = H; flat.updateProjectionMatrix(); ru.uO.value.set(d.x, d.y, d.r); ru.uA.value = d.a; ru.uF.value = d.flash; const n = [0, 0, 0, 0];
    d.rocks.forEach((o, i) => { const k = i % KINDS; if (n[k] >= MAX) return; mt.compose(vp.set(o.sx, o.sy, o.z), qt.setFromEuler(eu.set(o.ax, o.ay, o.az)), vs.setScalar(o.s)); belt[k].setMatrixAt(n[k]++, mt); }); belt.forEach((m, k) => { m.count = n[k]; m.instanceMatrix.needsUpdate = true; });
    d.worlds.forEach((w, i) => { const m = planets[i], u = m.material.uniforms, ox = d.x - w.x, oy = d.y - w.y, l = Math.hypot(ox, oy) || 1; m.position.set(w.x, w.y, 0); m.scale.setScalar(w.r * 5.2 / 1); u.uO.value.set(ox / l, oy / l); u.uOn.value = w.on; u.uA.value = d.a; u.uPx.value = 1.2 / (w.r * renderer.getPixelRatio()); });
    renderer.autoClear = false; renderer.clearDepth(); renderer.render(dial, flat); renderer.autoClear = true; };
  let W = 0, H = 0, sc = .8, was = 0, slow = 0, cnt = 0;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H && sc === was) return; W = w; H = h; was = sc; const px = Math.min(devicePixelRatio || 1, view.lite ? 1 : small ? 2 : 1.6) * sc; renderer.setPixelRatio(px); renderer.setSize(w, h, false); composer?.setPixelRatio(px); composer?.setSize(w, h); bloom?.setSize(w * px / 2, h * px / 2); cam.aspect = w / h; cam.updateProjectionMatrix(); embers.material.uniforms.uPx.value = px * h / 700; };

  const V = (x, y, z) => new THREE.Vector3(x, y, z), look = V(0, 0, 0), back = V(0, 0, 0), side = V(0, 0, 0), high = V(0, 0, 0);
  let s = 0, q = 0, g = 0, ax = 0, ay = 0, last = 0, prev = 0;
  const frame = ms => {
    requestAnimationFrame(frame); if (ms - last < (small && view.film ? 30 : 13.5)) return; const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (document.hidden) return; size(); if (!W) return;
    // keep it smooth on any machine: fewer pixels when frames are late, more when there is time
    const real = (ms - prev) / 1000; prev = ms; if (real < 1) { slow += real; if (++cnt === 24 || slow > 1) { const m = slow / cnt; if (m > (small && view.film ? .042 : .026) && sc > .6) sc = Math.max(.6, sc * .82); else if (m < (small && view.film ? .036 : .0175) && sc < 1) sc = Math.min(1, sc * 1.08); slow = cnt = 0; } }
    const calm = view.calm; if (!calm) time.value += dt; const k = view.jump ? 1 : 1 - Math.exp(-Math.min(.4, real) * 6), k2 = view.jump ? 1 : 1 - Math.exp(-Math.min(.4, real) * 16); view.jump = false;
    s += (view.story - s) * k; q += (view.drift - q) * k; g += (view.gather - g) * k; ax += (view.ax - ax) * k2; ay += (view.ay - ay) * k2;
    // first an ordinary bright moon; its light walks away and the eclipse opens behind it; then the old story runs on t
    const p = clamp(s / .32), t = clamp((s - .32) / .68), day = 1 - step(.12, .74, p), ecl = step(.42, .9, p);
    const T = time.value, narrow = Math.max(0, 1.25 - cam.aspect), mx = view.mx * .5, my = view.my * .5, d0 = 6.5 + narrow * 5.6;
    // story: light, hit, cracks, burst. fly: into the field of pieces. close: they come back together and the light goes out behind them
    const fly = step(.60, 1, t), close = step(.12, .82, g), dark = step(.62, .97, g), lit = Math.max(step(.05, .24, t) * (1 - dark), day), hit = step(.27, .31, t) * (1 - step(.50, .56, t)), u = clamp((t - .48) / .42), out = u <= 0 ? 0 : 1 - Math.pow(1 - u, 2.2);
    const crack = step(.31, .48, t) * (1 - step(.80, .95, g)), burst = (out * 1.15 + q * .22 * fly) * (1 - close), an = mix(mix(-2.75, .85, step(.05, .24, t)), .42, day) - dark * 3.6;
    mu.uL.value.set(Math.sin(an) * .95, .38, Math.cos(an)); mu.uLc.value.setRGB(1.45, 1.36, 1.28).multiplyScalar(mix(.25, .88 - fly * .10 * (1 - g), lit) * (1 - day * .24)); mu.uAmb.value.setRGB(.030, .014, .018).multiplyScalar(1 - dark * .8);
    mu.uCrack.value = crack; mu.uBurst.value = burst * (1 - .5 * (view.pull || 0) * fly); mu.uClear.value = fly * (1 - close); mu.uHot.value = crack * (1 - fly * .38 + .10 * Math.sin(T * 1.3) * fly + step(.45, .74, g) * .5);
    whole.visible = t < .31 || g > .955; moon.visible = !whole.visible; moon.rotation.set(0, mix(-.5 - day * .35, 0, step(0, .27, t)) + fly * (T * .012 + q * .5) * (1 - close), 0); if (t < .27 && !calm) moon.rotation.y += Math.sin(T * .1) * .06 * (1 - step(.1, .27, t)); whole.rotation.copy(moon.rotation);
    core.visible = u < .3 || close > .7; core.material.uniforms.uK.value = crack * (g > .1 ? step(.7, 1, close) : 1 - step(.02, .3, u)); core.scale.setScalar(g > .1 ? .98 : 1 - step(.0, .3, u) * .7);
    const grow = step(.24, .31, t); beam.visible = t > .24 && t < .56; beam.scale.set(1 + .06 * Math.sin(T * 31), len * 1.02 * grow, 1 + .06 * Math.sin(T * 27)); beam.position.copy(from).addScaledVector(dir, len * grow); beam.material.uniforms.uK.value = step(.24, .27, t) * (1 - step(.50, .56, t));
    const shake = hit * .012 + (u > 0 && t < .9 ? Math.exp(-u * 9) * .07 : 0) + step(.70, .80, g) * (1 - step(.80, .92, g)) * .012;
    // camera: back from the moon, then slowly round between the pieces, then straight in front of the closed moon again
    const D = mix(d0 * mix(1, .86, step(.1, .46, t)) * mix(1, 1.16, out), 4.3 + narrow * 1.4, fly) * (1 - close) + (view.rpx ? H / 2 / (Math.tan(cam.fov * Math.PI / 360) * view.rpx) : d0 * 1.28) * close, turn = fly * (1 - close) * mix(-.25, .75, q);
    const up = view.lift * D * .63 * (1 - step(.03, .24, t)); cam.position.set(Math.sin(turn) * D + mx * (.35 + fly * .25), my * (.25 + fly * .2) - .02 + Math.sin(q * 5) * .35 * fly * (1 - close), Math.cos(turn) * D); look.set(0, 0, 0); cam.lookAt(look);
    side.setFromMatrixColumn(cam.matrixWorld, 0); high.setFromMatrixColumn(cam.matrixWorld, 1); const half = Math.tan(cam.fov * Math.PI / 360) * D; cam.position.addScaledVector(high, -up - ay * half * close).addScaledVector(side, -ax * half * cam.aspect * close);
    if (shake && !calm) { cam.position.x += Math.sin(T * 61) * shake; cam.position.y += Math.sin(T * 53 + 1) * shake; } cam.updateMatrixWorld();
    // the sun: behind the moon at both ends, far away behind the pieces in the middle
    const far = fly * (1 - step(.3, .95, g)); cam.getWorldDirection(back); const sun = step(.45, 1, fly); corona.visible = t < .24 || sun > .001; corona.material.uniforms.uSide.value = t < .24 ? 0 : 1;
    const hh = Math.tan(cam.fov * Math.PI / 360) * 15; corona.position.copy(cam.position).addScaledVector(back, 15).addScaledVector(side, view.hx * hh * cam.aspect).addScaledVector(high, view.hy * hh).multiplyScalar(far); corona.position.z -= .35 * (1 - far); corona.quaternion.copy(cam.quaternion); corona.scale.setScalar(mix(8.4, 7.4 * view.hs, far)); halo.visible = day > .01; halo.material.uniforms.uK.value = day; halo.quaternion.copy(cam.quaternion); corona.material.uniforms.uK.value = t < .24 ? ecl * (1 - step(.06, .24, t)) : sun * mix(.62, 1, step(.7, 1, g));
    // other tabs: the eclipse gives way to the boss's hole; a change of tab makes it swallow, and everything bends toward it
    const vio = holeOk ? sun * far * Math.min(1, (T - holeOk) * 1.4) * view.vio : 0, pull = view.pull || 0; uVio.value = vio; corona.material.uniforms.uK.value *= t < .24 ? 1 : 1 - vio; hole.visible = vio > .01;
    if (hole.visible) { hu.uIn.value = 1.95 + (1 - vio) * 7; hu.uOut.value = 17.4 * (.35 + .65 * vio) * (1 - pull * .3); hu.uH.value = (small ? .72 : .5) + pull * .8; hu.uSp.value = view.swirl || 0; hu.uK.value = Math.min(1, vio * 1.6); const S0 = 9.4 * view.hs * (1 + pull * .4) * (.3 + .7 * vio); hu.uUn.value = S0 / 36 * H / (2 * hh); hu.uSz.value.set(W, H); hu.uCn.value.set(W / 2 * (1 + view.hx), H / 2 * (1 + view.hy)); hu.uAn.value = view.lean + view.mx * .25 + pull * .5; }
    if (strip >= 0 && strip < STRIPS) { const n = Math.ceil(LH / STRIPS); holeT.scissor.set(0, strip * n, LW, n); renderer.setRenderTarget(holeT); renderer.render(holeS, cam); renderer.setRenderTarget(null); if (++strip === STRIPS) holeOk = Math.max(.001, time.value); }
    hitFire.visible = hit > .001; hitFire.quaternion.copy(cam.quaternion); hitFire.scale.setScalar(mix(.9, 2.6, crack)); hitFire.material.uniforms.uK.value = hit * .9; hitFire.material.uniforms.uR.value = .55 + .12 * Math.sin(T * 13);
    boom.visible = u > 0 && u < .7; boom.quaternion.copy(cam.quaternion); boom.scale.setScalar(mix(1.6, 9.5, out)); boom.material.uniforms.uK.value = step(0, .05, u) * (1 - step(.16, .66, u)) * 1.15; boom.material.uniforms.uR.value = mix(.6, 1, u);
    embers.material.uniforms.uB.value = out; embers.material.uniforms.uAct.value = t > .92 ? step(.92, 1, t) : 0;
    if (composer) { fin.uniforms.uS.value = shake * 9; bloom.strength = mix(.62, .5, fly); composer.render(); } else renderer.render(scene, cam); drawDial(); screen();
    view.shown?.(); view.shown = null;
  };
  // prepare every shader beside the page, so the page itself never freezes; then begin
  const t0 = performance.now(), log = view.times = {}, make = (n, s, c) => { const a = performance.now(); return renderer.compileAsync(s, c).then(() => { log[n] = Math.round(performance.now() - a); }); };
  let begun = false; const begin = () => { if (!begun) { begun = true; requestAnimationFrame(frame); setTimeout(() => make('hole', holeS, cam).then(() => { strip = 0; }), 700); } };
  make('scene', scene, cam).then(() => make('dial', dial, flat)).then(begin, begin); setTimeout(begin, 9000);
}

// A screen cut into uneven pieces: neighbours share the same ragged edge, so they close without a gap.
function shards(n) {
  let z = 5; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647, S = [];
  for (let i = 0; i < n; i++) { const a = i * 2.39996 + rnd() * .5, r = Math.pow((i + .5) / n, .62) * .74; S.push([Math.max(-.48, Math.min(.48, Math.cos(a) * r)), Math.max(-.48, Math.min(.48, Math.sin(a) * r))]); }
  const P = [], N = [], C = [], R = [], E = [], F = [], bend = ([x, y]) => { const e = Math.min(1, Math.min(.5 - Math.abs(x), .5 - Math.abs(y)) * 14); return [x + e * (Math.sin(y * 31 + x * 9) * .007 + Math.sin(y * 83) * .003), y + e * (Math.sin(x * 29 + y * 7) * .007 + Math.sin(x * 71) * .003)]; };
  S.forEach((s, i) => {
    let c = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]];
    S.forEach((o, j) => { if (i === j) return; const nx = o[0] - s[0], ny = o[1] - s[1], d = (o[0] ** 2 + o[1] ** 2 - s[0] ** 2 - s[1] ** 2) / 2, q = []; c.forEach((p, k) => { const w = c[(k + 1) % c.length], a = p[0] * nx + p[1] * ny - d, b = w[0] * nx + w[1] * ny - d; if (a <= 0) q.push(p); if (a * b < 0) { const t = a / (a - b); q.push([p[0] + (w[0] - p[0]) * t, p[1] + (w[1] - p[1]) * t]); } }); c = q; });
    if (c.length < 3) return; const e = []; c.forEach((p, k) => { const w = c[(k + 1) % c.length], m = Math.max(1, Math.ceil(Math.hypot(w[0] - p[0], w[1] - p[1]) / .03)); for (let t = 0; t < m; t++) e.push(bend([p[0] + (w[0] - p[0]) * t / m, p[1] + (w[1] - p[1]) * t / m])); });
    const m = e.reduce((a, p) => [a[0] + p[0] / e.length, a[1] + p[1] / e.length], [0, 0]), r = [rnd(), rnd(), rnd()], put = (x, y, d, rim, f, nx, ny, nz) => { P.push(x, y, d); N.push(nx, ny, nz); C.push(m[0], m[1]); R.push(...r); E.push(rim); F.push(f); };
    e.forEach((a, k) => { const b = e[(k + 1) % e.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / l, y = -(b[0] - a[0]) / l;
      put(...m, 0, 1, 0, 0, 0, 1); put(...a, 0, 0, 0, 0, 0, 1); put(...b, 0, 0, 0, 0, 0, 1);
      put(...m, 1.6, 1, 1, 0, 0, -1); put(...b, 1, 0, 1, x * .4, y * .4, -.9); put(...a, 1, 0, 1, x * .4, y * .4, -.9);
      put(...a, 0, .1, 2, x, y, 0); put(...a, 1, .4, 2, x, y, 0); put(...b, 0, .1, 2, x, y, 0); put(...b, 0, .1, 2, x, y, 0); put(...a, 1, .4, 2, x, y, 0); put(...b, 1, .4, 2, x, y, 0); });
  });
  const g = new THREE.BufferGeometry(), at = (k, a, w) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), w)); at('position', P, 3); at('normal', N, 3); at('ctr', C, 2); at('rnd', R, 3); at('rim', E, 1); at('face', F, 1); return g;
}

