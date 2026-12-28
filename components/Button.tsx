import Link from "next/link";
const styles={primary:"bg-bordeaux text-white hover:brightness-110",gold:"bg-or text-prune hover:brightness-105",quiet:"bg-rose/25 text-prune hover:bg-rose/40"};
export function Button({href,variant="primary",children}:{href:string;variant?:keyof typeof styles;children:React.ReactNode}){
 return <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition ${styles[variant]}`}>{children}</Link>;
}
