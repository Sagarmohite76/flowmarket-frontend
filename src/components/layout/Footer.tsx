import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '../common/Logo';

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const DiscordIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    viewBox="0 0 127.14 96.36"
    width={size}
    height={size}
    fill="currentColor"
  >
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c1-.73,2-1.5,2.92-2.3a75.6,75.6,0,0,0,92.19,0c.9.8,1.9,1.57,2.92,2.3a67.76,67.76,0,0,1-10.5,5,77.06,77.06,0,0,0,6.63,10.85,105.22,105.22,0,0,0,31.06-18.83C129.87,48.12,123.32,25.32,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
  </svg>
);

const YoutubeIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative border-t border-slate-900 bg-[#06090f] py-12 px-4 sm:px-6 lg:px-8 mt-12 w-full overflow-hidden">
      {/* Background Spotlight Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[300px] bg-gradient-to-b from-indigo-500/5 via-purple-500/0 to-transparent blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Column 1: Brand Info (Takes 2 grid slots on large screens) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={20} />
              <span className="font-display font-bold text-lg text-white tracking-wide">
                FlowMarket
              </span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              The premier marketplace for discoverability, distribution, and monetization
              of technical automation workflows. Built by and for engineers.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: <GithubIcon size={14} />, href: '#github', name: 'GitHub' },
                { icon: <TwitterIcon size={14} />, href: '#twitter', name: 'Twitter' },
                { icon: <DiscordIcon size={14} />, href: '#discord', name: 'Discord' },
                { icon: <YoutubeIcon size={14} />, href: '#youtube', name: 'YouTube' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1, borderColor: 'rgba(99, 102, 241, 0.4)', backgroundColor: 'rgba(99, 102, 241, 0.05)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="w-8 h-8 rounded-full border border-slate-800 bg-slate-950/40 flex items-center justify-center text-slate-400 hover:text-white transition-colors duration-200"
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: PRODUCT */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4">
              Product
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-500">
              {[
                { name: 'Explore', href: '#explore' },
                { name: 'Categories', href: '#categories' },
                { name: 'Trending', href: '#trending', badge: 'Hot' },
                { name: 'Collections', href: '#collections', badge: 'New' },
                { name: 'Pricing', href: '#pricing' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-indigo-400 hover:translate-x-0.5 transition-all duration-200 inline-flex items-center gap-1.5">
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider ${
                        item.badge === 'Hot' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: RESOURCES */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-500">
              {[
                { name: 'Documentation', href: '#docs' },
                { name: 'API Reference', href: '#api', badge: 'Beta' },
                { name: 'Blog', href: '#blog' },
                { name: 'Changelog', href: '#changelog' },
                { name: 'Roadmap', href: '#roadmap' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-indigo-400 hover:translate-x-0.5 transition-all duration-200 inline-flex items-center gap-1.5">
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="text-[8px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider bg-slate-800 text-slate-450 border border-slate-700/50">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: COMMUNITY */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4">
              Community
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-500">
              {[
                { name: 'Discord', href: '#discord-join' },
                { name: 'GitHub', href: '#github-repo' },
                { name: 'Creator Program', href: '#creators-join', badge: 'Join' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-indigo-400 hover:translate-x-0.5 transition-all duration-200 inline-flex items-center gap-1.5">
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="text-[8px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: COMPANY */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-500">
              {[
                { name: 'About', href: '#about' },
                { name: 'Careers', href: '#careers' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-indigo-400 hover:translate-x-0.5 transition-all duration-200 inline-flex items-center gap-1.5">
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Newsletter Signup & Divider */}
        <div className="border-t border-slate-900/65 pt-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md text-center md:text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
              Subscribe to our newsletter
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Get the latest updates on new workflow releases, node integrations, and developer insights.
            </p>
          </div>

          {subscribed ? (
            <div className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
              Thanks for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-sm">
              <div className="relative flex-1 group">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <Mail size={12} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-650 focus:outline-none transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold px-4 py-1.5 rounded-lg shadow-md hover:shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Join</span>
                <ArrowRight size={11} />
              </button>
            </form>
          )}
        </div>

        {/* Bottom Status Row */}
        <div className="border-t border-slate-900/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-semibold text-slate-500">
            © 2026 FlowMarket. All rights reserved.
          </span>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-wide text-emerald-400">
              Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
