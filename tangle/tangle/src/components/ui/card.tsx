import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-[var(--radius-lg)] bg-[var(--surface)] p-4",
        className
      )}
      style={{ boxShadow: "var(--card-shadow)" }}
      {...props}
    />
  )
);
Card.displayName = "Card";

export { Card };
