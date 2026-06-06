import { Download, TrendingUp, Mail, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

interface TrendingItem {
  id: string;
  index: string;
  title: string;
  category: string;
  downloads: string;
  growth: string;
  authorName: string;
  authorAvatar: string;
  icon: React.ReactNode;
  iconBg: string;
}

export default function Trending() {
  const trendingList: TrendingItem[] = [
    {
      id: 'stripe-recovery',
      index: '01',
      title: 'Stripe Failed Payment Recovery',
      category: 'Finance',
      downloads: '2.4k',
      growth: '+34%',
      authorName: 'FinOpsPro',
      authorAvatar: '/avatar.png',
      icon: <Share2 className="text-blue-400 w-5 h-5 rotate-90" />,
      iconBg: 'bg-blue-950/40 border-blue-900/30',
    },
    {
      id: 'cold-email',
      index: '02',
      title: 'Cold Email Outreach Sequence',
      category: 'Sales',
      downloads: '1.8k',
      growth: '+28%',
      authorName: 'SalesHack',
      authorAvatar: '/avatar.png',
      icon: <Mail className="text-purple-400 w-5 h-5" />,
      iconBg: 'bg-purple-950/40 border-purple-900/30',
    },
  ];

  return (
    <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="mb-8"
      >
        <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
          Trending This Week
        </h2>
        <p className="text-slate-400 text-sm mt-1.5">
          Workflows gaining the most traction right now.
        </p>
      </motion.div>

      {/* List Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="flex flex-col gap-4"
      >
        {trendingList.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            whileHover={{ y: -3, scale: 1.005 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-xl border border-slate-800/80 bg-slate-900/20 hover:bg-slate-900/40 hover:border-slate-700/80 transition-all duration-300 card-glow-hover cursor-pointer"
          >
            {/* Left Side: Index, Icon, Details */}
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Index Number */}
              <span className="font-display font-extrabold text-lg sm:text-xl text-slate-600 tracking-tight min-w-[24px]">
                {item.index}
              </span>

              {/* Icon Box */}
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${item.iconBg} shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-inner`}>
                {item.icon}
              </div>

              {/* Title & Tags */}
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-indigo-300 transition-colors duration-300">
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="bg-slate-800/50 text-slate-400 px-2 py-0.5 rounded text-[10px] font-semibold border border-slate-850">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Download size={11} className="text-slate-500" />
                    <span>{item.downloads}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Growth Info & Author */}
            <div className="flex items-center justify-between sm:justify-end gap-10 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t border-slate-900/50 sm:border-0">
              {/* Growth Stats */}
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-emerald-400 shrink-0" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-sm font-bold text-emerald-400">
                    {item.growth}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold lowercase">
                    this week
                  </span>
                </div>
              </div>

              {/* Author Pill */}
              <div className="flex items-center gap-2.5">
                <img
                  src={item.authorAvatar}
                  alt={item.authorName}
                  className="w-7 h-7 rounded-full border border-slate-700 bg-slate-800 object-cover group-hover:border-indigo-500/50 transition-colors duration-300"
                />
                <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors duration-300">
                  {item.authorName}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
