import { Globe, Star, Users, BarChart3, DownloadCloud, DollarSign, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { creatorBenefits } from '../../constants';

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
  hidden: { opacity: 0, y: 15 },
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
    case 'globe':
      return <Globe className="w-6 h-6 text-indigo-400" />;
    case 'star':
      return <Star className="w-6 h-6 text-cyan-400" />;
    case 'users':
      return <Users className="w-6 h-6 text-purple-400" />;
    case 'chart':
      return <BarChart3 className="w-6 h-6 text-emerald-400" />;
    case 'download':
      return <DownloadCloud className="w-6 h-6 text-blue-400" />;
    case 'dollar':
      return <DollarSign className="w-6 h-6 text-rose-400" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-amber-400" />;
    case 'trophy':
      return <Trophy className="w-6 h-6 text-orange-400" />;
    default:
      return null;
  }
};

export default function CreatorBenefits() {
  const benefits = creatorBenefits;

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
          Why Publish On FlowMarket?
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          Unlock distribution channels, monetize your automation solutions, and connect with global DevOps teams.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
      >
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/30 hover:border-indigo-500/25 transition-all duration-300 bg-glass"
          >
            {/* Hover Glow Background */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Icon Box Container */}
            <div className="mb-5 flex items-center justify-center sm:justify-start">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 group-hover:border-slate-700 transition-all duration-300">
                {getIcon(benefit.iconName)}
              </div>
            </div>

            {/* Title */}
            <h3 className="font-display font-semibold text-sm sm:text-base text-white text-center sm:text-left group-hover:text-indigo-300 transition-colors duration-300">
              {benefit.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-slate-455 leading-relaxed text-center sm:text-left mt-2.5">
              {benefit.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
