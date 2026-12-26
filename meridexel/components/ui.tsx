import Link from "next/link";
import type {Post} from "@/lib/posts";
// Paste your AdSense / Adsterra <script> or <ins> inside this div. Fixed heights prevent layout shift.
export function Ad({label,size}:{label:string;size:string}){
  return <div data-ad={label} className={`my-6 flex items-center justify-center overflow-hidden rounded border border-dashed border-slate-300 text-xs text-slate-500 dark:border-slate-600 ${size}`}>Advertisement: {label}</div>;
}
export function PostCard({p,big}:{p:Post;big?:boolean}){
  return <Link href={`/article/${p.slug}`} className={`card block hover:border-electric ${big?"flex h-full flex-col justify-end !border-0 !bg-navy p-6 text-white min-h-72 dark:!bg-slate-800":""}`}>
    <span className="text-sm font-semibold text-emerald2">{p.category}</span>
    <h3 className={`font-bold leading-tight ${big?"text-3xl":"text-lg"}`}>{p.title}</h3>
    <p className="mt-2 text-sm opacity-80">{p.excerpt}</p>
  </Link>;
}
