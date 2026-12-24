"use client";

import { useCallback, useEffect, useRef } from "react";

interface TiltOptions {
  maxTilt?: number;
  perspective?: number;
  baseRotateX?: number;
  baseRotateY?: number;
  scale?: number;
}

export function usePointerTilt({
  maxTilt = 9,
  perspective = 1100,
  baseRotateX = 0,
  baseRotateY = 0,
  scale = 1.02,
}: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);

  const canTiltDesktop = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;

  const resetCssVars = useCallback(
    (node: HTMLDivElement) => {
      node.style.setProperty("--tilt-transition", "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)");
      node.style.setProperty("--tilt-rx", `${baseRotateX}deg`);
      node.style.setProperty("--tilt-ry", `${baseRotateY}deg`);
      node.style.setProperty("--tilt-scale", "1");
      node.style.setProperty("--glare-opacity", "0");
    },
    [baseRotateX, baseRotateY]
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const handleViewportChange = () => {
      const node = ref.current;
      if (node) resetCssVars(node);
    };
    mq.addEventListener("change", handleViewportChange);

    return () => {
      mq.removeEventListener("change", handleViewportChange);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [resetCssVars]);

  const handleMouseEnter = useCallback(() => {
    const node = ref.current;
    if (!node || !canTiltDesktop()) return;
    node.style.setProperty("--tilt-transition", "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)");
    node.style.setProperty("--glare-opacity", "1");
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node || !canTiltDesktop()) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const factor = reduced ? 0.45 : 1;

        const tiltY = baseRotateY + (px - 0.5) * maxTilt * 2 * factor;
        const tiltX = baseRotateX + (0.5 - py) * maxTilt * 2 * factor;

        node.style.setProperty("--tilt-transition", "transform 90ms linear");
        node.style.setProperty("--tilt-rx", `${tiltX.toFixed(2)}deg`);
        node.style.setProperty("--tilt-ry", `${tiltY.toFixed(2)}deg`);
        node.style.setProperty("--tilt-scale", `${scale}`);
        node.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        node.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        node.style.setProperty("--glare-opacity", "1");
      });
    },
    [baseRotateX, baseRotateY, maxTilt, scale]
  );

  const handleMouseLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;

    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    resetCssVars(node);
  }, [resetCssVars]);

  return {
    ref,
    style: {
      ["--tilt-perspective" as string]: `${perspective}px`,
      ["--tilt-rx" as string]: `${baseRotateX}deg`,
      ["--tilt-ry" as string]: `${baseRotateY}deg`,
      ["--tilt-scale" as string]: "1",
      ["--glare-x" as string]: "50%",
      ["--glare-y" as string]: "50%",
      ["--glare-opacity" as string]: "0",
    } as React.CSSProperties,
    handlers: {
      onMouseEnter: handleMouseEnter,
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
