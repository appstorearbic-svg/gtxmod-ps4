(function(){
 if(window.__gtxXmas)return;window.__gtxXmas=1;
 var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var css=''+
 '#gtxSnow{position:fixed;inset:0;z-index:9990;pointer-events:none}'+
 '.gtx-xbtn{position:fixed;left:14px;bottom:84px;z-index:9999;display:flex;align-items:center;gap:7px;padding:10px 14px;border:1px solid #bfe9ff;border-radius:14px;background:linear-gradient(180deg,#eaf9ff 0%,#a5dbf6 45%,#5fb6e6 100%);color:#06283d;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;box-shadow:0 6px 18px #0a2a4355,inset 0 1px 0 #ffffffcc;-webkit-tap-highlight-color:transparent}'+
 '.gtx-xbtn:before{content:"";position:absolute;top:-8px;left:5px;right:5px;height:13px;pointer-events:none;background:radial-gradient(circle at 10% 100%,#fff 6px,transparent 7px),radial-gradient(circle at 30% 100%,#fff 8px,transparent 9px),radial-gradient(circle at 52% 100%,#fff 6px,transparent 7px),radial-gradient(circle at 74% 100%,#fff 9px,transparent 10px),radial-gradient(circle at 92% 100%,#fff 6px,transparent 7px);filter:drop-shadow(0 1px 1px #7fc4e8)}'+
 '.gtx-xbtn:after{content:"\\2744";position:absolute;top:-15px;right:-7px;font-size:13px;color:#eaf9ff;text-shadow:0 0 7px #8fd6ff;animation:gtxSpin 7s linear infinite}'+
 '.gtx-xbtn.on{background:linear-gradient(180deg,#f2fdff,#aee9ff 45%,#4fc3f7);box-shadow:0 0 0 2px #7fe3ff88,0 8px 22px #0a2a4366;animation:gtxGlow 2.4s ease-in-out infinite}'+
 '.gtx-xbtn .i{font-size:16px;line-height:1}'+
 '@keyframes gtxSpin{to{transform:rotate(360deg)}}'+
 '@keyframes gtxGlow{0%,100%{box-shadow:0 0 0 2px #7fe3ff88,0 8px 22px #0a2a4366}50%{box-shadow:0 0 0 4px #b6f1ffaa,0 10px 26px #0a2a4377}}'+
 '.gtx-santa{position:fixed;left:2px;bottom:84px;z-index:9997;font-size:38px;pointer-events:none;filter:drop-shadow(0 6px 10px #0009);animation:gtxSanta 9s ease-in-out forwards}'+
 '@keyframes gtxSanta{0%{transform:translate(0,-105vh) rotate(-8deg);opacity:0}12%{opacity:1}45%{transform:translate(14px,-26px) rotate(4deg)}62%{transform:translate(-6px,-6px) rotate(-3deg)}100%{transform:translate(34px,130px) rotate(9deg);opacity:0}}';
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

 var cv=document.createElement("canvas");cv.id="gtxSnow";document.body.appendChild(cv);
 var cx=cv.getContext("2d"),W=0,H=0,D=Math.min(window.devicePixelRatio||1,1.5),F=[],raf=0;
 function size(){W=innerWidth;H=innerHeight;cv.width=Math.floor(W*D);cv.height=Math.floor(H*D);cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(D,0,0,D,0,0);}
 function seed(){var n=RM?0:(W<600?34:62);F=[];for(var i=0;i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.35+Math.random()*.95,d:Math.random()*6.28,o:.35+Math.random()*.5});}
 function frame(){cx.clearRect(0,0,W,H);cx.fillStyle="#ffffff";for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.s;f.d+=.012;f.x+=Math.sin(f.d)*.55;if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}if(f.x<-6)f.x=W+5;if(f.x>W+6)f.x=-5;cx.globalAlpha=f.o;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();}cx.globalAlpha=1;raf=requestAnimationFrame(frame);}
 function run(){if(raf||RM||document.hidden||!F.length)return;raf=requestAnimationFrame(frame);}
 function halt(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 size();seed();run();
 addEventListener("resize",function(){size();seed();},{passive:true});
 document.addEventListener("visibilitychange",function(){document.hidden?halt():run();});

 var E=329.63,G=392,C=261.63,Dn=293.66,Fq=349.23;
 var MEL=[[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1],[Dn,1],[E,4],
 [Fq,1],[Fq,1],[Fq,1],[Fq,1],[Fq,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[Dn,1],[Dn,1],[E,1],[Dn,2],[G,2],
 [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1],[Dn,1],[E,4],
 [Fq,1],[Fq,1],[Fq,1],[Fq,1],[Fq,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[Fq,1],[Dn,1],[C,4]];
 var AC=null,MG=null,LT=0,on=false;
 function note(t,f,d){var o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d*.95);
  o.connect(g);g.connect(MG);o.start(t);o.stop(t+d);
  var b=AC.createOscillator(),bg=AC.createGain();b.type="sine";b.frequency.value=f*2;
  bg.gain.setValueAtTime(.0001,t);bg.gain.linearRampToValueAtTime(.07,t+.02);bg.gain.exponentialRampToValueAtTime(.0008,t+d*.6);
  b.connect(bg);bg.connect(MG);b.start(t);b.stop(t+d);}
 function loop(){if(!on||!AC)return;var beat=60/142,t=AC.currentTime+.08;
  for(var i=0;i<MEL.length;i++){var n=MEL[i];note(t,n[0],n[1]*beat*.92);t+=n[1]*beat;}
  LT=setTimeout(loop,Math.max(200,(t-AC.currentTime)*1000-60));}
 function paint(){btn.className="gtx-xbtn"+(on?" on":"");btn.setAttribute("aria-pressed",on?"true":"false");
  btn.querySelector(".i").textContent=on?"🔔":"🔇";btn.querySelector(".t").textContent=on?"نغمة شغالة":"نغمة كرسمس";}
 function start(){if(on)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.45;MG.connect(AC.destination);on=true;paint();loop();localStorage.setItem("gtx_xmas","1");}catch(e){}}
 function stop(){on=false;clearTimeout(LT);if(AC){try{AC.close();}catch(e){}AC=null;MG=null;}paint();localStorage.setItem("gtx_xmas","0");}
 var btn=document.createElement("button");btn.type="button";btn.className="gtx-xbtn";btn.title="نغمة كرسمس";
 btn.innerHTML='<span class="i">🔇</span><span class="t">نغمة كرسمس</span>';
 document.body.appendChild(btn);paint();
 btn.addEventListener("click",function(){on?stop():start();});
 if(localStorage.getItem("gtx_xmas")==="1"){
  var once=function(){removeEventListener("pointerdown",once);removeEventListener("keydown",once);start();};
  addEventListener("pointerdown",once,{once:true});addEventListener("keydown",once,{once:true});}

 function santa(){if(RM||document.hidden)return;var s=document.createElement("div");s.className="gtx-santa";s.textContent="🎅🛷";
  document.body.appendChild(s);setTimeout(function(){s.remove();},9600);}
 if(!RM){setTimeout(santa,20000);setInterval(santa,300000);}
})();
