"use client";
export default function Form({email}:{email:string}){
  return <form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);location.href=`mailto:${email}?subject=${encodeURIComponent("Message from "+d.get("name"))}&body=${encodeURIComponent(String(d.get("message")))}`}} className="space-y-3">
    <input required name="name" placeholder="Your name" className="field"/><textarea required name="message" placeholder="Message" className="field h-40"/><button className="btn">Open in email app</button></form>;
}
