"use client";

import { useCallback, useRef, useState } from "react";

interface TiltOptions {
  maxTilt?: number;
  perspective?: number;
  baseRotateX?: number;
  baseRotateY?: number;
  scale?: number;
}

export function usePointerTilt({
  maxTilt = 8,
  perspective = 1100,
  baseRotateX = 0,
  baseRotateY = 0,
  scale = 1.015,
}: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    `perspective(${perspective}px) rotateX(${baseRotateX}deg) rotateY(${baseRotateY}deg) scale3d(1, 1, 1)`
  );
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const tiltY = baseRotateY + (px - 0.5) * maxTilt * 2;
      const tiltX = baseRotateX + (0.5 - py) * maxTilt * 2;

      setTransform(
        `perspective(${perspective}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
      );
      setIsHovered(true);
    },
    [baseRotateX, baseRotateY, maxTilt, perspective, scale]
  );

  const handleMouseLeave = useCallback(() => {
    setTransform(
      `perspective(${perspective}px) rotateX(${baseRotateX}deg) rotateY(${baseRotateY}deg) scale3d(1, 1, 1)`
    );
    setIsHovered(false);
  }, [baseRotateX, baseRotateY, perspective]);

  return {
    ref,
    isHovered,
    style: {
      transform,
      transition: isHovered
        ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
      transformStyle: "preserve-3d" as const,
      willChange: "transform",
    },
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
