import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "warning";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const variants = {
      primary: "bg-cyber-blue border-brutal-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-brutal",
      secondary: "bg-white border-brutal-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-brutal",
      warning: "bg-warning-orange border-brutal-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-brutal",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center border-3 px-6 py-2 font-bold uppercase tracking-wider transition-all active:scale-95",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
