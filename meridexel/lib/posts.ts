import fs from "fs/promises";
import path from "path";
export type Post={slug:string;title:string;excerpt:string;category:string;date:string;author:string;featured?:boolean;body:string};
export {CATEGORIES} from "./categories";
export const SITE=process.env.NEXT_PUBLIC_SITE_URL||"https://meridexel.com";
export const FILE=path.join(process.cwd(),"content","articles.json");
// Swap these two lines for a Supabase/Firebase query when ready.
export async function getPosts():Promise<Post[]>{
  return (JSON.parse(await fs.readFile(FILE,"utf8")) as Post[]).sort((a,b)=>b.date.localeCompare(a.date));
}
export const readTime=(s:string)=>Math.max(1,Math.ceil(s.split(/\s+/).length/200));
export const meta=(title:string,description:string,url:string)=>({title,description,alternates:{canonical:url},openGraph:{title,description,url,siteName:"Meridexel",images:["/opengraph-image"]}});
