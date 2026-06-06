import { Bot, Flame, Rocket, Gem, Sparkles, Building2, Target, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredCollections } from '../../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 15,
    },
  },
};

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'bot':
      return <Bot className="w-6 h-6 text-cyan-400" />;
    case 'flame':
      return <Flame className="w-6 h-6 text-orange-400" />;
    case 'rocket':
      return <Rocket className="w-6 h-6 text-purple-400" />;
    case 'gem':
      return <Gem className="w-6 h-6 text-indigo-400" />;
    case 'sparkles':
      return <Sparkles className="w-6 h-6 text-emerald-400" />;
    case 'building':
      return <Building2 className="w-6 h-6 text-blue-400" />;
    case 'target':
      return <Target className="w-6 h-6 text-rose-400" />;
    case 'zap':
      return <Zap className="w-6 h-6 text-amber-400" />;
    default:
      return null;
  }
};

export default function FeaturedCollections() {
  const collections = featuredCollections;

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="mb-10 text-center sm:text-left"
      >
        <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
          Featured Collections
        </h2>
        <p className="text-slate-400 text-sm mt-1.5">
          Curated workflow collections for every use case.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {collections.map((col, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className={`group relative flex flex-col justify-between p-6 rounded-xl border bg-slate-900/15 hover:bg-slate-900/40 transition-all duration-300 bg-gradient-to-br ${col.gradient} hover:shadow-[0_10px_25px_-10px_rgba(99,102,241,0.15)] cursor-pointer`}
          >
            <div>
              {/* Header: Icon & Count */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border border-slate-800 ${col.iconBg} group-hover:scale-105 transition-transform`}>
                  {getIcon(col.iconName)}
                </div>
                <span className="font-mono text-[9px] font-bold tracking-wider text-slate-500 uppercase">
                  {col.count}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-bold text-base text-white group-hover:text-indigo-300 transition-colors duration-300">
                {col.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2 mb-6">
                {col.description}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-400 group-hover:text-indigo-400 transition-colors mt-auto">
              <span>View Collection</span>
              <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
