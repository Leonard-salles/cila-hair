import { twMerge } from "tailwind-merge";
import { Button } from "../ui/button"
import { type ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    icon?: React.ReactNode;
}

export const ButtonIcon = forwardRef<HTMLButtonElement, ButtonProps>(({ text, icon, ...props }, ref) => {
    return (
        <Button
            ref={ref}
            {...props}
            className={twMerge(`cursor-pointer h-12 rounded-none bg-[#FFD700] hover:bg-[#FFD700]
             ${"flex items-center gap-4 text-[#4B2E2B] text-lg font-semibold"}`, props.className)}
        >
            {text}
            {icon && icon}
        </Button>
    )
})
