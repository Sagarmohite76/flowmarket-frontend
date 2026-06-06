import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { testimonials } from '../../constants';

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

export default function Testimonials() {
  const testimonialList = testimonials;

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
          Loved By Automation Engineers
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          See what creators and engineering teams are saying about FlowMarket templates.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {testimonialList.map((test, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/30 hover:border-indigo-500/25 transition-all duration-300 bg-glass flex flex-col justify-between"
          >
            {/* Hover Glow Background */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Review Section */}
            <div>
              {/* Rating Row */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic mb-6">
                "{test.review}"
              </p>
            </div>

            {/* Profile Row */}
            <div className="flex items-center gap-3 border-t border-slate-900/50 pt-4 mt-auto">
              <img
                src={test.avatar}
                alt={test.name}
                className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 object-cover group-hover:border-indigo-500/50 transition-colors duration-300"
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-semibold text-xs text-white group-hover:text-indigo-300 transition-colors">
                  {test.name}
                </span>
                <span className="text-[10px] font-medium text-slate-500">
                  {test.role} at <span className="text-slate-400">{test.company}</span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
