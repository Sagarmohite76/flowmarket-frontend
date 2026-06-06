import { motion } from 'framer-motion';
import { topCreators } from '../../constants';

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

export default function TopCreators() {
  const creators = topCreators;

  return (
    <section id="creators" className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="mb-8"
      >
        <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
          Top Creators
        </h2>
        <p className="text-slate-400 text-sm mt-1.5">
          Follow the best engineers building on n8n.
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {creators.map((creator) => (
          <motion.div
            key={creator.id}
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group flex flex-col items-center justify-center p-6 rounded-xl border border-slate-800/80 bg-slate-900/20 hover:bg-slate-900/40 transition-all duration-300 card-glow-hover cursor-pointer"
          >
            {/* Glowing Avatar */}
            <div className={`relative w-22 h-22 rounded-full p-1 border-2 bg-slate-950/40 ring-4 ${creator.avatarBorderClass} ${creator.avatarRingClass} mb-4 shrink-0 transition-transform duration-300 group-hover:scale-105`}>
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            {/* Name */}
            <h3 className="font-display font-semibold text-base text-white group-hover:text-indigo-300 transition-colors duration-300">
              {creator.name}
            </h3>

            {/* Role */}
            <span className={`text-xs font-semibold mt-1 ${creator.roleColorClass}`}>
              {creator.role}
            </span>

            {/* Stats Row */}
            <div className="flex items-center justify-center gap-8 mt-4 w-full">
              <div className="text-center">
                <div className="font-display font-extrabold text-sm text-white tracking-tight">
                  {creator.workflows}
                </div>
                <div className="font-mono text-[9px] font-bold tracking-[0.1em] text-slate-500 uppercase mt-0.5">
                  Workflows
                </div>
              </div>
              <div className="text-center">
                <div className="font-display font-extrabold text-sm text-white tracking-tight">
                  {creator.followers}
                </div>
                <div className="font-mono text-[9px] font-bold tracking-[0.1em] text-slate-500 uppercase mt-0.5">
                  Followers
                </div>
              </div>
            </div>

            {/* Follow Button */}
            <button className="w-full mt-5 py-2.5 px-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/60 text-xs font-semibold text-slate-300 hover:text-white rounded-lg transition-colors duration-200 cursor-pointer">
              Follow
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
