(() => {
'use strict';
const {fields,sections,visits,project}=globalThis.DigitalMe;
const $=s=>document.querySelector(s);
const create=(tag,parent,content,cls)=>{
 const el=document.createElement(tag); el.textContent=content;
 if(cls) el.className=cls; parent.append(el); return el;
};
let visit=2,topic=0,yaw=-0.27;
const levels=[.18,.70,.42,.55,.30];
const dates=visits.map(v=>Number(v.date.slice(-2))+' Nov');
const controls=(host,titles,fn)=>titles.map((title,i)=>{
 const b=create('button',$(host),title);b.type='button';b.onclick=()=>{fn(i);show()};return b;
});
const timeline=controls('.visits',dates,i=>visit=i);
const topics=controls('#topics',sections,i=>topic=i);
topics.forEach((b,i)=>b.style.setProperty('--top',100*levels[i]+'%'));
const format=(q,v)=>q.type==='boolean'?(v?'Yes':'No'):q.type==='choice'?q.options.find(o=>o.value===v).label:
  q.type==='scale'?v+' / 5':v.toLocaleString('en-GB')+' '+q.unit;
function show(){
 const allowed=fields.filter(q=>!q.confidential||$('#private').checked).map(q=>q.id);
 const graphs=visits.map(v=>project(v,allowed));
 const current=graphs[visit],section=sections[topic];
 topics.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===topic)));
 timeline.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===visit)));
 $('.caption').textContent='0'+(topic+1)+' / '+section;
 $('#day').textContent=dates[visit]+' 2026';
 $('#section-title').textContent=section;
 $('#count').textContent=current.edges.length+' of '+fields.length+' visible';
 const panel=$('#answers');panel.replaceChildren();
 for(const q of fields.filter(f=>f.section===section)){
  const node=current.nodes.find(n=>n.id===q.id);
  const row=create('article',panel,'');
  create('p',row,q.text);
  const reading=create('div',row,'','reading');
  if(!node){create('span',reading,'Hidden sample');continue}
  create('b',reading,format(q,node.value));
  if(typeof node.value==='number'){
   const chart=create('div',row,'','bars');
   chart.id='bars-'+q.id;
   chart.setAttribute('aria-label','Fictional visits');
   chart.setAttribute('role','group');
   graphs.forEach((g,i)=>{
    const item=g.nodes.find(n=>n.id===q.id);
    const bar=create('button',chart,dates[i]+' · '+item.value);
    bar.type='button';
    bar.setAttribute('aria-pressed',String(i===visit));
    bar.style.setProperty('--v',(100*item.value/q.max)+'%');
    bar.onclick=()=>{visit=i;show();$('#bars-'+q.id).children[i].focus()};
   });
  }
  if(visit){
   const prev=graphs[visit-1].nodes.find(n=>n.id===q.id);
   if(prev) create('span',reading,dates[visit-1]+' · '+format(q,prev.value),'previous');
  }
 }
 draw();
}
// A surface of elliptical cross-sections. Radii, depth and centreline vary independently.
const points=[];
function surface(profile,sign=1){
 for(let j=0;j<profile.length-1;j++){
  const a=profile[j],b=profile[j+1],n=Math.max(2,Math.round((b[0]-a[0])*2));
  for(let i=0;i<n;i++){
   const [y,x,rx,rz,z]=a.map((v,k)=>v+(b[k]-v)*i/n);
   const sides=Math.max(10,Math.round(Math.max(rx,rz)*7));
   for(let k=0;k<sides;k++){
    const t=k*2*Math.PI/sides;
    points.push([sign*(x+rx*Math.cos(t)),y,z+rz*Math.sin(t),i%3===0]);
   }
  }
 }
}
surface([[0,0,.4,.4,0],[1,0,2.5,3,0],[3,0,3.7,4.6,0],[7,0,3.8,4.8,.2],[10,0,3.1,4,1],[12,0,2.2,2.8,1.6],[13,0,2.6,3,.2],[16,0,3,3.6,0],[18,0,10,5,0],[21,0,11.5,6.5,0],[25,0,11.2,7.4,.5],[31,0,9,6.4,.4],[37,0,8,5.9,0],[43,0,9.5,6.7,0],[48,0,10,7,-.5],[51,0,8,5,0],[52,0,3,3,0]]);
for(const s of [-1,1]){
 surface([[18,10,.6,1,0],[20,11,3.1,3.7,0],[23,12.4,3.4,4,0],[30,14.7,2.9,3,0],[36,16.5,2.15,2.7,-.5],[40,17.9,2.5,2.9,0],[48,20,1.45,1.8,1.5],[51,20.9,1.8,2.1,2],[56,22,1,1.5,3],[57,22,.4,.6,3]],s);
 surface([[44,5,4.5,5.8,0],[50,5.5,5,7,0],[57,6,4.4,5.6,.4],[67,6.6,2.9,3.8,1],[71,6.8,2.8,3.1,1],[76,7,3.2,4,-.3],[81,7.4,2.9,3.6,-.8],[93,8.2,1.6,2,-.6],[95,8.3,1.8,2.4,0],[98,8.8,2.3,5.1,2.4],[99.5,9,2.2,5.6,2.7],[100,9,1,3,3]],s);
}
const c=$('canvas'),ctx=c.getContext('2d');
function draw(){
 if(!ctx) return;
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);
 c.width=w*d;c.height=h*d;ctx.scale(d,d);
 const x0=w/2,y0=50,scale=Math.min((h-130)/100,w/80),cos=Math.cos(yaw),sin=Math.sin(yaw);
 const top=(h-100*scale-22)/2;
 function line(a,b,colour){ctx.beginPath();ctx.strokeStyle=colour;ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
 for(let i=-8;i<=8;i++){
  line([x0+i*w/16,0],[x0+i*w/16,h],'#94ebe909');
  line([0,h/2+i*w/16],[w,h/2+i*w/16],'#94ebe909');
 }
 for(const r of [13,18,24]){
  ctx.strokeStyle='#60f4db44';ctx.beginPath();ctx.ellipse(x0,top+100*scale,r*scale,r*scale*.13,0,0,7);ctx.stroke();
 }
 const selected=(topics[topic].offsetTop-top)/scale;
 for(const [x,y,z,stripe] of points){
  const depth=z*cos-x*sin,k=scale*180/(180-depth);
  const sx=x0+(x*cos+z*sin)*k,sy=top+y0*scale+(y-y0)*k;
  const focus=Math.abs(selected-y)<4;
  ctx.globalAlpha=Math.max(.12,Math.min(1,.46+depth*.033+(stripe ? .22 : 0)));
  ctx.fillStyle=focus?'#ffe4a3':stripe?'#aeffef':'#46cfcf';
  const size=focus?1.7:1.18;
  ctx.fillRect(sx,sy,size,size);
 }
 ctx.globalAlpha=1;
 topics.forEach((b,i)=>{
  const side=i%2?1:-1,y=b.offsetTop,edge=b.offsetLeft+(side===1?0:b.offsetWidth);
  const target=x0+side*scale*(i===0?4:9);
  line([edge,y],[target,y],i===topic?'#ffe0a6':'#5bbfbba8');
  ctx.beginPath();ctx.arc(target,y,i===topic?5:3,0,7);
  ctx.fillStyle=i===topic?'#ffe0a6':'#80dddb';ctx.fill();
 });
}
$('#private').onchange=show;
$('#left').onclick=()=>{yaw-=Math.PI/6;draw()};
$('#right').onclick=()=>{yaw+=Math.PI/6;draw()};
$('#reset').onclick=()=>{yaw=0;draw()};
let last=null;
c.onpointerdown=e=>{last=e.clientX;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(last!=null){yaw+=(e.clientX-last)*.015;last=e.clientX;draw()}};
c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>{last=null};
new ResizeObserver(draw).observe(c);
show();
})();
