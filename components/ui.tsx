export const box="mt-1 block min-h-12 w-full rounded-xl bg-white px-4 font-normal shadow-sm";
export const btn="min-h-12 w-full rounded-full bg-bordeaux px-5 font-semibold text-white";
export function Champ({n,t,type="text",o}:{n:string;t:string;type?:string;o?:string[]}){
 return <label className="block font-semibold">{t}{o?<select name={n} className={box}><option value="">Indifférent</option>{o.map(x=><option key={x}>{x}</option>)}</select>:<input name={n} type={type} className={type==="checkbox"?"ml-3 size-5 align-middle":box}/>}</label>}
export const genres=["Femme","Homme"];
export const relations=["Relation sérieuse","Relation durable","Faire connaissance","Amitié","Découverte"];
export const villes=["Abidjan","Yopougon","Cocody","Marcory","Treichville","Koumassi","Abobo","Bingerville","Grand-Bassam","Bouaké","Yamoussoukro","Daloa","San Pedro","Man","Korhogo","Gagnoa","Agboville","Autre"];
