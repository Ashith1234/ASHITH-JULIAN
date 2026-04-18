import React from 'react';
import { cn } from "@/lib/utils";

export const Card = ({ className, children, ...props }) => (
  <div className={cn("rounded-xl border border-white/10 bg-black/40 text-white shadow", className)} {...props}>
    {children}
  </div>
);

export const Badge = ({ className, children, ...props }) => (
  <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-white/10 text-white", className)} {...props}>
    {children}
  </span>
);

export const Avatar = ({ className, children, ...props }) => (
  <div className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10", className)} {...props}>
    {children}
  </div>
);

export const AvatarImage = ({ className, src, alt, ...props }) => (
  <img className={cn("aspect-square h-full w-full object-cover", className)} src={src} alt={alt} {...props} />
);

export const AvatarFallback = ({ className, children, ...props }) => (
  <div className={cn("flex h-full w-full items-center justify-center rounded-full bg-white/5 text-xs", className)} {...props}>
    {children}
  </div>
);
