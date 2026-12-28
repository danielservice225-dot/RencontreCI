import type { MetadataRoute } from "next";
export default function m():MetadataRoute.Manifest{return {name:"Rencontre CI",short_name:"Rencontre CI",start_url:"/",display:"standalone",background_color:"#FAF8FA",theme_color:"#171426",icons:[192,512].map(n=>({src:`/icon-${n}.png`,sizes:`${n}x${n}`,type:"image/png"}))}}
