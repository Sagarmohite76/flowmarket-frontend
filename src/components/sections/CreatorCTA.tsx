import { ArrowUpRight, BookOpen, Webhook, Database, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CreatorCTA() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="relative rounded-2xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 border border-indigo-500/25 px-6 py-12 sm:px-12 sm:py-10 text-center overflow-hidden shadow-2xl">
        {/* Glowing background decorators */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

        {/* Floating background workflow nodes */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 left-8 p-3 rounded-xl bg-slate-900/40 border border-indigo-500/15 text-indigo-400/50 hidden md:block opacity-40 backdrop-blur-xs select-none"
        >
          <Webhook size={20} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-10 right-10 p-3 rounded-xl bg-slate-900/40 border border-indigo-500/15 text-indigo-400/50 hidden md:block opacity-40 backdrop-blur-xs select-none"
        >
          <Database size={20} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-16 right-16 p-3 rounded-xl bg-slate-900/40 border border-indigo-500/15 text-indigo-400/50 hidden lg:block opacity-40 backdrop-blur-xs select-none"
        >
          <Cpu size={20} />
        </motion.div>

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          {/* Title */}
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight mb-4">
            Start Sharing Your Workflows Today
          </h2>

          {/* Subtitle */}
          <p className="text-indigo-200/70 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
            Join thousands of engineers monetizing their automation expertise.
            Open source or premium, you control the distribution.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <button className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-indigo-100 hover:bg-white text-indigo-950 text-xs sm:text-sm font-bold shadow-lg transition-all duration-200 cursor-pointer">
              <span>Become a Creator</span>
              <ArrowUpRight size={14} />
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-950/40 hover:bg-slate-950/60 border border-slate-700/60 hover:border-slate-500 text-slate-200 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer">
              <BookOpen size={14} className="text-slate-400" />
              <span>Read Documentation</span>
            </button>
          </div>

          {/* Trust Text */}
          <p className="text-[11px] font-bold text-indigo-400/80 uppercase tracking-widest">
            Join 10,000+ creators sharing workflows
          </p>

        </div>
      </div>
    </section>
  );
}
