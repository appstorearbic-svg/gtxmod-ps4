const enc=new TextEncoder(),dec=new TextDecoder();
const H={"content-type":"application/json","access-control-allow-origin":"*","cache-control":"no-store"};
const J=(d,s=200)=>Response.json(d,{status:s,headers:H});
function b64d(v){const n=v.replace(/-/g,"+").replace(/_/g,"/");return Uint8Array.from(atob(n+"=".repeat((4-n.length%4)%4)),c=>c.charCodeAt(0));}
async function verify(p,s,sec){const k=await crypto.subtle.importKey("raw",enc.encode(sec),{name:"HMAC",hash:"SHA-256"},false,["verify"]);return crypto.subtle.verify("HMAC",k,b64d(s),enc.encode(p));}
async function getSession(request,env){
 if(!env.SESSION_SECRET||env.SESSION_SECRET.length<32||!env.DB)return null;
 const m=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gtx_google_session=([^;]+)/);
 if(!m)return null;const p=m[1].split(".");
 if(p.length!==2||!p[0]||!p[1]||!await verify(p[0],p[1],env.SESSION_SECRET))return null;
 try{const s=JSON.parse(dec.decode(b64d(p[0])));
 if(!s||!s.user||!s.user.sub||!Number.isFinite(s.exp)||s.exp<=Math.floor(Date.now()/1000))return null;return s.user;}catch(e){return null;}
}
export async function onRequestPost({request,env}){
 try{
  if(!env.DB)return J({success:false,message:"no db"},503);
  const u=await getSession(request,env);
  if(!u)return J({success:false,message:"login"},401);
  const b=await request.json().catch(()=>null);
  let a=b&&b.images;if(typeof a==="string"){try{a=JSON.parse(a);}catch(e){a=[];}}
  if(!Array.isArray(a)||!a.length)return J({success:false,message:"no images"},400);
  const imgs=JSON.stringify(a.slice(0,6).map(x=>String(x||"")).filter(Boolean));
  try{await env.DB.prepare("ALTER TABLE user_mods ADD COLUMN images TEXT").run();}catch(e){}
  const r=await env.DB.prepare("SELECT id FROM user_mods WHERE owner_sub=? ORDER BY created_at DESC,rowid DESC LIMIT 1").bind(u.sub).first();
  if(!r||!r.id)return J({success:false,message:"no post"},404);
  await env.DB.prepare("UPDATE user_mods SET images=? WHERE id=?").bind(imgs,r.id).run();
  return J({success:true,id:r.id,n:a.length});
 }catch(e){return J({success:false,message:String(e&&e.message||e)},500);}
}
