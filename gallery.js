(function(){
if(window.__gtxGal)return;window.__gtxGal=1;
const st=document.createElement("style");
st.textContent=".gtx-media .gtx-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.4,0,.2,1);will-change:transform}.gtx-gal-dots{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:4}.gtx-gal-dots i{width:7px;height:7px;border-radius:50%;background:#ffffff66;transition:.2s;cursor:pointer}.gtx-gal-dots i.on{background:#38bdf8;transform:scale(1.3)}.gtx-gal-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:30px;height:30px;border:0;border-radius:50%;background:#050505b0;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;transition:.2s}.gtx-media:hover .gtx-gal-nav{opacity:1}.gtx-gal-prev{right:8px}.gtx-gal-next{left:8px}";
document.head.appendChild(st);
const timers=new Map();
function init(el){
 if(el.dataset.galDone)return;el.dataset.galDone="1";
 let imgs=[];try{imgs=JSON.parse(el.dataset.images||"[]")}catch(e){}
 imgs=imgs.filter(Boolean);
 if(imgs.length<2||el.querySelector("video"))return;
 const first=el.querySelector("img");if(!first)return;
 const slides=[first];first.classList.add("gtx-slide");first.style.transform="translateX(0)";
 for(let i=1;i<imgs.length;i++){const im=document.createElement("img");im.className="gtx-slide";im.src=imgs[i];im.loading="lazy";im.style.transform="translateX(-100%)";el.appendChild(im);slides.push(im);}
 const dots=document.createElement("div");dots.className="gtx-gal-dots";dots.innerHTML=imgs.map((_,i)=>'<i class="'+(i===0?"on":"")+'"></i>').join("");el.appendChild(dots);
 const prev=document.createElement("button");prev.className="gtx-gal-nav gtx-gal-prev";prev.textContent="›";
 const next=document.createElement("button");next.className="gtx-gal-nav gtx-gal-next";next.textContent="‹";
 el.appendChild(prev);el.appendChild(next);
 let idx=0;const wait=5000+Math.random()*2000;
 function show(n){
  const old=slides[idx];idx=(n+slides.length)%slides.length;const nw=slides[idx];
  nw.style.transition="none";nw.style.transform="translateX(-100%)";void nw.offsetWidth;
  nw.style.transition="";old.style.transform="translateX(100%)";nw.style.transform="translateX(0)";
  setTimeout(()=>{old.style.transition="none";old.style.transform="translateX(-100%)";},650);
  dots.querySelectorAll("i").forEach((d,i)=>d.classList.toggle("on",i===idx));
  schedule();
 }
 function schedule(){clearTimeout(timers.get(el));timers.set(el,setTimeout(()=>show(idx+1),wait));}
 prev.onclick=e=>{e.stopPropagation();show(idx-1);};
 next.onclick=e=>{e.stopPropagation();show(idx+1);};
 dots.querySelectorAll("i").forEach((d,i)=>d.onclick=e=>{e.stopPropagation();show(i);});
 schedule();
}
function scan(){document.querySelectorAll(".gtx-media[data-images]").forEach(init);}
scan();
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)timers.forEach(t=>clearTimeout(t));else scan();});
})();


/* محرك عرض تلقائي مستقل: بناء + تبديل كل 5 ثواني + سحب + نقاط + أسهم */
(function(){
 if(window.__gtxAutoGal)return;window.__gtxAutoGal=1;
 const PERIOD=5000,IDLE=9000,st=new WeakMap();
 function urls(c){try{const a=JSON.parse(c.getAttribute("data-images")||"[]");return Array.isArray(a)?a.filter(u=>typeof u==="string"&&u):[];}catch(e){return[];}}
 function build(c,list){
  c.querySelectorAll(".gtx-auto-layer").forEach(n=>n.remove());
  const layer=document.createElement("div");layer.className="gtx-auto-layer";
  layer.style.cssText="position:absolute;inset:0;z-index:1;background:#0b1220;touch-action:pan-y";
  const slides=list.map((u,i)=>{const im=document.createElement("img");im.className="gtx-auto-slide";im.src=u;im.alt="";im.loading="lazy";
   im.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:"+(i?0:1)+";transition:opacity .55s ease";layer.appendChild(im);return im;});
  const dots=document.createElement("div");dots.className="gtx-auto-dots";
  dots.style.cssText="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:5";
  const ds=list.map((u,i)=>{const d=document.createElement("i");d.dataset.i=i;
   d.style.cssText="width:7px;height:7px;border-radius:50%;cursor:pointer;transition:.2s;background:"+(i?"#ffffff66":"#38bdf8");dots.appendChild(d);return d;});
  layer.appendChild(dots);
  function mk(txt,side){const b=document.createElement("button");b.type="button";b.textContent=txt;
   b.style.cssText="position:absolute;top:50%;transform:translateY(-50%);"+side+":8px;z-index:5;width:30px;height:30px;border:0;border-radius:50%;background:#050505b0;color:#fff;font-size:15px;line-height:1;cursor:pointer";layer.appendChild(b);return b;}
  const prev=mk("\u203A","right"),next=mk("\u2039","left");
  c.appendChild(layer);
  const s={i:0,n:list.length,layer,slides,dots:ds,touch:0,last:Date.now()};
  s.go=function(k){s.i=(k+s.n)%s.n;s.last=Date.now();
   s.slides.forEach((im,j)=>{im.style.opacity=j===s.i?"1":"0";});
   s.dots.forEach((d,j)=>{d.style.background=j===s.i?"#38bdf8":"#ffffff66";d.style.transform=j===s.i?"scale(1.3)":"scale(1)";});};
  next.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(s.i+1);});
  prev.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(s.i-1);});
  ds.forEach(function(d){d.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(+d.dataset.i);});});
  let x0=null;
  layer.addEventListener("pointerdown",function(e){x0=e.clientX;s.touch=Date.now();});
  layer.addEventListener("pointerup",function(e){if(x0===null)return;const dx=e.clientX-x0;x0=null;s.touch=Date.now();if(Math.abs(dx)>40)s.go(s.i+(dx<0?1:-1));});
  layer.addEventListener("pointercancel",function(){x0=null;});
  st.set(c,s);c.dataset.auto="1";
 }
 function tick(){
  if(document.hidden)return;
  const now=Date.now();
  document.querySelectorAll(".gtx-media[data-images]").forEach(function(c){
   if(c.querySelector(".gtx-media-video"))return;
   const list=urls(c),old=st.get(c);
   if(list.length<2){if(old){old.layer.remove();st.delete(c);delete c.dataset.auto;}return;}
   if(!old||!c.contains(old.layer)||old.n!==list.length)build(c,list);
   const s=st.get(c);if(!s)return;
   const r=c.getBoundingClientRect();
   if(r.bottom<0||r.top>window.innerHeight)return;
   if(now-s.touch<IDLE)return;
   if(c.matches(":hover"))return;
   if(now-s.last>=PERIOD)s.go(s.i+1);
  });
 }
 setInterval(tick,700);
 if(document.readyState!=="loading")tick();else document.addEventListener("DOMContentLoaded",tick);
})();
