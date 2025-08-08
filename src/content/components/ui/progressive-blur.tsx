"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface ProgressiveBlurProps {
  className?: string;
  direction?: "left" | "right";
  blurIntensity?: number;
}

export function ProgressiveBlur({
  className,
  direction = "right",
  blurIntensity = 1,
}: ProgressiveBlurProps) {
  const gradientDirection = direction === "left" 
    ? "to right" 
    : "to left";

  return (
    <div
      className={cn("absolute inset-y-0 w-20", className)}
      style={{
        background: `linear-gradient(${gradientDirection}, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)`,
        backdropFilter: `blur(${blurIntensity}px)`,
        WebkitBackdropFilter: `blur(${blurIntensity}px)`,
      }}
    />
  );
}