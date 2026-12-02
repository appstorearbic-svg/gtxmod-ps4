const H={"content-type":"application/json","access-control-allow-origin":"*","cache-control":"no-store"};
export async function onRequestGet({env}){
 try{
  if(!env.DB)return Response.json({success:false,message:"no db"},{status:503,headers:H});
  try{await env.DB.prepare("ALTER TABLE user_mods ADD COLUMN images TEXT").run();}catch(e){}
  const rs=await env.DB.prepare("SELECT id,((length(images)-length(replace(images,'data:','')))/5) AS n FROM user_mods").all();
  const counts={};for(const r of rs.results||[]){const n=Math.min(6,Number(r.n)||0);if(n>0)counts[r.id]=n;}
  return Response.json({success:true,counts},{headers:H});
 }catch(e){return Response.json({success:false,message:String(e&&e.message||e)},{status:500,headers:H});}
}
