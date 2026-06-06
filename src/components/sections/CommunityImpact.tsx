import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';

const stats = [
  {
    label: 'Monthly Active Users',
    end: 50,
    suffix: 'K+',
    decimals: 0,
    gradient: 'from-indigo-400 to-cyan-400'
  },
  {
    label: 'Workflow Executions Daily',
    end: 340,
    suffix: 'K+',
    decimals: 0,
    gradient: 'from-violet-400 to-fuchsia-400'
  },
  {
    label: 'Positive Ratings',
    end: 95,
    suffix: '%',
    decimals: 0,
    gradient: 'from-emerald-400 to-teal-400'
  },
  {
    label: 'Platform Availability',
    end: 99.9,
    suffix: '%',
    decimals: 1,
    gradient: 'from-cyan-400 to-blue-400'
  }
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useCountUp({
    end: stat.end,
    decimals: stat.decimals,
    shouldStart: isInView
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="p-6 sm:p-8 rounded-xl border border-slate-800 bg-slate-900/10 backdrop-blur-sm flex flex-col items-center justify-center text-center shadow-inner hover:border-indigo-500/20 transition-all duration-300 group"
    >
      <div className={`font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:brightness-110 transition-all duration-300 tracking-tight`}>
        {count.toLocaleString('en-US', { minimumFractionDigits: stat.decimals })}{stat.suffix}
      </div>
      <div className="font-mono text-[10px] font-bold tracking-[0.15em] text-slate-500 uppercase mt-3 group-hover:text-slate-400 transition-colors">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function CommunityImpact() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto mb-14">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
          Powering Automation Worldwide
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          FlowMarket is the trusted engine for modern teams automating their development operations and business workflows.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} index={index} />
        ))}
      </div>
    </section>
  );
}
