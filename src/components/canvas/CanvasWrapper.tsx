'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CanvasWrapper({ children }: { children: React.ReactNode }) {
  const isReducedMotion = useReducedMotion();

  if (isReducedMotion) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-background border border-border rounded-xl">
        <span className="text-xs uppercase tracking-widest opacity-30 text-center px-4">
          Abstract geometry (Animations disabled)
        </span>
      </div>
    );
  }

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <Suspense fallback={null}>
        {children}
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
