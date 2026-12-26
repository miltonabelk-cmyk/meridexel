import {ImageResponse} from "next/og";
export const size={width:1200,height:630};export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:80,background:"#0F172A",color:"white"}}><div style={{fontSize:110}}>Meridexel</div><div style={{fontSize:40,color:"#10B981"}}>Smart Guides, Daily Opportunities & Free Tools.</div></div>,size)}
