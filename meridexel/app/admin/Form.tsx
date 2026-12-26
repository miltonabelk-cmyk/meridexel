"use client";
import {useState} from "react";
import {CATEGORIES} from "@/lib/categories";
export default function Form(){
  const [d,set]=useState({password:"",title:"",slug:"",excerpt:"",category:CATEGORIES[0],body:"",featured:false}),[msg,setMsg]=useState("");
  const on=(k:string)=>(e:{target:{value:string}})=>set({...d,[k]:e.target.value});
  async function publish(){setMsg("Publishing…");try{const r=await fetch("/api/publish",{method:"POST",body:JSON.stringify(d)});setMsg((await r.json()).message)}catch{setMsg("Could not publish. Try again.")}}
  return <div className="mx-auto max-w-2xl space-y-3"><h1 className="text-3xl font-black">Content manager</h1>
    <input className="field" type="password" placeholder="Admin password" onChange={on("password")}/>
    {["title","slug","excerpt"].map(k=><input key={k} className="field" placeholder={k} onChange={on(k)}/>)}
    <select className="field" onChange={on("category")}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
    <textarea className="field h-80" placeholder="Markdown or HTML. Reusing a slug updates that article." onChange={on("body")}/>
    <label className="block"><input type="checkbox" onChange={e=>set({...d,featured:e.target.checked})}/> Feature on homepage</label>
    <button className="btn" onClick={publish}>Publish</button><p role="status">{msg}</p></div>;
}
