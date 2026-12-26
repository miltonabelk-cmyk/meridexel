import "./globals.css";
import Link from "next/link";
import Header from "@/components/Header";
import {SITE,getPosts} from "@/lib/posts";
export const metadata={metadataBase:new URL(SITE),title:{default:"Meridexel: Smart Guides, Daily Opportunities & Free Tools",template:"%s | Meridexel"},description:"Smart Guides, Daily Opportunities & Free Tools."};
export default async function Layout({children}:{children:React.ReactNode}){
  const posts=(await getPosts()).slice(0,4);
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{__html:`try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}`}}/>
    {/* Paste the AdSense / Monetag site-wide script here */}
  </head><body>
    <div className="bg-navy text-sm text-white"><div className="wrap flex gap-6 overflow-x-auto whitespace-nowrap py-2"><b className="text-emerald2">Trending Now</b>{posts.map(p=><Link key={p.slug} href={`/article/${p.slug}`}>{p.title}</Link>)}</div></div>
    <Header/>
    <main className="wrap min-h-screen py-6">{children}</main>
    <footer className="border-t border-slate-200 py-8 text-sm dark:border-slate-700"><div className="wrap flex flex-wrap gap-5">
      <span>© {new Date().getFullYear()} Meridexel</span><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms</Link>
    </div></footer>
  </body></html>;
}
