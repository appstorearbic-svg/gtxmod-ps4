export async function onRequestGet({request,env}){
 const u=new URL(request.url),id=u.searchParams.get("id")||"",us=u.searchParams.get("u")||"",v=u.searchParams.get("v")||"t";
 if(!env.DB||(!id&&!us))return new Response("bad",{status:400});
 let s="";
 if(us){try{const r=await env.DB.prepare("SELECT avatar_url FROM users WHERE google_sub=?").bind(us).first();s=r?String(r.avatar_url||""):"";}catch(e){}}
 else{
  let r=null;
  try{r=await env.DB.prepare("SELECT thumb,image,images FROM user_mods WHERE id=?").bind(id).first();}
  catch(e){try{r=await env.DB.prepare("SELECT thumb,image FROM user_mods WHERE id=?").bind(id).first();}catch(e2){}}
  if(r){
   if(/^\d+$/.test(v)){try{const a=JSON.parse(String(r.images||"[]"));s=String(a[Number(v)]||"");}catch(e){}}
   if(!s)s=String((v==="c"?(r.image||r.thumb):(r.thumb||r.image))||"");
  }
 }
 if(!s)return new Response("",{status:404});
 if(/^https?:\/\//i.test(s)||s.startsWith("/"))return Response.redirect(s,302);
 const m=/^data:([^;]+);base64,([\s\S]*)$/.exec(s);
 if(!m)return new Response(s,{headers:{"content-type":"text/plain; charset=utf-8"}});
 const b=atob(m[2]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
 return new Response(a,{headers:{"content-type":m[1],"cache-control":"public, max-age=86400","access-control-allow-origin":"*"}});
}
