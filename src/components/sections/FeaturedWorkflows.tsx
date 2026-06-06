import { WorkflowCard } from '@/components/common';
import { motion } from 'framer-motion';
import { featuredWorkflows } from '../../constants';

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

export default function FeaturedWorkflows() {
  const featuredList = featuredWorkflows;


  return (
    <section id="explore" className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
            Featured Workflows
          </h2>
          <p className="text-slate-400 text-sm mt-1.5">
            Hand-picked production-ready automations.
          </p>
        </div>
        <a
          href="#all"
          className="text-sm font-semibold text-[#3b82f6] hover:text-blue-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <span>View all →</span>
        </a>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {featuredList.map((item, index) => (
          <motion.div key={index} variants={itemVariants}>
            <WorkflowCard {...item} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
