(function(){
 var W=window;
 W.requestIdleCallback=function(cb,opt){
  var t=(opt&&typeof opt.timeout==="number")?Math.min(opt.timeout,40):24;
  return W.setTimeout(function(){
   var s=Date.now();
   try{cb({didTimeout:false,timeRemaining:function(){return Math.max(0,50-(Date.now()-s));}});}catch(e){}
  },t);
 };
 W.cancelIdleCallback=function(id){W.clearTimeout(id);};
})();
