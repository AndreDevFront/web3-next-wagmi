import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";

type ButtonVariant = "default" | "outline" | "destructive";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", icon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "default" &&
            "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl",
          variant === "destructive" &&
            "bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl",
          variant === "outline" &&
            "border border-gray-300 hover:border-gray-400 bg-white text-gray-900 hover:bg-gray-50",
          className,
        )}
        {...props}
      >
        {icon && <span>{icon}</span>}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
