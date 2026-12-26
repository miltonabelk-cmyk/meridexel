"use client";
import {useState} from "react";
export default function Share({url,title}:{url:string;title:string}){
  const [done,set]=useState(""); const u=encodeURIComponent(url),t=encodeURIComponent(title);
  return <div className="my-6 flex flex-wrap gap-2 text-sm font-semibold">
    {[["WhatsApp",`https://wa.me/?text=${t}%20${u}`],["Facebook",`https://www.facebook.com/sharer/sharer.php?u=${u}`],["X",`https://twitter.com/intent/tweet?text=${t}&url=${u}`]].map(([n,h])=><a key={n} href={h} target="_blank" rel="noopener noreferrer" className="btn">{n}</a>)}
    <button className="btn !bg-emerald2 !text-navy" onClick={()=>navigator.clipboard.writeText(url).then(()=>set("Link copied"),()=>set("Copy failed"))}>{done||"Copy link"}</button>
  </div>;
}
