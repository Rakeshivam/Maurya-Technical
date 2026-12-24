"use client";

import clsx from "clsx";
import { usePointerTilt } from "@/hooks/usePointerTilt";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  baseRotateX?: number;
  baseRotateY?: number;
  scale?: number;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className,
  maxTilt = 7,
  baseRotateX = 0,
  baseRotateY = 0,
  scale = 1.015,
  onClick,
}: TiltCardProps) {
  const { ref, style, handlers } = usePointerTilt({
    maxTilt,
    baseRotateX,
    baseRotateY,
    scale,
  });

  return (
    <div
      ref={ref}
      style={style}
      {...handlers}
      onClick={onClick}
      className={clsx("transform-gpu", className)}
    >
      {children}
    </div>
  );
}
