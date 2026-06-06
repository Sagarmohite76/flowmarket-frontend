import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Reach Thousands of Users',
    desc: 'Get your workflows in front of DevOps teams, developers, and tech leads worldwide.',
    svg: (
      <svg className="w-10 h-10 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20" />
      </svg>
    )
  },
  {
    title: 'Build Your Reputation',
    desc: 'Establish yourself as a top automation specialist in the global creator ecosystem.',
    svg: (
      <svg className="w-10 h-10 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  },
  {
    title: 'Gain Followers',
    desc: 'Build a dedicated subscriber base that receives alerts whenever you publish updates.',
    svg: (
      <svg className="w-10 h-10 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    title: 'Detailed Analytics',
    desc: 'Understand download patterns, conversion metrics, and system configuration metrics.',
    svg: (
      <svg className="w-10 h-10 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    )
  },
  {
    title: 'Version Management',
    desc: 'Distribute updates cleanly. Users are alerted to upgrades and bug fixes automatically.',
    svg: (
      <svg className="w-10 h-10 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v8" />
        <path d="m9 7 3 3 3-3" />
        <path d="M12 22a10 10 0 0 0 10-10H2a10 10 0 0 0 10 10z" />
      </svg>
    )
  },
  {
    title: 'Premium Workflow Sales',
    desc: 'Monetize your expertise. Keep up to 90% of revenue from premium automation sales.',
    svg: (
      <svg className="w-10 h-10 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
  {
    title: 'Creator Verification',
    desc: 'Receive the verified creator badge to increase downloads and user trust.',
    svg: (
      <svg className="w-10 h-10 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 11 2 2 4-4" />
      </svg>
    )
  },
  {
    title: 'Community Recognition',
    desc: 'Get featured on the homepage trending lists, weekly newsletters, and developer spotlights.',
    svg: (
      <svg className="w-10 h-10 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
        <path d="M12 2a4 4 0 0 0-4 4v7a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4z" />
      </svg>
    )
  }
];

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

export default function CreatorBenefits() {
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

            {/* SVG Illustration Container */}
            <div className="mb-5 flex items-center justify-center sm:justify-start">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 group-hover:border-slate-700 transition-all duration-300">
                {benefit.svg}
              </div>
            </div>

            {/* Title */}
            <h3 className="font-display font-semibold text-sm sm:text-base text-white text-center sm:text-left group-hover:text-indigo-300 transition-colors duration-300">
              {benefit.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-slate-450 leading-relaxed text-center sm:text-left mt-2.5">
              {benefit.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
