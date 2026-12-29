import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mount(host:HTMLElement, mode:string, select:(index:number)=>void){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
  const canvas=renderer.domElement;
  host.appendChild(canvas);
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,60);
  const model=new T.Group();
  scene.add(model,new T.HemisphereLight(0xffffff,0x9186fc,1.85));
  const key=new T.DirectionalLight(0xfffaff,2.6), rim=new T.DirectionalLight(0x53faff,3.4);
  key.position.set(-4,6,5);rim.position.set(4,1,-3);scene.add(key,rim);
  const material=(color:number,glow=0)=>new T.MeshStandardMaterial({color,emissive:glow,roughness:.3,metalness:.16});
  const violet=material(0x6542ff,0x180457),ice=material(0xf2efff),mint=material(0x00c7b2,0x003634),
    ink=material(0x211950),lilac=material(0xb8a0ff),cyan=material(0x43fffd,0x009999),pink=material(0xff806b);
  function mesh(parent:T.Object3D,g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0){
    const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj
  }
  function box(p:T.Object3D,m:T.Material,w:number,h:number,d:number,x=0,y=0,z=0,r=.07){
    return mesh(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)
  }
  function ring(p:T.Object3D,m:T.Material,r:number,w:number,z=0,arc=2*Math.PI){
    return mesh(p,new T.TorusGeometry(r,w,8,64,arc),m,0,0,z)
  }
  const orb=new T.Group();model.add(orb);
  const ball=mesh(orb,new T.SphereGeometry(.89,40,28),violet);
  const visor=box(orb,ink,1.33,.72,.5,0,0,.7,.25);
  for(const x of [-.28,.28])box(visor,cyan,.12,.29,.08,x,0,.25);
  const halo=ring(orb,lilac,1.08,.025);halo.rotation.x=.42;
  const progress=ring(orb,cyan,1.19,.047,0,4.8);
  const items:T.Group[]=[],states:T.Mesh[]=[],graph=mode==="graph";
  const count=graph?11:mode==="live"?8:6;
  for(let i=0;i<count;i++){
    const angle=Math.PI*.82-i*2*Math.PI/count;
    const p=new T.Group();model.add(p);items.push(p);
    p.position.set(Math.cos(angle)*2.54,Math.sin(angle)*2.02,Math.sin(angle*2)*.31);
    p.rotation.set(.12,-.26*Math.cos(angle),Math.cos(angle)*.12);
    const path=new T.QuadraticBezierCurve3(new T.Vector3(),new T.Vector3(p.position.x*.6,p.position.y*.35,-.5),p.position);
    mesh(model,new T.TubeGeometry(path,12,.012,5,false),lilac);
    if(graph||mode==="live"){
      states.push(mesh(p,new T.IcosahedronGeometry(.32,2),lilac));
      ring(p,ice,.35,.022);continue
    }
    if(i===0){
      box(p,ice,1.25,1.08,.2);
      box(p,violet,1.27,.29,.22,0,.4,0);
      for(const x of [-.37,.37])box(p,ink,.09,.28,.12,x,.54,.1);
      for(let j=0;j<8;j++)box(p,j===5?mint:lilac,.17,.16,.04,(j%4-1.5)*.25,.06-Math.floor(j/4)*.27,.11);
    }else if(i===1){
      box(p,ice,.81,1,.16);
      for(let j=0;j<4;j++)box(p,j?lilac:violet,j===3?.28:.54,.07,.04,j===3?-.13:0,.28-j*.19,.09);
    }else if(i===2){
      box(p,ice,1.31,1.12,.19);
      for(let j=0;j<3;j++){
        const y=.31-j*.31;
        box(p,j===2?lilac:mint,.21,.21,.05,-.4,y,.11);
        box(p,j?lilac:violet,.62,.1,.04,.14,y,.11)
      }
    }else if(i===3){
      ring(p,mint,.49,.09);box(p,ice,.9,.9,.18,0,0,-.05,.45);
      box(p,ink,.07,.32,.06,0,.13,.08);box(p,ink,.25,.06,.06,.1,0,.08);
      box(p,mint,.26,.14,.15,0,.64,0);
    }else if(i===4){
      box(p,violet,.42,.75,.38,0,.12,0,.19);
      ring(p,mint,.35,.05,0,Math.PI).rotation.z=Math.PI;
      box(p,mint,.09,.32,.09,0,-.46);box(p,mint,.52,.09,.12,0,-.61)
    }else{
      for(let j=0;j<4;j++)box(p,[lilac,violet,mint,cyan][j],.2,.3+j*.23,.27,(j-1.5)*.27,-.31+j*.115);
    }
  }
  const globe=mesh(model,new T.SphereGeometry(1.21,20,12),new T.MeshBasicMaterial({color:0x64faff,wireframe:true,transparent:true,opacity:.4}));
  globe.visible=mode==="voice";
  const wave=Array.from({length:13},(_,i)=>box(model,cyan,.055,.5,.08,(i-6)*.11,-1.33,.5));
  wave.forEach(v=>v.visible=globe.visible);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false,frame=0,previous=-100,tx=0,ty=0,disposed=false;
  const mouse=new T.Vector2(),ray=new T.Raycaster();
  const point=(e:PointerEvent|MouseEvent)=>{
    const b=canvas.getBoundingClientRect();
    mouse.set(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height);
    tx=mouse.x;ty=mouse.y
  };
  canvas.onpointermove=point;
  canvas.onpointerleave=()=>{tx=ty=0};
  canvas.onclick=e=>{
    point(e);ray.setFromCamera(mouse,camera);
    const hit=ray.intersectObjects(items,true)[0];
    if(hit)select(items.findIndex(p=>p===hit.object.parent));
  };
  function draw(time:number){
    if(disposed||!visible||document.hidden)return;
    if(!reduced.matches)frame=requestAnimationFrame(draw);
    if(time-previous<33&&!reduced.matches)return;
    previous=time;
    const t=reduced.matches?0:time*.001, index=Number(host.dataset.index);
    camera.position.x+=((reduced.matches?0:tx*.93)-camera.position.x)*.1;
    camera.position.y+=((reduced.matches?0:ty*.67)-camera.position.y)*.1;
    camera.lookAt(0,0,0);
    orb.position.y=.07*Math.sin(t*1.4);halo.rotation.y=.55*Math.sin(t);
    progress.rotation.z=t*.36;globe.rotation.y=t*.22;
    wave.forEach((v,i)=>v.scale.y=.3+Math.abs(Math.sin(t*4+i*.6)));
    items.forEach((p,i)=>{
      const active=i===index;
      const goal=active?1.22:1;
      p.scale.setScalar(reduced.matches?goal:p.scale.x+(goal-p.scale.x)*.12);
      p.position.z=.26*Math.sin(i*2+t)+Number(active)*.28;
      if(states[i])states[i].material=graph?(active?cyan:violet):({completed:mint,failed:pink,processing:cyan,waiting:violet,skipped:ink} as Record<string,T.Material>)[host.dataset.states?.split(",")[i]||""]||lilac;
    });
    if(mode==="problem")ball.material=pink;
    if(mode==="progress"||mode==="focus"){
      const fraction=Number(host.dataset.progress)||0;
      progress.geometry.setDrawRange(0,Math.floor(64*Math.min(1,fraction))*8*6);
      items.forEach(p=>p.visible=false);
      model.children.forEach(o=>{if(o instanceof T.Mesh && o.geometry.type==="TubeGeometry")o.visible=false});
      orb.scale.setScalar(1.85);
    }
    renderer.render(scene,camera);host.dataset.ready="true"
  }
  function resume(){cancelAnimationFrame(frame);previous=-100;frame=requestAnimationFrame(draw)}
  const resize=new ResizeObserver(()=>{
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,w<600?1.15:1.6));
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(9.45,11.6/camera.aspect);
    camera.updateProjectionMatrix();resume()
  });
  const view=new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()});
  const data=new MutationObserver(()=>{if(reduced.matches)resume()});
  data.observe(host,{attributes:true,attributeFilter:["data-index","data-progress","data-states"]});
  view.observe(host);resize.observe(host);
  document.addEventListener("visibilitychange",resume);reduced.addEventListener("change",resume);
  canvas.addEventListener("webglcontextlost",()=>{visible=false;delete host.dataset.ready});
  return ()=>{
    disposed=true;cancelAnimationFrame(frame);resize.disconnect();view.disconnect();data.disconnect();
    document.removeEventListener("visibilitychange",resume);reduced.removeEventListener("change",resume);
    scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});
    renderer.dispose();renderer.forceContextLoss();canvas.remove();delete host.dataset.ready;
  }
}