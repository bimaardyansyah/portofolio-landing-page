'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CanvasWrapper } from '@/components/canvas/CanvasWrapper';
import { WireframeSphere } from '@/components/canvas/WireframeSphere';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-start justify-center px-6 md:px-12 pt-20 overflow-hidden">
      {/* 3D Background Element */}
      <div className="absolute inset-0 z-0 opacity-40">
        <CanvasWrapper>
          <WireframeSphere />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
        </CanvasWrapper>
      </div>

      {/* Text Content */}
      <div className="relative z-10 max-w-4xl space-y-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] opacity-50"
        >
          Creative Developer & Designer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-9xl font-black leading-none tracking-tighter"
        >
          CRAFTING DIGITAL <br />
          <span className="text-stroke tracking-tight">EXPERIENCES</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-6 md:gap-12 pt-8"
        >
          <a
            href="#work"
            className="group flex items-center space-x-2 text-lg font-bold border-b-2 border-accent pb-2 hover:opacity-70 transition-opacity"
          >
            <span>VIEW WORK</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="max-w-xs text-sm font-bold uppercase tracking-widest leading-relaxed opacity-50">
            Focused on high-impact, accessible, and minimalist web solutions.
          </p>
        </motion.div>
      </div>

      {/* Decorative text at the bottom */}
      <div className="absolute bottom-12 right-12 hidden lg:block opacity-20 rotate-90 origin-right">
        <span className="text-xs font-black uppercase tracking-[1em]">SCROLL DOWN — SCROLL DOWN</span>
      </div>

      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 1px var(--foreground);
          color: transparent;
        }
      `}</style>
    </section>
  );
}
