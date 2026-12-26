import {getPosts,SITE} from "@/lib/posts";
export default async function sitemap(){return [...["","/tools","/about","/contact","/privacy-policy","/terms"].map(p=>({url:SITE+p})),...(await getPosts()).map(p=>({url:`${SITE}/article/${p.slug}`,lastModified:p.date}))]}
