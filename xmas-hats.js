(function(){
 if(window.__gtxHats)return;window.__gtxHats=1;
 var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var SPRITE='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 '<linearGradient id="hRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d5e"/><stop offset=".45" stop-color="#e01b34"/><stop offset="1" stop-color="#96061f"/></linearGradient>'+
 '<linearGradient id="hFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f3f8fc"/><stop offset="1" stop-color="#cfe0ee"/></linearGradient>'+
 '<radialGradient id="hPom" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f0f6fb"/><stop offset="1" stop-color="#c9dbea"/></radialGradient>'+
 '<filter id="hSh" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="0" dy="2.2" stdDeviation="2.4" flood-color="#0a1b2a" flood-opacity=".38"/></filter>'+
 '<symbol id="gtxHatSym" viewBox="0 0 120 100"><g filter="url(#hSh)">'+
 '<path d="M17 70 C21 36 43 9 71 9 C90 9 101 23 96 40 C92 53 84 57 80 64 Z" fill="url(#hRed)"/>'+
 '<path d="M71 9 C90 9 101 23 96 40 C92 53 84 57 80 64 L66 65 C74 52 84 44 86 33 C88 21 82 13 71 9 Z" fill="#7d0519" opacity=".35"/>'+
 '<path d="M28 62 C31 36 46 17 66 14 C52 22 40 39 36 63 Z" fill="#ff8a97" opacity=".45"/>'+
 '<circle cx="88" cy="64" r="12.5" fill="url(#hPom)"/>'+
 '<g fill="url(#hFur)"><rect x="8" y="62" width="70" height="24" rx="12"/><circle cx="16" cy="70" r="12"/><circle cx="30" cy="76" r="13"/><circle cx="46" cy="77" r="13"/><circle cx="62" cy="74" r="12"/><circle cx="73" cy="68" r="10.5"/><circle cx="24" cy="64" r="9"/><circle cx="40" cy="63" r="9.5"/><circle cx="56" cy="63" r="9"/></g>'+
 '<g fill="#b9cfdf" opacity=".5"><ellipse cx="30" cy="84" rx="12" ry="4"/><ellipse cx="52" cy="85" rx="13" ry="4"/><ellipse cx="68" cy="80" rx="8" ry="3.4"/></g>'+
 '</g></symbol></defs></svg>';
 var host=document.createElement("div");host.innerHTML=SPRITE;document.body.appendChild(host.firstChild);
 var css='.gtxHatBox{position:absolute;top:0;left:0;will-change:transform;pointer-events:none}'+
 '.gtxHatBox svg{display:block;width:100%;height:100%;overflow:visible;transform-origin:52% 78%;animation:gtxHatSway 4.6s ease-in-out infinite alternate}'+
 '@keyframes gtxHatSway{from{transform:rotate(-13deg)}to{transform:rotate(-6deg)}}'+
 (RM?'.gtxHatBox svg{animation:none;transform:rotate(-11deg)}':'');
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var layer=document.createElement("div");layer.id="gtxHatLayer";
 layer.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:9993;contain:strict";
 document.body.appendChild(layer);
 var SEL=['.brand-logo','.hero-logo','#accountAvatar','#accountBtn img','[class*="owner" i] img','[class*="avatar" i]','[id*="avatar" i]','[id*="tg" i] img','[class*="tg" i] img','a[href*="t.me"] img','a[href*="telegram" i] img'].join(',');
 var map=new Map(),dirty=true,raf=0,last=0,MAX=70;
 function add(img){
  if(map.has(img)||map.size>=MAX)return;
  var b=document.createElement("div");b.className="gtxHatBox";
  b.innerHTML='<svg viewBox="0 0 120 100" aria-hidden="true"><use href="#gtxHatSym"/></svg>';
  b.style.display="none";layer.appendChild(b);map.set(img,b);
 }
 function scan(){
  var n=0;
  document.querySelectorAll(SEL).forEach(function(el){
   if(n>=MAX)return;
   if(el.tagName!=="IMG")return;
   if(el.closest("#gtxHatLayer"))return;
   add(el);n++;
  });
 }
 function layout(){
  var vh=innerHeight,vw=innerWidth;
  map.forEach(function(box,img){
   if(!img.isConnected){box.remove();map.delete(img);return;}
   var r=img.getBoundingClientRect();
   if(r.width<16||r.width>300||r.height<12||r.bottom<-40||r.top>vh+40||r.right<-40||r.left>vw+40){
    if(box.style.display!=="none")box.style.display="none";return;
   }
   var cs=getComputedStyle(img);
   if(cs.visibility==="hidden"||cs.display==="none"||+cs.opacity<.15){if(box.style.display!=="none")box.style.display="none";return;}
   var w=Math.max(20,Math.min(170,r.width*0.92)),h=w*0.8333;
   var x=r.left-w*0.15,y=r.top-h*0.56;
   box.style.width=w+"px";box.style.height=h+"px";
   box.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";
   if(box.style.display!=="block")box.style.display="block";
  });
 }
 function loop(t){
  raf=0;
  if(document.hidden)return;
  if(dirty||t-last>220){dirty=false;last=t;scan();layout();}
  raf=requestAnimationFrame(loop);
 }
 function kick(){dirty=true;if(!raf&&!document.hidden)raf=requestAnimationFrame(loop);}
 addEventListener("scroll",kick,{passive:true,capture:true});
 addEventListener("resize",kick,{passive:true});
 document.addEventListener("load",kick,true);
 document.addEventListener("visibilitychange",function(){document.hidden?(raf&&cancelAnimationFrame(raf),raf=0):kick();});
 new MutationObserver(kick).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["src","class","style","hidden"]});
 kick();
})();
