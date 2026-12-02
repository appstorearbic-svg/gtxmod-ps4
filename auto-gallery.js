(function(){
 if(window.__gtxAG2)return;window.__gtxAG2=1;
 var BASE="https://gtxmod-ps4.pages.dev/api/img",META=null,st=new WeakMap(),PERIOD=5000,IDLE=9000;
 function getMeta(){if(META)return Promise.resolve(META);
  return fetch("/api/img-meta",{cache:"no-store"}).then(function(r){return r.json();}).then(function(d){META=(d&&d.counts)||{};return META;}).catch(function(){META={};return META;});}
 function urlsFor(card,meta){
  var id=card.getAttribute("data-id")||"",box=card.querySelector(".gtx-media");
  if(!box||!id)return null;
  var n=Number(meta[id])||0,a=[],i;
  if(n>=2){for(i=0;i<n&&i<6;i++)a.push(BASE+"?id="+encodeURIComponent(id)+"&v="+i);return {box:box,list:a};}
  try{var d=JSON.parse(box.getAttribute("data-images")||"[]");if(Array.isArray(d)&&d.length>1)return {box:box,list:d};}catch(e){}
  return null;}
 function build(box,list){
  box.querySelectorAll(".gtx-ag").forEach(function(n){n.remove();});
  var L=document.createElement("div");L.className="gtx-ag";
  L.style.cssText="position:absolute;inset:0;z-index:1;background:#0b1220;touch-action:pan-y";
  var slides=list.map(function(u,i){var m=document.createElement("img");m.src=u;m.alt="";
   m.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:"+(i?0:1)+";transition:opacity .5s ease";L.appendChild(m);return m;});
  var D=document.createElement("div");D.style.cssText="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:5";
  var dots=list.map(function(u,i){var d=document.createElement("i");d.setAttribute("data-i",i);
   d.style.cssText="width:7px;height:7px;border-radius:50%;cursor:pointer;transition:.2s;background:"+(i?"#ffffff66":"#38bdf8");D.appendChild(d);return d;});
  L.appendChild(D);
  function mk(t,side){var b=document.createElement("button");b.type="button";b.textContent=t;
   b.style.cssText="position:absolute;top:50%;transform:translateY(-50%);"+side+":8px;z-index:5;width:30px;height:30px;border:0;border-radius:50%;background:#050505b0;color:#fff;font-size:15px;line-height:1;cursor:pointer";L.appendChild(b);return b;}
  var prev=mk("\u203A","right"),next=mk("\u2039","left");
  box.appendChild(L);
  var s={i:0,n:list.length,box:box,L:L,slides:slides,dots:dots,touch:0,last:Date.now()};
  s.go=function(k){s.i=(k+s.n)%s.n;s.last=Date.now();
   s.slides.forEach(function(m,j){m.style.opacity=j===s.i?"1":"0";});
   s.dots.forEach(function(d,j){d.style.background=j===s.i?"#38bdf8":"#ffffff66";d.style.transform=j===s.i?"scale(1.3)":"scale(1)";});};
  next.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(s.i+1);});
  prev.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(s.i-1);});
  dots.forEach(function(d){d.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();s.touch=Date.now();s.go(+d.getAttribute("data-i"));});});
  var x0=null;
  L.addEventListener("pointerdown",function(e){x0=e.clientX;s.touch=Date.now();});
  L.addEventListener("pointerup",function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;s.touch=Date.now();if(Math.abs(dx)>40)s.go(s.i+(dx<0?1:-1));});
  L.addEventListener("pointercancel",function(){x0=null;});
  st.set(box,s);}
 function tick(){
  if(document.hidden)return;
  var meta=META||{},now=Date.now();
  document.querySelectorAll(".mod-card[data-id]").forEach(function(card){
   var r=urlsFor(card,meta),box=card.querySelector(".gtx-media");
   if(!box)return;
   if(box.querySelector(".gtx-media-video"))return;
   if(!r){var o=st.get(box);if(o){o.L.remove();st.delete(box);}return;}
   var s=st.get(box);
   if(!s||!box.contains(s.L)||s.n!==r.list.length){build(box,r.list);s=st.get(box);}
   var b=box.getBoundingClientRect();
   if(b.bottom<0||b.top>window.innerHeight)return;
   if(now-s.touch<IDLE)return;
   if(box.matches(":hover"))return;
   if(now-s.last>=PERIOD)s.go(s.i+1);});}
 getMeta().then(function(){tick();setInterval(tick,700);});
 setInterval(function(){META=null;getMeta();},60000);
})();
