import Link from "next/link";
import {getPosts,meta,CATEGORIES} from "@/lib/posts";
import {Ad,PostCard} from "@/components/ui";
export const metadata={...meta("Meridexel","Tanzania guides, opportunities and free calculators.","/"),title:{absolute:"Meridexel: Smart Guides, Daily Opportunities & Free Tools"}};
const PER=4;
export default async function Home({searchParams}:{searchParams:Promise<{cat?:string;q?:string;page?:string}>}){
  const {cat,q,page}=await searchParams;
  const all=await getPosts();
  const list=all.filter(p=>(!cat||p.category===cat)&&(!q||(p.title+p.body).toLowerCase().includes(q.toLowerCase())));
  const pages=Math.max(1,Math.ceil(list.length/PER)), n=Math.min(pages,Math.max(1,Math.floor(Number(page))||1));
  const [lead,...side]=[...all.filter(p=>p.featured),...all.filter(p=>!p.featured)];
  const url=(o:Record<string,string|number|undefined>)=>"/?"+new URLSearchParams(Object.entries({cat,q,...o}).filter(e=>e[1]).map(([k,v])=>[k,String(v)]));
  return <>
    <h1 className="sr-only">Smart Guides, Daily Opportunities & Free Tools</h1>
    {!cat&&!q&&n===1&&lead&&<section className="grid gap-4 lg:grid-cols-3"><div className="lg:col-span-2"><PostCard p={lead} big/></div><div className="grid gap-4">{side.slice(0,3).map(p=><PostCard key={p.slug} p={p}/>)}</div></section>}
    <section className="my-8 grid gap-3 sm:grid-cols-3">{[["mobile","Mobile money fees"],["paye","PAYE & net pay"],["convert","Currency & margin"]].map(([id,t])=><Link key={id} href={`/tools#${id}`} className="card border-l-4 !border-l-emerald2 font-bold">{t}</Link>)}</section>
    <h2 className="text-2xl font-bold">{q?`Results for “${q}”`:cat||"Latest articles"}</h2>
    <div className="my-4 flex flex-wrap gap-2 text-sm">{["",...CATEGORIES].map(c=><Link key={c} href={c?`/?cat=${encodeURIComponent(c)}`:"/"} className={`card !py-1 ${(cat||"")===c?"!bg-electric text-white":""}`}>{c||"All"}</Link>)}</div>
    <div className="grid gap-4 md:grid-cols-2">{list.slice((n-1)*PER,n*PER).map(p=><PostCard key={p.slug} p={p}/>)}</div>
    {!list.length&&<p>No articles found. Try another word or category.</p>}
    <nav className="my-6 flex justify-center gap-3" aria-label="Pagination">{Array.from({length:pages},(_,i)=><Link key={i} href={url({page:i+1})} className={`card !px-4 !py-2 ${n===i+1?"!border-electric font-bold":""}`}>{i+1}</Link>)}</nav>
    <Ad label="Home banner" size="h-[100px] md:h-[90px]"/>
  </>;
}
