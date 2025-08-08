"use client";

import { cn } from "@/lib/utils";
import React, { type ReactNode } from "react";

interface InfiniteSliderProps {
  children: ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  className?: string;
}

export function InfiniteSlider({
  children,
  gap = 112,
  speed = 40,
  speedOnHover = 20,
  className,
}: InfiniteSliderProps) {
  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      style={
        {
          "--gap": `${gap}px`,
          "--speed": `${speed}s`,
          "--speed-hover": `${speedOnHover}s`,
        } as React.CSSProperties
      }
    >
      <div className="flex w-max animate-infinite-scroll">
        <div className="flex items-center" style={{ gap: `${gap}px` }}>
          {children}
        </div>
        <div
          className="flex items-center"
          style={{ gap: `${gap}px`, marginLeft: `${gap}px` }}
        >
          {children}
        </div>
        <div
          className="flex items-center"
          style={{ gap: `${gap}px`, marginLeft: `${gap}px` }}
        >
          {children}
        </div>
        <div
          className="flex items-center"
          style={{ gap: `${gap}px`, marginLeft: `${gap}px` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
