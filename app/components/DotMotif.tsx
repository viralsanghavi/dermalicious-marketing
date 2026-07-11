import * as React from "react";
import { cn } from "../lib/utils";

export interface DotMotifProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  opacity?: number;
}

export function DotMotif({
  size = 48,
  color = "currentColor",
  opacity = 1,
  className,
  ...props
}: DotMotifProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("dot-motif inline-block text-taupe", className)}
      style={{ opacity, color: color !== "currentColor" ? color : undefined }}
      {...props}
    >
      <circle cx="20" cy="50" r="10" fill="currentColor" />
      <circle cx="50" cy="20" r="10" fill="currentColor" />
      <circle cx="50" cy="80" r="10" fill="currentColor" />
      <circle cx="80" cy="50" r="10" fill="currentColor" />
      <circle cx="50" cy="50" r="10" fill="currentColor" />
    </svg>
  );
}
