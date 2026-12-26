import fs from "fs/promises";
import {revalidatePath} from "next/cache";
import {FILE,getPosts,CATEGORIES} from "@/lib/posts";
export async function POST(req:Request){
  const d=await req.json().catch(()=>null);
  const say=(message:string,status=200)=>Response.json({message},{status});
  if(!process.env.ADMIN_PASSWORD||d?.password!==process.env.ADMIN_PASSWORD)return say("Wrong password, or ADMIN_PASSWORD is not set.",401);
  if(!/^[a-z0-9-]+$/.test(d.slug||"")||!d.title||!d.excerpt||!d.body||!CATEGORIES.includes(d.category))return say("Fill every field. Slug: lowercase letters, numbers, hyphens.",400);
  const posts=await getPosts(),old=posts.find(p=>p.slug===d.slug);
  const post={slug:d.slug,title:d.title,excerpt:d.excerpt,category:d.category,body:d.body,featured:!!d.featured,author:"Meridexel Team",date:old?.date??new Date().toISOString().slice(0,10)};
  try{await fs.writeFile(FILE,JSON.stringify([post,...posts.filter(p=>p.slug!==d.slug)],null,1))}
  catch{return say("This host is read-only. Publish locally and push, or connect a database.",500)}
  revalidatePath("/","layout");
  return say("Published.");
}
