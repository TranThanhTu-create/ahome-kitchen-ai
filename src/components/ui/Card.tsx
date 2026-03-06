import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm shadow-xl text-white",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";
