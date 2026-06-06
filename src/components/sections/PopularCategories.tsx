import { Bot, MessageSquare, SquareUser, Megaphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { popularCategories } from '../../constants';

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
    case 'bot':
      return <Bot className="w-5 h-5" />;
    case 'message':
      return <MessageSquare className="w-5 h-5" />;
    case 'crm':
      return <SquareUser className="w-5 h-5" />;
    case 'marketing':
      return <Megaphone className="w-5 h-5" />;
    default:
      return null;
  }
};

export default function PopularCategories() {
  const categories = popularCategories;

  return (
    <section id="categories" className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="flex items-center justify-between mb-8"
      >
        <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
          Popular Categories
        </h2>
        <a
          href="#explore"
          className="text-xs sm:text-sm font-mono font-semibold text-indigo-400 hover:text-indigo-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <span>All Categories →</span>
        </a>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className={`group flex flex-col items-center justify-center p-6 rounded-xl border border-slate-800/80 bg-slate-900/20 hover:bg-slate-900/40 transition-all duration-300 card-glow-hover cursor-pointer ${cat.hoverBorder}`}
          >
            {/* Circular Icon Container */}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${cat.iconBg} mb-3 group-hover:scale-105 transition-transform duration-300 shadow-inner`}>
              {getIcon(cat.iconName)}
            </div>

            {/* Name */}
            <h3 className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-indigo-300 transition-colors duration-300">
              {cat.name}
            </h3>

            {/* Workflow count */}
            <span className="font-mono text-[10px] text-slate-500 mt-1 font-semibold uppercase tracking-wider">
              {cat.count}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
