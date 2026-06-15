import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** id para ancoras */
  id?: string;
  /** controla o respiro vertical generoso */
  spacing?: "default" | "large" | "compact";
}

const spacingMap = {
  compact: "py-16 md:py-20",
  default: "py-24 md:py-32",
  large: "py-32 md:py-44",
};

export function Section({
  children,
  className,
  id,
  spacing = "default",
}: SectionProps) {
  return (
    <section id={id} className={cn(spacingMap[spacing], className)}>
      <div className="container">{children}</div>
    </section>
  );
}
