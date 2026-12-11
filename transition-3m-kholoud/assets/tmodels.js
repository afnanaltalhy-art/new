// مجسمات درس العناصر الانتقالية (three.js)
import {THREE,root,glow,label} from './arcore.js';
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.35,metalness:.6},o));
const GLASS=()=>new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:.85,transparent:true,opacity:.35,roughness:.05,thickness:.2});

/* مصباح بفتيل: setMetal(ok) يجعل الفتيل يتوهج أو ينصهر */
export function bulb(){
  const g=new THREE.Group();
  const glass=new THREE.Mesh(new THREE.SphereGeometry(1.6,40,30),GLASS());glass.position.y=1.2;g.add(glass);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.75,.9,1.1,32),M(0xb0b6bb,{metalness:.9,roughness:.3}));neck.position.y=-.6;g.add(neck);
  for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.82,.06,8,32),M(0x8d939a));r.rotation.x=Math.PI/2;r.position.y=-.35-i*.2;g.add(r)}
  const tip=new THREE.Mesh(new THREE.SphereGeometry(.35,16,12),M(0x444a50));tip.position.y=-1.25;g.add(tip);
  const pts=[];for(let i=0;i<=60;i++){const t=i/60;pts.push(new THREE.Vector3(-.7+1.4*t,1.2+.12*Math.sin(t*Math.PI*10),0))}
  const fil=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.035,8),new THREE.MeshBasicMaterial({color:0x553322}));g.add(fil);
  [-.7,.7].forEach(x=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.6),M(0x999999));w.position.set(x,.4,0);g.add(w)});
  const gl=glow(0xffd27a,0.1,.95);gl.position.y=1.2;g.add(gl);
  const drops=[];
  g.userData={state:0,t:0,
    set(ok){this.state=ok?1:2;this.t=0;fil.visible=true;drops.forEach(d=>g.remove(d));drops.length=0;
      if(!ok){for(let i=0;i<10;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xff7a1a}));d.position.set(-.6+Math.random()*1.2,1.2,0);d.userData.v=Math.random()*.5;g.add(d);drops.push(d)}}},
    reset(){this.state=0;fil.visible=true;fil.material.color.set(0x553322);gl.scale.set(.1,.1,1);drops.forEach(d=>g.remove(d));drops.length=0},
    tick(dt){this.t+=dt;
      if(this.state===1){const k=Math.min(1,this.t*1.5);fil.material.color.setRGB(1,.75+.2*k,.4*k);gl.scale.setScalar(.1+5*k*(1+.05*Math.sin(this.t*30)))}
      if(this.state===2){fil.material.color.setRGB(1,.4,.05);gl.scale.setScalar(Math.max(.1,2.5-this.t*3));if(this.t>.45)fil.visible=false;drops.forEach(d=>{d.position.y-=dt*(1.2+d.userData.v);if(d.position.y<-.1)d.position.y=-.1})}}};
  return g;
}
/* مقياس حرارة: set(level 0..1, liquidColor) */
export function thermometer(){
  const g=new THREE.Group();
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,5,24,1,true),GLASS());tube.position.y=.6;g.add(tube);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.32,16,10,0,6.3,0,1.6),GLASS());cap.position.y=3.1;g.add(cap);
  const bulbm=new THREE.Mesh(new THREE.SphereGeometry(.7,30,20),M(0xc9ced3,{metalness:1,roughness:.12}));bulbm.position.y=-2.3;g.add(bulbm);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1,16),M(0xd6dbe0,{metalness:1,roughness:.1}));g.add(col);
  for(let i=0;i<10;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.25,.03,.03),new THREE.MeshBasicMaterial({color:0x223}));t.position.set(.45,-1.6+i*.45,0);g.add(t)}
  let lev=.15,target=.15;
  const setL=v=>{col.scale.y=Math.max(.01,v*4.4);col.position.y=-1.85+col.scale.y/2};setL(lev);
  g.userData={set(v,c){target=v;if(c!==undefined){col.material.color.set(c);bulbm.material.color.set(c)}},tick(dt){lev+=(target-lev)*Math.min(1,dt*2);setL(lev)}};
  return g;
}
/* مكعب فلز برمزه */
export function cube(sym,num,color){
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle='#'+color.toString(16).padStart(6,'0');x.fillRect(0,0,256,256);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,0,256,60);
  x.fillStyle='#1b1b1b';x.font='bold 120px Arial';x.textAlign='center';x.fillText(sym,128,165);x.font='bold 40px Arial';x.fillText(num,128,225);
  const tex=new THREE.CanvasTexture(c);const m=new THREE.MeshStandardMaterial({map:tex,metalness:.55,roughness:.35});
  return new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.1),m);
}
/* مغناطيس على شكل حرف U */
export function magnet(){
  const g=new THREE.Group();
  const arc=new THREE.Mesh(new THREE.TorusGeometry(1.2,.38,16,40,Math.PI),M(0xd63a3a,{metalness:.3,roughness:.4}));arc.rotation.z=Math.PI;g.add(arc);
  [-1.2,1.2].forEach((x,i)=>{const leg=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,1.4,24),M(i?0x2f6fd6:0xd63a3a,{metalness:.3,roughness:.4}));leg.position.set(x,.7,0);g.add(leg);
    const tip=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.35,24),M(0xcfd4d8,{metalness:1,roughness:.2}));tip.position.set(x,1.55,0);g.add(tip)});
  return g;
}
/* برج من الفولاذ */
export function tower(){
  const g=new THREE.Group();const steel=M(0x9aa6b2,{metalness:.9,roughness:.25});const glassM=new THREE.MeshStandardMaterial({color:0x6fb7d6,metalness:.4,roughness:.1,transparent:true,opacity:.75});
  const h=6;const body=new THREE.Mesh(new THREE.BoxGeometry(1.6,h,1.6),glassM);body.position.y=h/2-2;g.add(body);
  for(let i=0;i<=12;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(1.7,.06,1.7),steel);f.position.y=-2+i*h/12;g.add(f)}
  [[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.1,h,.1),steel);c.position.set(x,h/2-2,z);g.add(c)});
  const top=new THREE.Mesh(new THREE.ConeGeometry(.5,1.2,4),steel);top.position.y=h-1.4;top.rotation.y=Math.PI/4;g.add(top);
  return g;
}
/* بلورات ملونة (الكروم) */
export function crystals(){
  const g=new THREE.Group();const cols=[0x2e9e5b,0xd63a3a,0xf2c230,0x7a4e8c,0x2f6fd6,0xe8590c];
  for(let i=0;i<9;i++){const h=.8+Math.random()*1.6;const m=new THREE.Mesh(new THREE.CylinderGeometry(0,.28,h,6),new THREE.MeshPhysicalMaterial({color:cols[i%6],roughness:.1,metalness:.1,transmission:.3,transparent:true,opacity:.9}));
    const a=i/9*6.28;m.position.set(Math.cos(a)*.7,h/2-1,Math.sin(a)*.7);m.rotation.z=Math.cos(a)*.4;m.rotation.x=Math.sin(a)*.4;g.add(m)}
  const base=new THREE.Mesh(new THREE.DodecahedronGeometry(1.1),M(0x8c8f93,{metalness:.2,roughness:.9}));base.scale.y=.45;base.position.y=-1.2;g.add(base);
  return g;
}
/* كأس بفقاعات: setRate(r) */
export function beaker(){
  const g=new THREE.Group();
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.1,3,40,1,true),GLASS());g.add(glass);
  const liq=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.05,1.9,40),new THREE.MeshPhysicalMaterial({color:0x9ad0ff,transparent:true,opacity:.55,roughness:.1}));liq.position.y=-.5;g.add(liq);
  const powder=new THREE.Mesh(new THREE.CylinderGeometry(.6,.7,.12,24),M(0x2b2b2b,{metalness:0,roughness:1}));powder.position.y=-1.4;powder.visible=false;g.add(powder);
  const B=[];for(let i=0;i<70;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.05+Math.random()*.05,8,6),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.75,roughness:0}));b.visible=false;g.add(b);B.push(b)}
  let rate=.05;
  g.userData={setRate(r,showPowder){rate=r;powder.visible=!!showPowder},tick(dt){B.forEach(b=>{if(!b.visible&&Math.random()<rate*dt*20){b.visible=true;b.position.set((Math.random()-.5)*1.6,-1.35,(Math.random()-.5)*1.6)}if(b.visible){b.position.y+=dt*(1+Math.random());if(b.position.y>.45)b.visible=false}})}};
  return g;
}
export {label,glow,THREE,root};
