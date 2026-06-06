import { CheckCircle, GitBranch, ShieldCheck, Star, UserCheck, BarChart3, DownloadCloud, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { whyChooseFeatures } from '../../constants';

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
    case 'check':
      return <CheckCircle className="w-5 h-5 text-indigo-400" />;
    case 'branch':
      return <GitBranch className="w-5 h-5 text-indigo-400" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5 text-indigo-400" />;
    case 'star':
      return <Star className="w-5 h-5 text-indigo-400" />;
    case 'user':
      return <UserCheck className="w-5 h-5 text-indigo-400" />;
    case 'chart':
      return <BarChart3 className="w-5 h-5 text-indigo-400" />;
    case 'download':
      return <DownloadCloud className="w-5 h-5 text-indigo-400" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-indigo-400" />;
    default:
      return null;
  }
};

export default function WhyChoose() {
  const features = whyChooseFeatures;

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
          Why Developers Choose FlowMarket
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          The premier technical workspace for sharing and scaling enterprise-level automations.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feat, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/30 hover:border-indigo-500/25 transition-all duration-300 bg-glass"
          >
            {/* Hover Glow Background */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Icon Box */}
            <div className="w-10 h-10 rounded-lg bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center mb-4 text-indigo-400 group-hover:bg-indigo-500/15 group-hover:border-indigo-500/30 transition-all duration-300">
              {getIcon(feat.iconName)}
            </div>

            {/* Title */}
            <h3 className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-indigo-300 transition-colors duration-300">
              {feat.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-slate-455 leading-relaxed mt-2.5">
              {feat.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
