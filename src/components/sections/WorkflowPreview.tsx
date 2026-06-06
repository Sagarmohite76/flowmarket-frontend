import { Check, Play, Webhook, Bot, Database, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  { title: 'One Click Import', desc: 'Deploy directly to your local n8n instance or cloud server instantly.' },
  { title: 'Production Ready', desc: 'Robust error handling, retry logic, and clean structures out of the box.' },
  { title: 'Community Verified', desc: 'Tested and reviewed by community moderators and senior engineers.' },
  { title: 'Version Controlled', desc: 'Easy rollback, visual diffs, and clean upgrade paths for creators.' },
  { title: 'Security Reviewed', desc: 'Environment variables are isolated and standard API tokens are masked.' },
  { title: 'Active Maintenance', desc: 'Creators keep nodes updated with the latest API versions and packages.' }
];

export default function WorkflowPreview() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
          See Workflows Before You Download
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl mx-auto leading-relaxed">
          Explore real workflow structures and understand exactly what you're getting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Side: Large interactive/animated Canvas Mockup */}
        <div className="lg:col-span-7 w-full">
          <div className="relative rounded-2xl border border-indigo-500/15 bg-slate-950/80 p-6 sm:p-8 overflow-hidden shadow-2xl">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-glow pointer-events-none" />

            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

            {/* Canvas Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-slate-900 pb-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-mono font-bold text-slate-300">Live Execution Preview</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wide">
                <Play size={10} className="fill-current" />
                <span>SUCCESS (0.8s)</span>
              </div>
            </div>

            {/* Canvas Body with SVG connections and nodes */}
            <div className="relative z-10 min-h-[300px] flex items-center justify-between px-2 sm:px-6">
              
              {/* SVG Connector Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: '300px' }}>
                {/* Connection: Webhook -> AI Classifier */}
                <path
                  d="M 120 150 Q 180 150 240 150"
                  fill="none"
                  stroke="rgba(99, 102, 241, 0.25)"
                  strokeWidth="2"
                />
                <path
                  d="M 120 150 Q 180 150 240 150"
                  fill="none"
                  stroke="url(#gradient-indigo)"
                  strokeWidth="2"
                  className="animate-dash"
                />

                {/* Connection: AI Classifier -> CRM Sync (curved up) */}
                <path
                  d="M 360 150 Q 420 80 480 80"
                  fill="none"
                  stroke="rgba(99, 102, 241, 0.25)"
                  strokeWidth="2"
                />
                <path
                  d="M 360 150 Q 420 80 480 80"
                  fill="none"
                  stroke="url(#gradient-indigo)"
                  strokeWidth="2"
                  className="animate-dash"
                />

                {/* Connection: AI Classifier -> Slack Alert (curved down) */}
                <path
                  d="M 360 150 Q 420 220 480 220"
                  fill="none"
                  stroke="rgba(99, 102, 241, 0.25)"
                  strokeWidth="2"
                />
                <path
                  d="M 360 150 Q 420 220 480 220"
                  fill="none"
                  stroke="url(#gradient-indigo)"
                  strokeWidth="2"
                  className="animate-dash"
                />

                <defs>
                  <linearGradient id="gradient-indigo" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Node 1: Webhook Trigger (Left) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2 relative z-10"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 border border-indigo-500/40 flex items-center justify-center shadow-lg shadow-indigo-500/5 group hover:border-indigo-400 transition-colors duration-300">
                  <Webhook className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-white tracking-tight">Webhook</span>
                  <span className="text-[8px] font-semibold text-slate-500">Trigger Event</span>
                </div>
              </motion.div>

              {/* Node 2: AI Classifier (Middle) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="flex flex-col items-center gap-2 relative z-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-indigo-950/40 border border-cyan-500/40 flex items-center justify-center shadow-xl shadow-cyan-500/5 hover:border-cyan-400 transition-colors duration-300">
                  <Bot className="w-7 h-7 text-cyan-400" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-white tracking-tight">AI Classifier</span>
                  <span className="text-[8px] font-semibold text-cyan-400">GPT-4 Omni</span>
                </div>
              </motion.div>

              {/* Right column of nodes (CRM & Slack) */}
              <div className="flex flex-col gap-12 relative z-10">
                {/* Node 3: CRM Sync */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-14 h-14 rounded-xl bg-slate-900 border border-emerald-500/40 flex items-center justify-center shadow-lg shadow-emerald-500/5 hover:border-emerald-400 transition-colors duration-300">
                    <Database className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold text-white tracking-tight">CRM Sync</span>
                    <span className="text-[8px] font-semibold text-slate-500">HubSpot API</span>
                  </div>
                </motion.div>

                {/* Node 4: Slack Alert */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-14 h-14 rounded-xl bg-slate-900 border border-rose-500/40 flex items-center justify-center shadow-lg shadow-rose-500/5 hover:border-rose-400 transition-colors duration-300">
                    <MessageSquare className="w-6 h-6 text-rose-400" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold text-white tracking-tight">Slack Notify</span>
                    <span className="text-[8px] font-semibold text-slate-500">Ops Channel</span>
                  </div>
                </motion.div>
              </div>

            </div>

            {/* Floating Security Badge */}
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] font-bold text-slate-400 shadow-md">
              <ShieldCheck size={12} className="text-indigo-400" />
              <span>Sanitized Variables</span>
            </div>
          </div>
        </div>

        {/* Right Side: Glowing Checklist Benefits */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-5">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-start gap-3.5 group"
              >
                <div className="mt-1 w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 transition-all shrink-0">
                  <Check size={12} strokeWidth={3} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-indigo-300 transition-colors">
                    {benefit.title}
                  </h4>
                  <p className="text-xs text-slate-450 leading-relaxed mt-0.5">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
