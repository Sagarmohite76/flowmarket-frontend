import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'DevOps Lead',
    company: 'Vercel',
    avatar: '/sarah.png',
    rating: 5,
    review: "FlowMarket's Kubernetes Autoscaler workflow saved our team weeks of development. The Prometheus metric configuration worked out of the box."
  },
  {
    name: 'Alex Chen',
    role: 'Data Engineer',
    company: 'Supabase',
    avatar: '/alex.png',
    rating: 5,
    review: "I love the Supabase S3 Backup template. It's clean, error-resistant, and supports custom notifications cleanly. Absolute lifesaver."
  },
  {
    name: 'Elena Rostova',
    role: 'AI Specialist',
    company: 'Cohere',
    avatar: '/elena.png',
    rating: 5,
    review: "Publishing our LLM chaining workflows on FlowMarket has driven thousands of users to our integration library. The creator dashboard is top-notch."
  },
  {
    name: 'Marcus Doe',
    role: 'Growth Lead',
    company: 'HubSpot',
    avatar: '/marcus.png',
    rating: 5,
    review: "The WhatsApp CRM sync template makes capturing leads trivial. I set it up in 10 minutes and it has already synced 10k+ conversations."
  },
  {
    name: 'David K.',
    role: 'Backend Developer',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: "The fail-safe payment recovery pipeline has completely eliminated our database synchronization issues. Highly recommend the premium templates."
  },
  {
    name: 'Jessica Liu',
    role: 'Ops Manager',
    company: 'Shopify',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: "FlowMarket is our go-to resource for e-commerce automation. The community reviews and security screening give us absolute peace of mind."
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

export default function Testimonials() {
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
        {testimonials.map((test, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="group relative p-6 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/30 hover:border-indigo-500/25 transition-all duration-300 bg-glass flex flex-col justify-between"
          >
            {/* Hover Glow Background */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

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
