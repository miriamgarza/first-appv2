import Pokemon from "@/components/Pokemon";
import { readFileSync } from "fs";
import Image from "next/image";
import { rootCertificates } from "tls";

export default async function page(props: {params: {name: string}}) {
    const {name} = await props.params;
  return (
    <div>
        <h1 className="font-bold text-2xl">{name}</h1>
        <Pokemon name={name}></Pokemon>
    </div>    
  );
}