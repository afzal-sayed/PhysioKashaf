// Renders the glass spine sprite (public/img/spine.webp) from a small shader, so the site ships
// a plain image instead of live 3D. Run: node scripts/render-spine.mjs
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const W = 320, H = 520, FRAMES = 24
const frag = `precision highp float;uniform vec2 R;uniform float A;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float vert(vec3 p){
  float w=1.+.2*smoothstep(.02,.3,abs(p.y));
  vec2 e=vec2(length(p.xz*vec2(.82,1.))-.46*w,abs(p.y)-.17);
  float d=min(max(e.x,e.y),0.)+length(max(e,0.))-.14;
  vec3 m=vec3(abs(p.x),p.yz);
  float ar=cap(m,vec3(.3,.08,-.42),vec3(.24,.05,-.86),.16);
  ar=smin(ar,cap(m,vec3(.24,.05,-.86),vec3(0.,0.,-1.08),.16),.14);
  ar=smin(ar,cap(m,vec3(.3,.06,-.78),vec3(.98,.14,-1.02),.13),.2);
  ar=smin(ar,cap(m,vec3(.34,.1,-.8),vec3(.36,.3,-.82),.13),.14);
  ar=smin(ar,cap(m,vec3(0.,0.,-1.05),vec3(0.,-.2,-1.5),.14),.2);
  return smin(d,ar,.18);
}
float map(vec3 p){
  p.xz=rot(A)*p.xz; float d=9.;
  for(int i=0;i<5;i++){float t=float(i)-2.;
    vec3 q=p-vec3(0.,t*.86,.16*cos(t*.9)-.05);q.yz=rot(t*.12)*q.yz;d=min(d,vert(q/.96)*.96);}
  return d*.8;
}
vec3 nor(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 env(vec3 d){
  float s=smoothstep(.55,.95,d.y)*.9+smoothstep(.8,.97,dot(d,normalize(vec3(-.8,.35,.5))))*1.5+smoothstep(.86,.98,dot(d,normalize(vec3(.9,.1,.35))))*1.1;
  vec3 b=mix(vec3(.03,.2,.25),vec3(.42,.86,.92),.5+.5*d.y);
  b+=vec3(.95,.62,.3)*pow(max(dot(d,normalize(vec3(.8,-.3,-.5))),0.),8.)*.9;
  return b+vec3(.85,.97,1.)*s;}
void main(){
  vec4 acc=vec4(0.);
  for(int sx=0;sx<2;sx++)for(int sy=0;sy<2;sy++){
    vec2 uv=(gl_FragCoord.xy+vec2(float(sx),float(sy))*.5-.5*R)/R.y;
    vec3 ro=vec3(0.,1.3,9.),f0=normalize(-ro),u0=normalize(cross(cross(f0,vec3(0.,1.,0.)),f0)),rd=normalize(f0+uv.x*.68*cross(f0,u0)+uv.y*.68*u0);
    float t=5.5;bool hit=false;vec3 p;
    for(int i=0;i<110;i++){p=ro+rd*t;float d=map(p);if(d<.0015){hit=true;break;}t+=d;if(t>13.)break;}
    if(hit){
      vec3 n=nor(p),v=-rd;float f=pow(1.-max(dot(n,v),0.),2.6);
      vec3 r=refract(rd,n,1./1.32);float th=.06;vec3 q=p+r*.06;
      for(int i=0;i<44;i++){float d=-map(q);if(d<.003)break;q+=r*max(d,.015);th+=max(d,.015);}
      vec3 n2=-nor(q),o=refract(r,n2,1.32);if(dot(o,o)<.1)o=reflect(r,n2);
      vec3 body=env(o)*exp(-th*vec3(1.05,.32,.26));
      vec3 c=mix(body,env(reflect(rd,n)),.12+.88*f);
      c+=vec3(.75,.95,1.)*pow(max(dot(reflect(rd,n),normalize(vec3(-.5,.8,.6))),0.),60.)*1.4;
      c=1.-exp(-c*1.7);
      float a=clamp(.42+f*.6+dot(c,vec3(.33))*.55,0.,1.);
      acc+=vec4(c*a,a);
    }}
  gl_FragColor=acc/4.;
}`
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: W, height: H } })
await p.setContent(`<body style="margin:0;background:transparent"><canvas width=${W} height=${H}></canvas>`)
const err = await p.evaluate((fs) => {
  const g = (window.g = document.querySelector('canvas').getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }))
  const pr = (window.pr = g.createProgram())
  for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [g.FRAGMENT_SHADER, fs]]) {
    const sh = g.createShader(t); g.shaderSource(sh, s); g.compileShader(sh)
    if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) return g.getShaderInfoLog(sh)
    g.attachShader(pr, sh)
  }
  g.linkProgram(pr); g.useProgram(pr)
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
  g.uniform2f(g.getUniformLocation(pr, 'R'), g.canvas.width, g.canvas.height)
}, frag)
if (err) throw new Error(err)
const frames = []
for (let i = 0; i < FRAMES; i++) {
  const url = await p.evaluate((a) => { g.uniform1f(g.getUniformLocation(pr, 'A'), a); g.drawArrays(g.TRIANGLES, 0, 3); g.finish(); return g.canvas.toDataURL('image/png') }, 0.5 + (i / FRAMES) * Math.PI * 1.5)
  frames.push(Buffer.from(url.split(',')[1], 'base64'))
}
await b.close()
const info = await sharp({ create: { width: W, height: H * FRAMES, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite(frames.map((input, i) => ({ input, left: 0, top: i * H }))).webp({ quality: 62, alphaQuality: 70, effort: 6 }).toFile('public/img/spine.webp')
console.log('spine.webp', Math.round(info.size / 1024), 'KB')
if (process.argv[2]) await sharp({ create: { width: W * 4, height: H, channels: 3, background: '#0a2e36' } }).composite([0, 6, 12, 18].map((f, i) => ({ input: frames[f], left: i * W, top: 0 }))).png().toFile(process.argv[2])
