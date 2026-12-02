"use client";
import {useActionState,useEffect} from "react";
import {Button} from "@/components/ui/button";
import {toast} from "sonner";
import type {Result} from "@/actions/catalog";
export function ActionForm({action,children,label="Salvar",remove=false}:{action:(s:Result,f:FormData)=>Promise<Result>;children?:React.ReactNode;label?:string;remove?:boolean}){const [state,dispatch,pending]=useActionState(action,{ok:false,message:""});useEffect(()=>{if(state.message){if(state.ok)toast.success(state.message);else toast.error(state.message);}},[state]);return <form action={dispatch} className="grid gap-3" onSubmit={e=>{if(remove&&!window.confirm("Confirma a exclusão?"))e.preventDefault();}}>{children}<Button disabled={pending} className={remove?"bg-red-700":undefined}>{pending?"Aguarde...":label}</Button>{state.message&&<p role="status" className={state.ok?"text-green-700":"text-red-700"}>{state.message}</p>}</form>;}
