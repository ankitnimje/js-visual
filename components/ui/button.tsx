import * as React from 'react';
import {cva,type VariantProps} from 'class-variance-authority';
import {cn} from '@/lib/utils';
const buttonVariants=cva('inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400 disabled:opacity-40 disabled:pointer-events-none',{variants:{variant:{default:'bg-primary text-black hover:bg-yellow-300',outline:'border border-border hover:bg-zinc-800'}},defaultVariants:{variant:'default'}});
export const Button=React.forwardRef<HTMLButtonElement,React.ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof buttonVariants>>(({className,variant,...props},ref)=><button ref={ref} className={cn(buttonVariants({variant}),className)} {...props}/>);Button.displayName='Button';
