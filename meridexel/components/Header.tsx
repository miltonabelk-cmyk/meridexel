"use client";
import Link from "next/link";
import {Moon,Search} from "lucide-react";
import {CATEGORIES} from "@/lib/categories";
export default function Header(){
  const toggle=()=>{const d=document.documentElement.classList.toggle("dark");try{localStorage.theme=d?"dark":"light"}catch{}};
  return <header className="sticky top-0 z-20 border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-navy">
    <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
      <Link href="/" className="text-2xl font-black tracking-tight">Meridexel</Link>
      <form action="/" className="ml-auto flex items-center gap-1"><input name="q" aria-label="Search articles" placeholder="Search" className="field !mt-0 w-32 sm:w-56"/><button aria-label="Search"><Search size={20}/></button></form>
      <button onClick={toggle} aria-label="Toggle dark mode"><Moon size={20}/></button>
      <nav className="flex w-full gap-5 overflow-x-auto whitespace-nowrap text-sm font-semibold">
        {CATEGORIES.map(c=><Link key={c} href={`/?cat=${encodeURIComponent(c)}`}>{c}</Link>)}<Link href="/tools" className="text-electric">Free Tools</Link>
      </nav>
    </div>
  </header>;
}
