"use client";
import {authClient} from "@/lib/auth-client";
import {Button} from "@/components/ui/button";
import {useRouter} from "next/navigation";
import {useState} from "react";
export function Logout(){const router=useRouter();const [error,setError]=useState(false);return <div><Button onClick={async()=>{try{const r=await authClient.signOut();if(r.error)throw Error();router.replace("/login");router.refresh();}catch{setError(true);}}}>Sair</Button>{error&&<p role="alert">Não foi possível sair.</p>}</div>;}
