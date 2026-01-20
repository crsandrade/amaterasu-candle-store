import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta-primary disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-cta-primary text-cta-text hover:bg-cta-hover shadow-md": variant === "primary",
            "bg-bg-secondary text-text-title hover:bg-brand-300": variant === "secondary",
            "border border-cta-primary text-cta-primary hover:bg-bg-secondary": variant === "outline",
            "text-text-title hover:bg-bg-secondary": variant === "ghost",
            "h-9 px-4 text-sm": size === "sm",
            "h-11 px-6 text-base": size === "md",
            "h-14 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
