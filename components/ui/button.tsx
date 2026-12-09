import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "rosa" | "outline" | "ghost" | "destructive";
type ButtonSize = "default" | "sm" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<any>;
  type?: "submit" | "button" | "reset";
  children?: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  default: "bg-rosa-200 text-rosa-900 hover:bg-rosa-300 shadow-soft transition-all duration-300 active:scale-95",
  rosa: "bg-rosa-500 text-white hover:bg-rosa-600 shadow-soft shadow-rosa-500/30 transition-all duration-300 active:scale-95",
  outline: "border border-rosa-200 bg-white hover:bg-rosa-50 text-rosa-900 hover:text-rosa-800 transition-all duration-300 active:scale-95",
  ghost: "hover:bg-rosa-100 text-rosa-900 transition-all duration-200 active:scale-95",
  destructive: "bg-red-500 text-white hover:bg-red-600 transition-all duration-300 active:scale-95",
};

const sizes: Record<ButtonSize, string> = {
  default: "h-11 px-5 py-2.5 rounded-2xl font-medium",
  sm: "h-9 px-3.5 rounded-xl text-sm font-medium",
  lg: "h-12 px-8 rounded-2xl text-lg font-medium",
};

const Button = React.forwardRef<any, ButtonBaseProps>(
  ({ className, variant = "default", size = "default", href, disabled, onClick, children, ...props }, ref) => {
    const Comp = href ? "a" : "button";

    return (
      <Comp
        href={href}
        disabled={href ? undefined : disabled}
        onClick={onClick}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...(props as Record<string, any>)}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonVariant, ButtonSize };