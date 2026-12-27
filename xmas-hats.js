(function(){
 if(window.__gtxHatsV2)return;window.__gtxHatsV2=1;
 var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var MOBILE=window.matchMedia&&matchMedia("(max-width: 600px)").matches;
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
 var css='.gtxHatBox{position:absolute;top:0;left:0;pointer-events:none;will-change:transform}'+
 '.gtxHatBox svg{display:block;width:100%;height:100%;overflow:visible;transform:rotate(-11deg);transform-origin:52% 78%}'+
 (RM||MOBILE?'':'@keyframes gtxHatSway{from{transform:rotate(-13deg)}to{transform:rotate(-6deg)}}.gtxHatBox svg{animation:gtxHatSway 5.2s ease-in-out infinite alternate}');
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var layer=document.createElement("div");layer.id="gtxHatLayer";
 layer.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:9993";
 document.body.appendChild(layer);
 var SEL=['.brand-logo','.hero-logo','#accountAvatar','#accountBtn img','[class*="owner" i] img','[class*="avatar" i]','[id*="avatar" i]','[id*="tg" i] img','[class*="tg" i] img','a[href*="t.me"] img','a[href*="telegram" i] img'].join(',');
 var map=new Map(),MAX=70,needScan=true,needLayout=true,raf=0,pauseUntil=0,lastLay=0,deb=0;
 function schedule(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick);}
 function scan(){
  var n=map.size;
  var list=document.querySelectorAll(SEL);
  for(var i=0;i<list.length&&n<MAX;i++){
   var el=list[i];
   if(el.tagName!=="IMG"||map.has(el)||layer.contains(el))continue;
   var b=document.createElement("div");b.className="gtxHatBox";b.__st={};
   b.innerHTML='<svg viewBox="0 0 120 100" aria-hidden="true"><use href="#gtxHatSym"/></svg>';
   b.style.display="none";layer.appendChild(b);map.set(el,b);n++;
  }
 }
 function layout(){
  var vh=innerHeight,vw=innerWidth,reads=[];
  map.forEach(function(box,img){
   if(!img.isConnected){box.remove();map.delete(img);return;}
   var r=img.getBoundingClientRect(),vis=true;
   if(r.width<16||r.width>300||r.height<12||r.bottom<-40||r.top>vh+40||r.right<-40||r.left>vw+40)vis=false;
   if(vis){var cs=getComputedStyle(img);if(cs.visibility==="hidden"||cs.display==="none"||parseFloat(cs.opacity)<.15)vis=false;}
   reads.push([box,r,vis]);
  });
  for(var i=0;i<reads.length;i++){
   var box=reads[i][0],r=reads[i][1],vis=reads[i][2],s=box.__st;
   if(!vis){if(s.d!==0){box.style.display="none";s.d=0;}continue;}
   var w=Math.round(Math.max(20,Math.min(170,r.width*.92))*10)/10,h=Math.round(w*.8333*10)/10;
   var x=Math.round((r.left-w*.15)*10)/10,y=Math.round((r.top-h*.56)*10)/10;
   if(s.w!==w){box.style.width=w+"px";s.w=w;}
   if(s.h!==h){box.style.height=h+"px";s.h=h;}
   if(s.x!==x||s.y!==y){box.style.transform="translate3d("+x+"px,"+y+"px,0)";s.x=x;s.y=y;}
   if(s.d!==1){box.style.display="block";s.d=1;}
  }
 }
 function tick(ts){
  raf=0;
  if(document.hidden)return;
  if(ts<pauseUntil){setTimeout(schedule,Math.max(20,pauseUntil-ts));return;}
  if(needScan){needScan=false;scan();needLayout=true;}
  if(needLayout&&ts-lastLay>50){needLayout=false;lastLay=ts;layout();}
  if(needLayout||needScan)schedule();
 }
 new MutationObserver(function(recs){
  for(var i=0;i<recs.length;i++){var t=recs[i].target;if(t===layer||layer.contains(t))continue;
   needScan=true;needLayout=true;clearTimeout(deb);deb=setTimeout(schedule,90);return;}
 }).observe(document.body,{childList:true,subtree:true});
 addEventListener("scroll",function(){needLayout=true;schedule();},{passive:true,capture:true});
 addEventListener("resize",function(){needScan=true;needLayout=true;schedule();},{passive:true});
 document.addEventListener("load",function(e){if(e.target&&e.target.tagName==="IMG"){needScan=true;needLayout=true;schedule();}},true);
 document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest(".category,.gtx-like,.gtx-fav,.download,.mod-card,#categoryNav")){
   pauseUntil=performance.now()+420;needLayout=true;setTimeout(schedule,440);
  }
 },true);
 document.addEventListener("visibilitychange",function(){if(!document.hidden){needScan=true;needLayout=true;schedule();}});
 setInterval(function(){if(document.hidden)return;needScan=true;needLayout=true;schedule();},1200);
 window.gtxHatsRefresh=function(){needScan=true;needLayout=true;schedule();};
 schedule();
})();
