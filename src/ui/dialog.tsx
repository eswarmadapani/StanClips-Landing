import * as Primitive from '@radix-ui/react-dialog'
import {X} from 'lucide-react'
import type {ComponentProps} from 'react'

export const Dialog=Primitive.Root
export const DialogTitle=Primitive.Title
export const DialogDescription=Primitive.Description
export function DialogContent({children,...props}:ComponentProps<typeof Primitive.Content>){
 return <Primitive.Portal>
  <Primitive.Overlay className="fixed inset-0 z-20 bg-black/45"/>
  <Primitive.Content {...props} className="fixed z-30 left-1/2 top-1/2 -translate-1/2 w-[min(92vw,35rem)] max-h-[88svh] overflow-y-auto rounded-3xl border border-white/20 bg-black/75 backdrop-blur-xl p-6 sm:p-9">
   {children}
   <Primitive.Close aria-label="Close" className="absolute top-3 right-3 p-3 rounded-full hover:bg-white/10"><X size={19}/></Primitive.Close>
  </Primitive.Content>
 </Primitive.Portal>
}
