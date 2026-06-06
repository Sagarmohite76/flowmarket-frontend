import { WorkflowCard } from '@/components/common';
import { motion } from 'framer-motion';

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
  const featuredList = [
    {
      title: 'AI Content Generation Pipeline',
      description: 'Automated content pipeline using GPT-4, DALL-E 3, and automated scheduling and posting to social channels.',
      rating: 4.9,
      category: 'AI Agents',
      downloads: '1.2k',
      views: '8.4k',
      authorName: 'AutoDev',
      authorInitials: 'AD',
      price: '$19',
      bannerColor: 'purple' as const,
    },
    {
      title: 'WhatsApp CRM Integration',
      description: 'Sync incoming WhatsApp messages with your internal customer database, auto-classify intent, and assign handlers.',
      rating: 4.8,
      category: 'CRM',
      downloads: '950',
      views: '5.1k',
      authorName: 'FlowMaster',
      authorInitials: 'FM',
      price: 'Free',
      bannerColor: 'green' as const,
    },
    {
      title: 'Shopify Abandoned Cart Recovery',
      description: 'Identify abandoned checkout events, trigger custom multi-step email sequences, and generate dynamic discount codes.',
      rating: 5.0,
      category: 'Marketing',
      downloads: '3.4k',
      views: '12.1k',
      authorName: 'EcomNinja',
      authorInitials: 'EN',
      price: '$29',
      bannerColor: 'red' as const,
    },
    {
      title: 'Kubernetes Cluster Autoscaler',
      description: 'Scale your EKS/GKE cluster nodes based on Custom Prometheus Metrics with Slack/Discord notifications.',
      rating: 4.9,
      category: 'DevOps',
      downloads: '1.1k',
      views: '4.8k',
      authorName: 'KubeGuru',
      authorInitials: 'KG',
      price: 'Free',
      bannerColor: 'blue' as const,
    },
    {
      title: 'Supabase Backup Sync',
      description: 'Automated hourly database snapshot, compression, encryption, and sync to secure AWS S3 / Cloudflare R2.',
      rating: 4.8,
      category: 'Database',
      downloads: '720',
      views: '3.4k',
      authorName: 'StackDB',
      authorInitials: 'SD',
      price: '$15',
      bannerColor: 'orange' as const,
    },
    {
      title: 'Cloudflare Zero Trust Sync',
      description: 'Automatically sync client IP addresses from Auth0 logs to Cloudflare Zero Trust access policies in real-time.',
      rating: 4.9,
      category: 'Security',
      downloads: '640',
      views: '2.9k',
      authorName: 'ShieldFlow',
      authorInitials: 'SF',
      price: '$25',
      bannerColor: 'cyan' as const,
    },
  ];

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
