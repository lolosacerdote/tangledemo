import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: number;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt = "", fallback, size = 40, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--primary)] text-[var(--primary-contrast)] font-medium select-none",
          className
        )}
        style={{ width: size, height: size, fontSize: size * 0.4 }}
        {...props}
      >
        {src ? (
          <Image src={src} alt={alt} fill sizes={`${size}px`} className="object-cover" />
        ) : (
          <span>{fallback?.slice(0, 1).toUpperCase() ?? "?"}</span>
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar };
