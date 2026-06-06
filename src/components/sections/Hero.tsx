import { useState, useEffect } from 'react';
import { Zap, Search, Upload, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [currentPlaceholder, setCurrentPlaceholder] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Toggle cursor blink
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const placeholders = [
      'Search "AI Content Generation"...',
      'Search "WhatsApp CRM Sync"...',
      'Search "Kubernetes Autoscaler"...',
      'Search "Shopify Cart Recovery"...',
      'Search "Supabase Backup"...'
    ];

    let currentIdx = 0;
    let currentCharCount = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const fullText = placeholders[currentIdx];

      if (!isDeleting) {
        // Typing
        setCurrentPlaceholder(fullText.substring(0, currentCharCount + 1));
        currentCharCount++;
        typingSpeed = 80;

        if (currentCharCount === fullText.length) {
          // Pause when finished typing
          typingSpeed = 2000;
          isDeleting = true;
        }
      } else {
        // Deleting
        setCurrentPlaceholder(fullText.substring(0, currentCharCount - 1));
        currentCharCount--;
        typingSpeed = 40;

        if (currentCharCount === 0) {
          isDeleting = false;
          currentIdx = (currentIdx + 1) % placeholders.length;
          typingSpeed = 500; // pause before typing next word
        }
      }

      timer = setTimeout(type, typingSpeed);
    };

    timer = setTimeout(type, typingSpeed);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      {/* Radial glow background effect */}
      <div className="radial-glow"></div>

      <div className="relative z-10 mx-auto max-w-4xl text-center flex-1 flex flex-col items-center justify-center w-full py-6">
        {/* Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/35 bg-indigo-500/5 text-indigo-400 text-xs font-semibold mb-6 backdrop-blur-xs animate-pulse"
        >
          <Zap size={13} className="fill-indigo-400/20" />
          <span>n8n v1.0 Compatible Workflows Now Available</span>
        </motion.div>

        {/* Main Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none mb-5">
          The Open Marketplace for{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Technical Workflows
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed mb-8">
          Discover, share, and deploy production-ready automation workflows.
          Built by engineers, for engineers. Stop rebuilding the wheel.
        </p>

        {/* Search Bar Container */}
        <div className="relative w-full max-w-2xl mb-4 z-20">
          <div className="w-full bg-slate-900/95 border border-slate-800 rounded-xl p-1.5 flex items-center shadow-2xl focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all duration-300">
            <div className="flex items-center pl-3 text-slate-500">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={currentPlaceholder + (showCursor ? '|' : ' ')}
              className="w-full bg-transparent border-0 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-0"
            />
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-slate-800 rounded-md text-[10px] font-semibold text-slate-400 border border-slate-700/50 mr-2">
              <span>Ctrl</span>
              <span>K</span>
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all duration-200 cursor-pointer">
              Search
            </button>
          </div>
        </div>

        {/* Popular Searches suggestion pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-2xl z-20">
          <span className="text-xs font-bold text-slate-500 mr-1">Popular Searches:</span>
          {['AI Agents', 'WhatsApp', 'CRM', 'Telegram', 'Marketing', 'Lead Generation', 'Customer Support', 'Sales'].map((search) => (
            <button
              key={search}
              onClick={() => setSearchQuery(search)}
              className="text-xs px-3 py-1 rounded-full bg-slate-900/60 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-400 border border-slate-800 hover:border-indigo-500/30 transition-all duration-205 cursor-pointer"
            >
              {search}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
          <a href="#explore" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-xs font-mono font-bold transition-all duration-200 cursor-pointer shadow-md">
            <Compass size={13} />
            <span>Explore Workflows</span>
          </a>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800/80 hover:bg-slate-900/40 text-slate-300 hover:text-white text-xs font-mono font-bold transition-all duration-200 cursor-pointer">
            <Upload size={13} />
            <span>Upload Workflow</span>
          </button>
        </div>
      </div>

      {/* Wide Container for Stats and Partners (occupying full screen width at the bottom) */}
      <div className="relative z-10 mx-auto max-w-7xl w-full text-center flex flex-col items-center px-4 sm:px-6 lg:px-8 mt-auto pt-6">
        {/* Stats Row */}
        <div className="w-full max-w-2xl grid grid-cols-4 gap-4 mb-12 mt-2">
          <div className="text-center">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">5,000+</div>
            <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#38bdf8]/50 uppercase mt-1">Workflows</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">2M+</div>
            <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#38bdf8]/50 uppercase mt-1">Downloads</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">10k+</div>
            <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#38bdf8]/50 uppercase mt-1">Creators</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">120+</div>
            <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#38bdf8]/50 uppercase mt-1">Categories</div>
          </div>
        </div>

        {/* Trusted By */}
        <div className="flex flex-col items-center gap-5 w-full mb-4">
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-slate-500 uppercase">
            Trusted by Engineering Teams At
          </span>
          
          <div className="flex flex-wrap justify-center items-center gap-x-12 sm:gap-x-16 lg:gap-x-20 gap-y-6 text-slate-500 w-full px-4 max-w-5xl">
            {/* Google */}
            <div className="flex items-center gap-2 hover:text-[#4285F4] transition-colors duration-300 cursor-pointer group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.113-6.887 4.113-4.854 0-8.81-3.87-8.81-8.628s3.956-8.628 8.81-8.628c2.42 0 4.587.896 6.257 2.484L21.54 1.15C19.13.047 15.92-.587 12.24-.587 5.48-.587 0 4.846 0 11.5c0 6.654 5.48 12.087 12.24 12.087 7.05 0 12.24-4.811 12.24-12.087 0-.828-.08-1.442-.22-2.215H12.24z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">Google</span>
            </div>

            {/* Microsoft */}
            <div className="flex items-center gap-2 hover:text-[#F25022] transition-colors duration-300 cursor-pointer group">
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 23 23">
                <path d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">Microsoft</span>
            </div>

            {/* Stripe */}
            <div className="flex items-center gap-2 hover:text-[#635BFF] transition-colors duration-300 cursor-pointer group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M13.93 11.23c-1.3-.4-1.95-.65-1.95-1.25 0-.5.5-.8 1.25-.8 1.15 0 2.6.4 3.7 1.1l1.2-3.1c-1.4-.8-3.4-1.2-5-1.2-3.5 0-5.7 1.8-5.7 5 0 4 4.9 3.5 4.9 5.3 0 .7-.6 1.1-1.5 1.1-1.4 0-3.1-.6-4.3-1.4l-1 3.1c1.4.9 3.8 1.5 5.5 1.5 3.5 0 5.7-1.8 5.7-5.1 0-4.3-5.1-3.6-5.1-5.35z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">Stripe</span>
            </div>

            {/* Shopify */}
            <div className="flex items-center gap-2 hover:text-[#96BF48] transition-colors duration-300 cursor-pointer group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19.5 7.8L12 3.6 4.5 7.8v8.4l7.5 4.2 7.5-4.2V7.8zM12 5.5l5.5 3.1-2.2 1.2L9.8 6.7 12 5.5zm-1.5 12.8L5.5 15V9.4l5 2.8v6.1zm7-3.4l-5 2.8v-6.1l2.2-1.2 2.8 1.6v2.9z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">Shopify</span>
            </div>

            {/* HubSpot */}
            <div className="flex items-center gap-2 hover:text-[#FF7A59] transition-colors duration-300 cursor-pointer group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22.5 10.2c-.8 0-1.5.5-1.7 1.2l-3.2-.5c-.2-1.8-1.5-3.3-3.2-3.8l.8-2.3c.6.2 1.3 0 1.7-.5.6-.6.6-1.5 0-2.1s-1.5-.6-2.1 0c-.5.5-.6 1.2-.4 1.8l-.8 2.3c-.6-.1-1.2-.1-1.8 0l-.8-2.3c.2-.6 0-1.3-.5-1.7-.6-.6-1.5-.6-2.1 0s-.6 1.5 0 2.1c.5.5 1.2.6 1.8.4l.8 2.3c-1.8.5-3 2-3.2 3.8l-3.2.5c-.2-.7-.9-1.2-1.7-1.2-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8c.8 0 1.5-.5 1.7-1.2l3.2-.5c.3 1.8 1.6 3.2 3.4 3.7v3.2c-.7.2-1.2.9-1.2 1.7 0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8c0-.8-.5-1.5-1.2-1.7v-3.2c1.8-.5 3.1-1.9 3.4-3.7l3.2.5c.2.7.9 1.2 1.7 1.2 1 0 1.8-.8 1.8-1.8s-.8-1.8-1.8-1.8zm-10.5 5c-1.8 0-3.2-1.4-3.2-3.2s1.4-3.2 3.2-3.2 3.2 1.4 3.2 3.2-1.4 3.2-3.2 3.2z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">HubSpot</span>
            </div>

            {/* Notion */}
            <div className="flex items-center gap-2 hover:text-white transition-colors duration-300 cursor-pointer group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M4.6 2h14.8c1.4 0 2.6 1.2 2.6 2.6v14.8c0 1.4-1.2 2.6-2.6 2.6H4.6C3.2 22 2 20.8 2 19.4V4.6C2 3.2 3.2 2 4.6 2zm4.1 4.5c-.4 0-.8.2-1 .5L5.4 10c-.3.4-.3 1 0 1.4l1.3 1.8c.3.3.6.5 1 .5h5.4c.4 0 .8-.2 1-.5l1.3-1.8c.3-.4.3-1 0-1.4l-1.3-3c-.2-.3-.6-.5-1-.5H8.7zm.8 2.2h4l1.3 3H7.2l1.3-3z"/>
              </svg>
              <span className="font-display font-bold text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors duration-300">Notion</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
