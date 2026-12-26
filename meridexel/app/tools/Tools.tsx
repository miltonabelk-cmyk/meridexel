"use client";
import {useState} from "react";
import {NETWORKS,LEVY,fee} from "@/lib/fees";
const f=(n:number)=>Math.round(n).toLocaleString("en-US");
const tax=(x:number)=>x<=270000?0:x<=520000?(x-270000)*.08:x<=760000?20000+(x-520000)*.2:x<=1000000?68000+(x-760000)*.25:128000+(x-1000000)*.3;
const gross4=(net:number,r:number)=>{let a=0,b=net*3;for(let i=0;i<60;i++){const g=(a+b)/2,x=g*(1-r);if(x-tax(x)<net)a=g;else b=g}return b};
const Wa=({t}:{t:string})=><a className="btn mt-3 inline-block" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(t+" (estimate) https://meridexel.com/tools")}`}>Share on WhatsApp</a>;
function Num({label,v,set}:{label:string;v:number;set:(n:number)=>void}){return <label className="block text-sm font-semibold">{label}<input className="field" type="number" min="0" value={v||""} onChange={e=>set(Math.max(0,+e.target.value))}/></label>}
export default function Tools(){
  const [amt,setAmt]=useState(50000),[gross,setGross]=useState(1000000),[rate,setRate]=useState(0.1);
  const [usd,setUsd]=useState(100),[tzs,setTzs]=useState(2600),[kes,setKes]=useState(129),[cost,setCost]=useState(60),[price,setPrice]=useState(100);
  const pension=gross*rate,x=gross-pension;
  const paye=tax(x);
  const [want,setWant]=useState(800000);
  const cashFee=(n:string)=>fee(NETWORKS[n].cash,amt)+fee(LEVY,amt);
  const low=Math.min(...Object.keys(NETWORKS).map(cashFee));
  return <div className="space-y-8">
    <section id="mobile" className="card scroll-mt-32"><h2 className="mb-3 text-2xl font-bold">Mobile money fee estimator</h2><Num label="Amount (TZS)" v={amt} set={setAmt}/>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">{Object.entries(NETWORKS).map(([n,t])=>{const s=amt?fee(t.send,amt):0,c=amt?fee(t.cash,amt)+fee(LEVY,amt):0;return <div key={n} className="card"><b>{n}</b>{amt>0&&cashFee(n)===low&&<p className="font-bold text-emerald2">Lowest withdrawal fee</p>}<p>Send (same network): TZS {f(s)}</p><p>Agent withdrawal incl. levy: TZS {f(c)}</p></div>})}</div>
      <p className="mt-2 text-xs">Estimates only. Tariffs change and some bands are approximated, so confirm on your provider’s menu.</p></section>
    <section id="paye" className="card scroll-mt-32"><h2 className="mb-3 text-2xl font-bold">PAYE and net pay (Mainland resident)</h2><Num label="Gross monthly salary (TZS)" v={gross} set={setGross}/>
      <label className="mt-2 block text-sm font-semibold">Pension fund<select className="field" value={rate} onChange={e=>setRate(+e.target.value)}><option value={0.1}>NSSF (10%)</option><option value={0.05}>PSSSF (5%)</option></select></label>
      <p className="mt-3">Pension: TZS {f(pension)}<br/>PAYE: TZS {f(paye)}<br/><b className="text-xl">Take-home: TZS {f(x-paye)}</b></p><p className="text-xs">Excludes loans and other deductions.</p><Wa t={`Gross TZS ${f(gross)}: take-home TZS ${f(x-paye)}`}/>
      <div className="mt-4"><Num label="Take-home you want (TZS)" v={want} set={setWant}/><p className="mt-2">Ask for a gross salary of about <b>TZS {f(want?gross4(want,rate):0)}</b></p></div></section>
    <section id="convert" className="card scroll-mt-32"><h2 className="mb-3 text-2xl font-bold">Currency and profit margin</h2>
      <div className="grid gap-3 sm:grid-cols-3"><Num label="Amount (USD)" v={usd} set={setUsd}/><Num label="TZS per USD" v={tzs} set={setTzs}/><Num label="KES per USD" v={kes} set={setKes}/></div>
      <p className="my-3"><b>TZS {f(usd*tzs)}</b> or <b>KES {f(usd*kes)}</b>. Rates are examples: enter today’s rate.</p>
      <div className="grid gap-3 sm:grid-cols-2"><Num label="Cost" v={cost} set={setCost}/><Num label="Selling price" v={price} set={setPrice}/></div>
      <p className="mt-3">Profit {f(price-cost)}, margin {price?((price-cost)/price*100).toFixed(1):0}%, markup {cost?((price-cost)/cost*100).toFixed(1):0}%</p></section>
  </div>;
}
