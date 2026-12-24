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
  glare?: boolean;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className,
  maxTilt = 9,
  baseRotateX = 0,
  baseRotateY = 0,
  scale = 1.02,
  glare = true,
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
      className={clsx("tilt-card-surface relative", className)}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: "var(--glare-opacity, 0)",
            background:
              "radial-gradient(280px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.28), transparent 68%)",
          }}
        />
      )}
    </div>
  );
}
