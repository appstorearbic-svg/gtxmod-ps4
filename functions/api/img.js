export async function onRequestGet({request,env}){
 const u=new URL(request.url),id=u.searchParams.get("id")||"",v=u.searchParams.get("v")==="c"?"image":"thumb";
 if(!env.DB||!id)return new Response("bad",{status:400});
 let r=null;try{r=await env.DB.prepare("SELECT thumb,image FROM user_mods WHERE id=?").bind(id).first();}catch(e){}
 const s=r?String(r[v]||r.image||r.thumb||""):"";
 if(!s)return new Response("",{status:404});
 if(/^https?:\/\//i.test(s)||s.startsWith("/"))return Response.redirect(s,302);
 const m=/^data:([^;]+);base64,([\s\S]*)$/.exec(s);
 if(!m)return new Response(s,{headers:{"content-type":"text/plain; charset=utf-8"}});
 const b=atob(m[2]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
 return new Response(a,{headers:{"content-type":m[1],"cache-control":"public, max-age=31536000, immutable","access-control-allow-origin":"*"}});
}
