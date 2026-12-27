(function(){
 if(window.__gtxXmasV2)return;window.__gtxXmasV2=1;
 var LS="gtx_xmas_v2",DEF={vol:.75,muted:false,loop:true,snow:true,density:1,santa:true,viz:true};
 var cfg=Object.assign({},DEF);try{Object.assign(cfg,JSON.parse(localStorage.getItem(LS)||"{}"));}catch(e){}
 function save(){try{localStorage.setItem(LS,JSON.stringify(cfg));}catch(e){}}
 var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var CSS=''+
 '#gtxSnow{position:fixed;inset:0;z-index:9990;pointer-events:none}'+
 '.gtxDock{position:fixed;left:14px;bottom:84px;z-index:9999;display:flex;gap:8px;align-items:center}'+
 '.gtxIce{position:relative;display:flex;align-items:center;gap:8px;height:42px;box-sizing:border-box;padding:0 14px;border:1px solid #bfe9ff;border-radius:14px;background:linear-gradient(160deg,#f4fdff 0%,#a5dbf6 42%,#4aa8dd 100%);color:#06283d;font:800 13px/1 inherit;cursor:pointer;box-shadow:0 6px 18px #0a2a4355,inset 0 1px 0 #ffffffdd;-webkit-tap-highlight-color:transparent;transition:transform .15s,box-shadow .25s}'+
 '.gtxIce:active{transform:scale(.96)}'+
 '.gtxIce:before{content:"";position:absolute;top:-8px;left:5px;right:5px;height:13px;pointer-events:none;background:radial-gradient(circle at 10% 100%,#fff 6px,transparent 7px),radial-gradient(circle at 30% 100%,#fff 8px,transparent 9px),radial-gradient(circle at 52% 100%,#fff 6px,transparent 7px),radial-gradient(circle at 74% 100%,#fff 9px,transparent 10px),radial-gradient(circle at 92% 100%,#fff 6px,transparent 7px);filter:drop-shadow(0 1px 1px #7fc4e8)}'+
 '.gtxIce:after{content:"\\2744";position:absolute;top:-15px;right:-7px;font-size:13px;color:#eaf9ff;text-shadow:0 0 7px #8fd6ff;animation:gtxSpin 7s linear infinite}'+
 '.gtxIce.on{background:linear-gradient(160deg,#f2fdff,#aee9ff 42%,#37b6f0);box-shadow:0 0 0 2px #7fe3ff88,0 8px 24px #0a2a4366}'+
 '.gtxIce .ic{display:flex;align-items:center;justify-content:center;width:20px;height:20px}.gtxIce .ic svg{display:block}'+
 '.gtxGear{padding:0 12px;font-size:15px;height:42px}'+
 '.gtxPanel{position:fixed;left:14px;bottom:140px;z-index:9999;width:min(304px,calc(100vw - 28px));max-height:min(62vh,460px);overflow-y:auto;padding:14px;border-radius:18px;border:1px solid #2b6f9e;background:linear-gradient(165deg,#0b2338 0%,#0d2c46 45%,#071a2b 100%);color:#eaf9ff;box-shadow:0 18px 44px #000a,inset 0 1px 0 #ffffff22;font:600 12px/1.5 inherit;display:none}'+
 '.gtxPanel.open{display:block;animation:gtxUp .28s cubic-bezier(.2,.9,.25,1)}'+
 '@keyframes gtxUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'+
 '.gtxPanel::-webkit-scrollbar{width:9px}'+
 '.gtxPanel::-webkit-scrollbar-track{background:#0a2033;border-radius:9px}'+
 '.gtxPanel::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#7fe3ff,#2f8fc4);border-radius:9px;border:2px solid #0a2033}'+
 '.gtxPanel::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#b6f1ff,#43a9dd)}'+
 '.gtxPanel{scrollbar-width:thin;scrollbar-color:#57c6ef #0a2033}'+
 '.gtxTtl{font-size:13px;font-weight:900;color:#bfe9ff;margin:0 0 2px}'+
 '.gtxSub{font-size:11px;color:#8fb8d4;margin:0 0 10px}'+
 '.gtxViz{width:100%;height:42px;display:block;border-radius:10px;background:#061626;border:1px solid #1d4f75;margin-bottom:10px}'+
 '.gtxRow{display:flex;align-items:center;gap:8px;margin:9px 0}'+
 '.gtxRow label{flex:0 0 74px;font-size:11px;color:#a9cfe8}'+
 '.gtxRow input[type=range]{flex:1;-webkit-appearance:none;appearance:none;height:6px;border-radius:6px;background:linear-gradient(90deg,#7fe3ff,#1f6f9c);outline:none}'+
 '.gtxRow input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#8fd6ff 60%,#2b8cc0);border:1px solid #cdefff;cursor:pointer;box-shadow:0 2px 6px #0007}'+
 '.gtxRow input[type=range]::-moz-range-thumb{width:16px;height:16px;border:1px solid #cdefff;border-radius:50%;background:#8fd6ff;cursor:pointer}'+
 '.gtxTime{font-variant-numeric:tabular-nums;font-size:11px;color:#8fb8d4;min-width:74px;text-align:left}'+
 '.gtxBtns{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:11px}'+
 '.gtxB{padding:9px 8px;border-radius:11px;border:1px solid #2b6f9e;background:#0f3350;color:#dff3ff;font:800 11.5px/1 inherit;cursor:pointer;transition:.18s}'+
 '.gtxB:hover{background:#15466c;border-color:#57c6ef}'+
 '.gtxB.act{background:linear-gradient(160deg,#1f9d6b,#0f6f4a);border-color:#3ddc97;color:#eafff6}'+
 '.gtxB.red{background:linear-gradient(160deg,#e23b4e,#a51d33);border-color:#ff7b8c;color:#fff}'+
 '.gtxB.amber{background:linear-gradient(160deg,#ffb703,#c98600);border-color:#ffd166;color:#3a2600}'+
 '.gtxB.violet{background:linear-gradient(160deg,#8b5cf6,#5b32b8);border-color:#c4b5fd;color:#fff}'+
 '.gtxState{margin-top:10px;padding:7px 9px;border-radius:9px;background:#08202f;border:1px solid #1d4f75;font-size:11px;color:#9fd8f5}'+
 '.gtxSanta{position:fixed;left:2px;bottom:84px;z-index:9997;font-size:38px;pointer-events:none;filter:drop-shadow(0 6px 10px #0009);animation:gtxSanta 9s ease-in-out forwards}'+
 '@keyframes gtxSanta{0%{transform:translate(0,-105vh) rotate(-8deg);opacity:0}12%{opacity:1}45%{transform:translate(14px,-26px) rotate(4deg)}62%{transform:translate(-6px,-6px) rotate(-3deg)}100%{transform:translate(34px,130px) rotate(9deg);opacity:0}}'+
 '@keyframes gtxSpin{to{transform:rotate(360deg)}}';
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

 var cv=document.createElement("canvas");cv.id="gtxSnow";document.body.appendChild(cv);
 var cx=cv.getContext("2d"),W=0,H=0,D=Math.min(window.devicePixelRatio||1,1.5),F=[],raf=0;
 function size(){W=innerWidth;H=innerHeight;cv.width=Math.floor(W*D);cv.height=Math.floor(H*D);cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(D,0,0,D,0,0);}
 function seed(){var n=(RM||!cfg.snow)?0:Math.round((W<600?34:62)*cfg.density);F=[];for(var i=0;i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.35+Math.random()*.95,d:Math.random()*6.28,o:.35+Math.random()*.5});}
 var lastF=0;
 function frame(ts){raf=requestAnimationFrame(frame);if(ts-lastF<32)return;lastF=ts;cx.clearRect(0,0,W,H);cx.fillStyle="#fff";for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.s;f.d+=.012;f.x+=Math.sin(f.d)*.55;if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}if(f.x<-6)f.x=W+5;if(f.x>W+6)f.x=-5;cx.globalAlpha=f.o;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();}cx.globalAlpha=1;}
 function run(){if(raf||document.hidden||!F.length)return;raf=requestAnimationFrame(frame);}
 function halt(){if(raf){cancelAnimationFrame(raf);raf=0;}cx.clearRect(0,0,W,H);}
 size();seed();run();
 addEventListener("resize",function(){size();seed();cfg.snow?run():halt();},{passive:true});
 document.addEventListener("visibilitychange",function(){document.hidden?halt():(cfg.snow&&run());});

var IC_PLAY='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#0b0b0c"/><path d="M9.3 7.2 17.2 12 9.3 16.8Z" fill="#fff"/></svg>';
 var IC_EQ='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#0b0b0c"/><rect x="6.2" y="8.5" width="11.6" height="2.7" rx="1.35" fill="#fff"/><rect x="6.2" y="12.9" width="11.6" height="2.7" rx="1.35" fill="#fff"/></svg>';
 var dock=document.createElement("div");dock.className="gtxDock";
 var main=document.createElement("button");main.type="button";main.className="gtxIce";main.innerHTML='<span class="ic">'+IC_PLAY+'</span><span class="tx">نغمة كرسمس</span>';
 var gear=document.createElement("button");gear.type="button";gear.className="gtxIce gtxGear";gear.textContent="⚙";gear.title="لوحة الكرسمس";
 dock.appendChild(main);dock.appendChild(gear);document.body.appendChild(dock);

 var p=document.createElement("div");p.className="gtxPanel";
 p.innerHTML='<p class="gtxTtl">🎄 أجواء الكرسمس</p><p class="gtxSub" id="gtxTrack">جاري التحميل…</p>'+
 '<canvas class="gtxViz" id="gtxViz"></canvas>'+
 '<div class="gtxRow"><label>التقدّم</label><input type="range" id="gtxSeek" min="0" max="1000" value="0"><span class="gtxTime" id="gtxTime">0:00</span></div>'+
 '<div class="gtxRow"><label>الصوت</label><input type="range" id="gtxVol" min="0" max="100" value="75"></div>'+
 '<div class="gtxRow"><label>كثافة الثلج</label><input type="range" id="gtxDen" min="0" max="200" value="100"></div>'+
 '<div class="gtxBtns">'+
 '<button class="gtxB" id="gtxPlay">▶ تشغيل</button>'+
 '<button class="gtxB red" id="gtxMute">🔇 كتم الكل</button>'+
 '<button class="gtxB act" id="gtxLoop">🔁 تكرار</button>'+
 '<button class="gtxB act" id="gtxSnowB">❄ الثلج</button>'+
 '<button class="gtxB violet" id="gtxSantaB">🎅 بابا نويل</button>'+
 '<button class="gtxB act" id="gtxVizB">📊 المؤثر</button>'+
 '<button class="gtxB amber" id="gtxCall">🛷 استدعاء الآن</button>'+
 '<button class="gtxB" id="gtxReset">↺ إعادة ضبط</button></div>'+
 '<div class="gtxState" id="gtxState">اضغط الزر الثلجي لتشغيل النغمة</div>';
 document.body.appendChild(p);
 var $=function(id){return p.querySelector("#"+id);};
 var track=$("gtxTrack"),seek=$("gtxSeek"),timeEl=$("gtxTime"),vol=$("gtxVol"),den=$("gtxDen"),state=$("gtxState");
 var vizC=$("gtxViz"),vx=vizC.getContext("2d");

 var audio=new Audio();audio.loop=cfg.loop;audio.preload="none";audio.crossOrigin="anonymous";
 var SRC=[["assets/xmas/christmas.mp3","It's Beginning to Look a Lot Like Christmas"],["assets/xmas/bells.mp3","Christmas Bells — لحن كرسمس"],["assets/xmas/bells.wav","Christmas Bells — لحن كرسمس"]],si=0;
 var AC=null,MG=null,AN=null,DATA=null,srcNode=null,synth=false,sT=0,playing=false,vizRaf=0;
 function graph(){
  if(AC)return;
  try{AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();AN=AC.createAnalyser();AN.fftSize=64;DATA=new Uint8Array(AN.frequencyBinCount);
   srcNode=AC.createMediaElementSource(audio);srcNode.connect(MG);MG.connect(AN);AN.connect(AC.destination);applyVol();}catch(e){AC=null;}
 }
 function applyVol(){var v=cfg.muted?0:cfg.vol;audio.muted=cfg.muted;audio.volume=Math.max(0,Math.min(1,v));if(MG)MG.gain.value=v;}
 function loadSrc(){audio.src=SRC[si][0];track.textContent=SRC[si][1];audio.load();}
 audio.addEventListener("error",function(){if(si<SRC.length-1){si++;loadSrc();}else{synth=true;track.textContent="Jingle Bells — نغمة مولّدة";state.textContent="الملف غير متوفر — اشتغلت النغمة المولّدة";}});
 audio.addEventListener("loadedmetadata",function(){seek.max=1000;});
 audio.addEventListener("timeupdate",function(){if(!audio.duration)return;seek.value=Math.round(audio.currentTime/audio.duration*1000);timeEl.textContent=fmt(audio.currentTime)+" / "+fmt(audio.duration);});
 audio.addEventListener("play",function(){playing=true;paint();});
 audio.addEventListener("pause",function(){playing=false;paint();});
 function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2);}
 var E=329.63,G=392,C=261.63,Dn=293.66,Fq=349.23;
 var MEL=[[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1],[Dn,1],[E,4],[Fq,1],[Fq,1],[Fq,1],[Fq,1],[Fq,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[Fq,1],[Dn,1],[C,4]];
 function note(t,f,d){var o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d*.95);
  o.connect(g);g.connect(MG);o.start(t);o.stop(t+d);}
 function sLoop(){if(!playing||!synth||!AC)return;var b=60/142,t=AC.currentTime+.08;
  for(var i=0;i<MEL.length;i++){note(t,MEL[i][0],MEL[i][1]*b*.92);t+=MEL[i][1]*b;}
  sT=setTimeout(sLoop,Math.max(300,(t-AC.currentTime)*1000-60));}
 function play(){
  graph();if(AC&&AC.state==="suspended")AC.resume();
  if(synth){playing=true;paint();sLoop();return;}
  audio.preload="auto";var pr=audio.play();
  if(pr&&pr.catch)pr.catch(function(){state.textContent="المتصفح يمنع التشغيل التلقائي — المس الشاشة مرة وحدة";arm();});
 }
 function pause(){playing=false;clearTimeout(sT);if(!synth)audio.pause();paint();}
 function arm(){var f=function(){removeEventListener("pointerdown",f);removeEventListener("keydown",f);if(!playing)play();};
  addEventListener("pointerdown",f,{once:true});addEventListener("keydown",f,{once:true});}
 function paint(){
  main.className="gtxIce"+(playing&&!cfg.muted?" on":"");
  main.querySelector(".ic").innerHTML=(playing&&!cfg.muted)?IC_EQ:IC_PLAY;
  main.querySelector(".tx").textContent=playing?(cfg.muted?"مكتومة":"نغمة شغالة"):"نغمة كرسمس";
  $("gtxPlay").innerHTML=(playing?"⏸ إيقاف":"▶ تشغيل");
  $("gtxMute").textContent=cfg.muted?"🔊 إلغاء الكتم":"🔇 كتم الكل";
  $("gtxLoop").className="gtxB"+(cfg.loop?" act":"");
  $("gtxSnowB").className="gtxB"+(cfg.snow?" act":"");
  $("gtxVizB").className="gtxB"+(cfg.viz?" act":"");
  $("gtxSantaB").className="gtxB"+(cfg.santa?" violet":"");
  if(playing)state.textContent=synth?"نغمة مولّدة تشتغل":"الملف الصوتي يشتغل — "+fmt(audio.duration);
  viz();
 }
 function viz(){
  if(vizRaf){cancelAnimationFrame(vizRaf);vizRaf=0;}
  var open=p.classList.contains("open");
  if(!cfg.viz||!playing||!open){vx.clearRect(0,0,vizC.width,vizC.height);return;}
  var w=vizC.clientWidth||260,h=vizC.clientHeight||42;
  vizC.width=Math.floor(w*D);vizC.height=Math.floor(h*D);vx.setTransform(D,0,0,D,0,0);
  var cols=["#7fe3ff","#3ddc97","#ffb703","#e23b4e","#8b5cf6","#bfe9ff"],lt=0;
  function step(ts){
   if(!cfg.viz||!playing||!p.classList.contains("open")){vizRaf=0;vx.clearRect(0,0,w,h);return;}
   vizRaf=requestAnimationFrame(step);
   if(ts-lt<42)return;lt=ts;
   vx.clearRect(0,0,w,h);
   var n=18,bw=w/n;
   if(AN&&DATA)AN.getByteFrequencyData(DATA);
   for(var i=0;i<n;i++){
    var v=DATA?DATA[Math.min(DATA.length-1,i+1)]/255:(.35+.35*Math.abs(Math.sin(ts/320+i)));
    var bh=Math.max(2,v*h*.92);
    vx.fillStyle=cols[i%cols.length];vx.globalAlpha=.9;
    vx.fillRect(i*bw+1.5,h-bh,bw-3,bh);
   }
   vx.globalAlpha=1;
  }
  vizRaf=requestAnimationFrame(step);
 }
 main.addEventListener("click",function(){playing?pause():play();if(window.gtxHatsRefresh)window.gtxHatsRefresh();});
 gear.addEventListener("click",function(){p.classList.toggle("open");viz();if(window.gtxHatsRefresh)window.gtxHatsRefresh();});
 $("gtxPlay").addEventListener("click",function(){playing?pause():play();});
 $("gtxMute").addEventListener("click",function(){cfg.muted=!cfg.muted;applyVol();save();paint();});
 $("gtxLoop").addEventListener("click",function(){cfg.loop=!cfg.loop;audio.loop=cfg.loop;save();paint();});
 $("gtxSnowB").addEventListener("click",function(){cfg.snow=!cfg.snow;seed();cfg.snow?run():halt();save();paint();});
 $("gtxVizB").addEventListener("click",function(){cfg.viz=!cfg.viz;save();paint();});
 $("gtxSantaB").addEventListener("click",function(){cfg.santa=!cfg.santa;save();paint();});
 $("gtxCall").addEventListener("click",santa);
 $("gtxReset").addEventListener("click",function(){cfg=Object.assign({},DEF);vol.value=75;den.value=100;audio.loop=cfg.loop;applyVol();seed();cfg.snow?run():halt();save();paint();});
 vol.addEventListener("input",function(){cfg.vol=+vol.value/100;cfg.muted=false;applyVol();save();paint();});
 den.addEventListener("input",function(){cfg.density=+den.value/100;seed();cfg.snow?run():halt();save();});
 seek.addEventListener("input",function(){if(!synth&&audio.duration)audio.currentTime=audio.duration*(+seek.value/1000);});
 function santa(){if(RM)return;var s=document.createElement("div");s.className="gtx-santa gtxSanta";s.textContent="🎅🛷";document.body.appendChild(s);setTimeout(function(){s.remove();},9600);}
 vol.value=Math.round(cfg.vol*100);den.value=Math.round(cfg.density*100);
 loadSrc();applyVol();paint();
 var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){arm();});
 if(!RM){setTimeout(function(){if(cfg.santa)santa();},20000);setInterval(function(){if(cfg.santa&&!document.hidden)santa();},300000);}
})();
