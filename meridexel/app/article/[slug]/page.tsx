import {notFound} from "next/navigation";
import {getPosts,meta,readTime,SITE} from "@/lib/posts";
import {Ad,PostCard} from "@/components/ui";
import Share from "@/components/Share";
export const revalidate=60;
type P={params:Promise<{slug:string}>};
const find=async(slug:string)=>(await getPosts()).find(p=>p.slug===slug);
export async function generateStaticParams(){return (await getPosts()).map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:P){const p=await find((await params).slug);return p?meta(p.title,p.excerpt,`/article/${p.slug}`):{}}
const id=(s:string)=>s.toLowerCase().replace(/<[^>]+>/g,"").replace(/[^a-z0-9]+/g,"-");
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
// Markdown subset (## headings, - lists, paragraphs). A body starting with "<" is treated as trusted HTML.
function blocks(body:string){
  if(body.trim().startsWith("<"))return body.split(/(?<=<\/(?:p|h2|ul|ol)>)/).filter(x=>x.trim()).map(x=>x.replace(/<h2[^>]*>(.*?)<\/h2>/g,(_,t)=>`<h2 id="${id(t)}">${t}</h2>`));
  return body.replace(/\r/g,"").replace(/^(## .*)$/gm,"\n$1\n").split(/\n{2,}/).filter(x=>x.trim()).map(x=>x.startsWith("## ")?`<h2 id="${id(x.slice(3))}">${esc(x.slice(3))}</h2>`:x.startsWith("- ")?`<ul>${x.split("\n").map(l=>`<li>${esc(l.slice(2))}</li>`).join("")}</ul>`:`<p>${esc(x)}</p>`);
}
export default async function Article({params}:P){
  const {slug}=await params; const post=await find(slug); if(!post)notFound();
  const parts=blocks(post.body); const toc=parts.join("").matchAll(/<h2 id="([^"]*)">(.*?)<\/h2>/g);
  const all=(await getPosts()).filter(p=>p.slug!==slug);
  const related=[...all.filter(p=>p.category===post.category),...all.filter(p=>p.category!==post.category)].slice(0,3);
  let n=0;
  const ld={"@context":"https://schema.org","@type":"Article",headline:post.title,description:post.excerpt,datePublished:post.date,author:{"@type":"Organization",name:post.author},mainEntityOfPage:`${SITE}/article/${slug}`};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
    <Ad label="Top leaderboard" size="mx-auto h-[100px] w-[320px] max-w-full md:h-[90px] md:w-[728px]"/>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <article>
        <h1 className="text-4xl font-black leading-tight">{post.title}</h1>
        <p className="mt-3 text-sm opacity-75">By {post.author}, <time dateTime={post.date}>{post.date}</time>, {readTime(post.body)} min read</p>
        <Share url={`${SITE}/article/${slug}`} title={post.title}/>
        <nav className="card" aria-label="Table of contents"><b>Contents</b>{[...toc].map(m=><a key={m[1]} href={`#${m[1]}`} className="block text-electric" dangerouslySetInnerHTML={{__html:m[2]}}/>)}</nav>
        <div className="prose2 max-w-[70ch]">{parts.map((h,i)=>{const isP=h.trim().startsWith("<p");if(isP)n++;return <div key={i}><div dangerouslySetInnerHTML={{__html:h}}/>{isP&&(n===2||n===5)&&<Ad label="In-article native" size="h-[250px]"/>}</div>})}</div>
      </article>
      <aside><div className="sticky top-32"><Ad label="Sidebar 300x250" size="mx-auto h-[250px] w-[300px] max-w-full"/></div></aside>
    </div>
    <Ad label="Multiplex" size="h-[320px]"/>
    <h2 className="mb-4 text-2xl font-bold">Related articles</h2>
    <div className="grid gap-4 md:grid-cols-3">{related.map(p=><PostCard key={p.slug} p={p}/>)}</div>
  </>;
}
