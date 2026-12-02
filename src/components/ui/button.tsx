import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
export function Button({className, asChild=false, ...props}: React.ComponentProps<"button"> & {asChild?:boolean}) { const Comp=asChild?Slot:"button"; return <Comp className={cn("inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-ring",className)} {...props}/>; }
