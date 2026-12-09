import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "rosa" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg";
  href?: string;
}

const Button = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", href, ...props }, ref) => {
    const Comp = href ? "a" : "button";

    const variants = {
      default: "bg-rosa-200 text-rosa-900 hover:bg-rosa-300 shadow-soft transition-all duration-300 active:scale-95",
      rosa: "bg-rosa-500 text-white hover:bg-rosa-600 shadow-soft shadow-rosa-500/30 transition-all duration-300 active:scale-95",
      outline: "border border-rosa-200 bg-white hover:bg-rosa-50 text-rosa-900 hover:text-rosa-800 transition-all duration-300 active:scale-95",
      ghost: "hover:bg-rosa-100 text-rosa-900 transition-all duration-200 active:scale-95",
      destructive: "bg-red-500 text-white hover:bg-red-600 transition-all duration-300 active:scale-95",
    };

    const sizes = {
      default: "h-11 px-5 py-2.5 rounded-2xl font-medium",
      sm: "h-9 px-3.5 rounded-xl text-sm font-medium",
      lg: "h-12 px-8 rounded-2xl text-lg font-medium",
    };

    return (
      <Comp
        href={href}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };