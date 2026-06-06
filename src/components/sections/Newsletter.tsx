import { useState } from 'react';
import { Mail, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-900/60">
      <div className="relative rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-950 to-[#0a0e17] border border-indigo-500/15 overflow-hidden p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12">
        {/* Radial Glows */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

        {/* Left Side: Call to Action & Form */}
        <div className="relative z-10 max-w-xl flex-1 flex flex-col text-center lg:text-left items-center lg:items-start">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold tracking-wide mb-4">
            <Sparkles size={11} className="fill-indigo-400/20" />
            <span>UPDATES</span>
          </div>

          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight mb-3">
            Never Miss New Workflows
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
            Get weekly workflow recommendations, trending automations, and creator marketplace updates directly to your inbox.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold flex items-center gap-2"
            >
              <Check size={16} />
              <span>Subscription successful! Thank you.</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-2 max-w-md">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-lg pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-505 text-white text-xs font-semibold px-6 py-2.5 rounded-lg shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/30 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Benefits */}
        <div className="relative z-10 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full max-w-lg">
          {[
            { title: 'Weekly curated workflows', desc: 'Hand-picked templates tailored to your stacks.' },
            { title: 'Trending automations', desc: 'Explore what other teams are building and running.' },
            { title: 'Creator updates', desc: 'Updates on your favorite automation engineers.' },
            { title: 'Marketplace news', desc: 'Be the first to know about new integrations and modules.' }
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-900 bg-slate-950/40 backdrop-blur-xs hover:border-slate-800 transition-colors">
              <div className="mt-0.5 w-4 h-4 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                <Check size={10} strokeWidth={3} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-xs text-white">
                  {item.title}
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
