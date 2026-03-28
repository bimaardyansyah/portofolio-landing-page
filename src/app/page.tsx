import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <Hero />

      {/* Placeholder for other sections */}
      <section id="work" className="w-full py-24 px-6 md:px-12 border-t border-border">
        <h2 className="text-4xl font-black mb-8">SELECTED WORK</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-video bg-border/20 flex items-center justify-center border border-border">
            <span className="text-xs uppercase tracking-[0.5em] opacity-30">Project One (Placeholder)</span>
          </div>
          <div className="aspect-video bg-border/20 flex items-center justify-center border border-border">
            <span className="text-xs uppercase tracking-[0.5em] opacity-30">Project Two (Placeholder)</span>
          </div>
        </div>
      </section>

      <section id="about" className="w-full py-24 px-6 md:px-12 border-t border-border bg-foreground text-background">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-6xl font-black leading-none uppercase tracking-tighter">
            Minimalist Design. <br />
            Impactful Results.
          </h2>
          <p className="text-lg md:text-xl font-bold uppercase tracking-tight max-w-2xl">
            Passionate about creating accessible, developer-first web experiences using modern technolgies like Next.js and Three.js.
          </p>
        </div>
      </section>

      <section id="contact" className="w-full py-24 px-6 md:px-12 border-t border-border text-center">
        <h2 className="text-8xl md:text-[12rem] font-black leading-none opacity-10 hover:opacity-100 transition-opacity uppercase tracking-tighter select-none">
          HELLO WORLD
        </h2>
        <p className="text-sm font-bold uppercase tracking-widest mt-8">
          Available for new opportunities in 2026.
        </p>
      </section>

      <footer className="w-full py-12 px-6 md:px-12 text-center text-xs opacity-50 font-bold uppercase tracking-[0.3em]">
        © 2026 Portfolio. Built with Next.js & Three.js.
      </footer>
    </main>
  );
}
