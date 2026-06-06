import { useState } from 'react';
import { Star, Download, Eye, Bot, MessageSquare, ShoppingCart, Terminal, Database, Shield, Heart, Bookmark, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import type { WorkflowCardProps } from '@/types';

export default function WorkflowCard({
  isPlaceholder = false,
  placeholderText = '',
  title = '',
  description = '',
  rating = 5.0,
  category = '',
  downloads = '0',
  views = '0',
  authorName = '',
  authorInitials = '',
  price = 'Free',
  bannerColor = 'purple',
  isVerified = true,
  isPremium,
  lastUpdated = 'Updated 3d ago',
}: WorkflowCardProps) {
  const [favorite, setFavorite] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  if (isPlaceholder) {
    return (
      <div className="h-[400px] rounded-xl border border-dashed border-slate-800 bg-slate-900/10 hover:bg-slate-900/20 transition-all duration-300 flex flex-col items-center justify-center text-slate-600 font-medium text-xs tracking-wider uppercase gap-2 select-none group">
        <div className="w-8 h-8 rounded-lg border border-dashed border-slate-800 group-hover:border-slate-700 transition-colors flex items-center justify-center">
          +
        </div>
        <span>{placeholderText}</span>
      </div>
    );
  }

  // Define Banner styling based on selected color
  let bannerBgClass = 'bg-gradient-to-br from-purple-600/90 to-indigo-950';
  let bannerIcon = <Bot size={28} className="text-purple-300" />;
  let bannerIconBg = 'bg-purple-500/20 border-purple-500/30';

  if (bannerColor === 'green') {
    bannerBgClass = 'bg-gradient-to-br from-emerald-600/90 to-teal-950';
    bannerIcon = <MessageSquare size={28} className="text-emerald-300" />;
    bannerIconBg = 'bg-emerald-500/20 border-emerald-500/30';
  } else if (bannerColor === 'red') {
    bannerBgClass = 'bg-gradient-to-br from-rose-600/90 to-red-950';
    bannerIcon = <ShoppingCart size={28} className="text-rose-300" />;
    bannerIconBg = 'bg-rose-500/20 border-rose-500/30';
  } else if (bannerColor === 'blue') {
    bannerBgClass = 'bg-gradient-to-br from-blue-600/90 to-slate-950';
    bannerIcon = <Terminal size={28} className="text-blue-300" />;
    bannerIconBg = 'bg-blue-500/20 border-blue-500/30';
  } else if (bannerColor === 'orange') {
    bannerBgClass = 'bg-gradient-to-br from-amber-600/90 to-orange-950';
    bannerIcon = <Database size={28} className="text-amber-300" />;
    bannerIconBg = 'bg-amber-500/20 border-amber-500/30';
  } else if (bannerColor === 'cyan') {
    bannerBgClass = 'bg-gradient-to-br from-cyan-600/90 to-blue-950';
    bannerIcon = <Shield size={28} className="text-cyan-300" />;
    bannerIconBg = 'bg-cyan-500/20 border-cyan-500/30';
  }

  const isPaid = isPremium !== undefined ? isPremium : (price.toLowerCase() !== 'free');

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative flex flex-col h-[400px] rounded-xl border border-slate-800 bg-slate-900/35 hover:bg-slate-900/60 overflow-hidden hover:border-indigo-500/10 hover:shadow-[0_12px_30px_-10px_rgba(99,102,241,0.2)] transition-colors duration-300"
    >
      {/* Background spotlight glow following the cursor */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(250px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.08), transparent 85%)`,
        }}
      />

      {/* Border glow following the cursor */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.45), transparent 80%)`,
          padding: '1px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Top Half: Banner Image area */}
      <div className={`relative h-40 w-full flex items-center justify-center ${bannerBgClass} overflow-hidden z-10`}>
        {/* Connection nodes illustration in background */}
        <svg className="absolute inset-0 w-full h-full opacity-25 group-hover:opacity-45 transition-opacity duration-300 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`dot-grid-${title.replace(/\s+/g, '-')}`} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="1" fill="rgba(255, 255, 255, 0.25)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#dot-grid-${title.replace(/\s+/g, '-')})`} />
          <line x1="15%" y1="15%" x2="50%" y2="50%" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" className="animate-dash" />
          <line x1="85%" y1="85%" x2="50%" y2="50%" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" className="animate-dash" />
          <line x1="85%" y1="15%" x2="50%" y2="50%" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" className="animate-dash" />
          <line x1="15%" y1="85%" x2="50%" y2="50%" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" className="animate-dash" />
          <circle cx="50%" cy="50%" r="6" className="fill-white/10 animate-ping" style={{ animationDuration: '3s' }} />
        </svg>

        {/* Banner Glow Effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Rating and Premium Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          {isPaid && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-500/90 text-[9px] font-bold text-white uppercase tracking-wider shadow-sm border border-indigo-400/20">
              Premium
            </span>
          )}
          {!isPaid && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-[9px] font-bold text-white uppercase tracking-wider shadow-sm border border-emerald-400/20">
              Free
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/70 backdrop-blur-xs text-[10px] font-bold text-white border border-slate-800/50">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Central Icon */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${bannerIconBg} z-10`}>
          {bannerIcon}
        </div>

        {/* Reveal Actions Overlay */}
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 z-20">
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-md flex items-center gap-1.5 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 cursor-pointer">
            <Eye size={13} />
            <span>Quick Preview</span>
          </button>
          
          <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFavorite(!favorite);
              }}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                favorite
                  ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
              title="Add to Favorites"
            >
              <Heart size={14} className={favorite ? 'fill-rose-500' : ''} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setBookmarked(!bookmarked);
              }}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                bookmarked
                  ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
              title="Bookmark Workflow"
            >
              <Bookmark size={14} className={bookmarked ? 'fill-indigo-500' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Half: Card content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Tag and Date */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">
              {category}
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-500">
              <Clock size={10} />
              <span>{lastUpdated}</span>
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display font-semibold text-sm sm:text-base text-white mt-1.5 line-clamp-1 transition-colors duration-300 group-hover:text-indigo-300">
            {title}
          </h3>
          {/* Description */}
          <p className="text-xs text-slate-400 leading-relaxed mt-2 line-clamp-2">
            {description}
          </p>
        </div>

        {/* Stats and Footer */}
        <div className="flex flex-col gap-3.5 mt-4">
          {/* Stats row */}
          <div className="flex items-center gap-4 text-[10px] font-semibold text-slate-500 border-t border-slate-900 pt-3">
            <span className="inline-flex items-center gap-1">
              <Download size={11} className="text-slate-400" />
              <span>{downloads} installs</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye size={11} className="text-slate-400" />
              <span>{views} views</span>
            </span>
          </div>

          {/* Footer: Author details & Price */}
          <div className="flex items-center justify-between">
            {/* Author */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-extrabold text-white transition-all duration-300 group-hover:border-indigo-500/50">
                {authorInitials}
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-355 group-hover:text-indigo-200 transition-colors">
                <span className="cursor-pointer hover:underline">{authorName}</span>
                {isVerified && (
                  <span title="Verified Creator">
                    <CheckCircle size={10} className="fill-blue-500 text-slate-900" />
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div>
              {!isPaid ? (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/10">
                  Free
                </span>
              ) : (
                <span className="text-xs font-bold text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md border border-indigo-550/10">
                  {price}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
