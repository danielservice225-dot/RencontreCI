import "./globals.css";
import { Sw } from "@/components/Sw";
export const metadata={title:"Rencontre CI",description:"Des rencontres authentiques, en toute confiance.",icons:{icon:[{url:"/icon-192.png",sizes:"192x192",type:"image/png"},{url:"/icon-512.png",sizes:"512x512",type:"image/png"}],apple:"/icon-192.png"}};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="fr"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Fraunces:wght@500&display=swap"/></head><body>{children}<Sw/></body></html>;
}
