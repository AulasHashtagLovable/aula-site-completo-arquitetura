import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-sans text-sm transition-all duration-300 ease-soft focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Botao de borda fina, estetica contida
        outline:
          "border border-ink px-8 py-3 uppercase tracking-label text-xs text-ink hover:bg-ink hover:text-paper",
        solid:
          "bg-ink px-8 py-3 uppercase tracking-label text-xs text-paper hover:bg-clay",
        // Link sublinhado
        link: "link-underline px-0 py-0 uppercase tracking-label text-xs",
      },
      size: {
        default: "",
        sm: "px-6 py-2",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
