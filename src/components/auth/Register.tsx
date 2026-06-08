import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, ArrowRight, ShieldCheck, Zap, Server, AlertCircle, CheckCircle2, ArrowUp, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '../common/Logo';
import loginBg from '../../assets/loginbackground.jpg';

interface RegisterProps {
  onNavigate: (view: 'landing' | 'login' | 'register') => void;
}

export default function Register({ onNavigate }: RegisterProps) {
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Visibility & keyboard states
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);

  // Touched states for error styling
  const [nameTouched, setNameTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  // Loading & Feedback states
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  // Email validation regex
  const isValidEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleKeyUp = (e: React.KeyboardEvent) => {
    setCapsLockActive(e.getModifierState('CapsLock'));
  };

  // Checklist criteria checks
  const criteria = {
    length: password.length >= 8,
    number: /[0-9]/.test(password),
    uppercase: /[A-Z]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  // Password strength score calculation
  const getPasswordStrength = () => {
    if (!password) return { text: '', score: 0, color: 'bg-transparent' };
    let score = 0;
    if (criteria.length) score += 1;
    if (criteria.number) score += 1;
    if (criteria.uppercase) score += 1;
    if (criteria.symbol) score += 1;

    if (score <= 1) return { text: 'Weak', score, color: 'bg-rose-500' };
    if (score <= 3) return { text: 'Medium', score, color: 'bg-amber-500' };
    return { text: 'Strong', score, color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength();

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNameTouched(true);
    setEmailTouched(true);
    setPasswordTouched(true);

    if (!name || name.trim().length < 2) {
      setFeedback({ type: 'error', message: 'Name must be at least 2 characters long.' });
      return;
    }
    if (!email) {
      setFeedback({ type: 'error', message: 'Email address is required.' });
      return;
    }
    if (!isValidEmail(email)) {
      setFeedback({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!password) {
      setFeedback({ type: 'error', message: 'Password is required.' });
      return;
    }
    if (password.length < 8) {
      setFeedback({ type: 'error', message: 'Password must be at least 8 characters long.' });
      return;
    }
    if (!agreeTerms) {
      setFeedback({ type: 'error', message: 'You must agree to the Terms of Service.' });
      return;
    }

    setFeedback(null);
    setIsLoading(true);

    // Simulate API registration request
    setTimeout(() => {
      setIsLoading(false);
      setFeedback({ type: 'success', message: 'Account registered successfully! Redirecting...' });
      setTimeout(() => {
        onNavigate('landing');
      }, 1200);
    }, 1500);
  };

  // Background floating orbs
  const bgOrbs = [
    { id: 1, color: 'bg-indigo-500/10', size: 'w-[350px] h-[350px]', x: [0, 40, -30, 0], y: [0, -50, 30, 0], top: '10%', left: '15%' },
    { id: 2, color: 'bg-purple-500/8', size: 'w-[450px] h-[450px]', x: [0, -50, 40, 0], y: [0, 60, -40, 0], top: '50%', left: '60%' },
    { id: 3, color: 'bg-violet-500/6', size: 'w-[400px] h-[400px]', x: [0, 30, -50, 0], y: [0, -30, 50, 0], top: '30%', left: '40%' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#0a0e17] text-[#94a3b8] flex flex-col justify-between items-center relative overflow-hidden bg-grid-pattern isolate px-4 py-8 sm:px-6 lg:px-8">
      {/* Project-themed Workflow Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.55] pointer-events-none -z-10"
        style={{ backgroundImage: `url(${loginBg})` }}
      />
      {/* Dark overlay to ensure text contrast */}
      <div className="absolute inset-0 bg-[#0a0e17]/50 pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-[#0a0e17] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-transparent to-[#0a0e17] pointer-events-none -z-10" />

      {/* Background Decorative Glow Mesh Orbs */}
      {bgOrbs.map((orb) => (
        <motion.div
          key={orb.id}
          animate={{ x: orb.x, y: orb.y }}
          transition={{ duration: 15 + orb.id * 5, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute rounded-full blur-[110px] pointer-events-none ${orb.color} ${orb.size} -z-10`}
          style={{ top: orb.top, left: orb.left }}
        />
      ))}

      {/* Top Header Layout: Absolute Logo (Top-Left) & Switcher (Top-Right) */}
      <header className="absolute top-0 left-0 right-0 h-20 px-6 sm:px-10 flex items-center justify-between z-20 pointer-events-none">
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 cursor-pointer group hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 pointer-events-auto"
        >
          <Logo size={24} className="text-indigo-400 group-hover:rotate-12 transition-transform duration-300 pointer-events-auto" />
          <span className="font-display font-bold text-xl text-white tracking-wide bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
            FlowMarket
          </span>
        </div>

        <div className="pointer-events-auto">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('login')}
            className="text-xs font-semibold text-slate-350 hover:text-white bg-slate-900/60 hover:bg-slate-950/60 border border-slate-900/80 px-4 py-2 rounded-2xl transition-all duration-300 cursor-pointer"
          >
            Sign In
          </motion.button>
        </div>
      </header>

      {/* Central Interactive Card */}
      <div className="w-full max-w-[370px] z-10 my-auto pt-16 relative">
        {/* Decorative Floating Geometric Shapes */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {/* Shape 1: Floating glass sphere top-left */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              x: [0, 6, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-12 -left-12 w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500/20 via-purple-500/10 to-transparent border border-white/10 backdrop-blur-md shadow-[0_8px_32px_0_rgba(99,102,241,0.15)]"
          />

          {/* Shape 2: Rotating rounded glass square bottom-right */}
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 0.95, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -bottom-10 -right-10 w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-transparent border border-white/10 backdrop-blur-md shadow-[0_8px_32px_0_rgba(168,85,247,0.15)]"
          />

          {/* Shape 3: Floating glass ring bottom-left */}
          <motion.div
            animate={{
              y: [0, 8, -8, 0],
              x: [0, -6, 6, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-12 -left-14 w-20 h-20 rounded-full border-[6px] border-indigo-500/20 bg-indigo-500/5 backdrop-blur-xs shadow-[0_8px_32px_0_rgba(99,102,241,0.1)]"
          />

          {/* Shape 4: Small accent circle top-right */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-6 -right-8 w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500/20 to-blue-500/10 border border-white/10 backdrop-blur-sm shadow-[0_8px_32px_0_rgba(6,182,212,0.15)]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="bg-glass-premium/80 p-7 sm:p-8 rounded-3xl border border-slate-800/60 shadow-[0_25px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl relative overflow-hidden"
        >
          {/* Card Top Border Highlight */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold font-display text-white tracking-tight">Create an account</h2>
            <p className="text-xs text-slate-400 mt-1.5">Get access to premium automation workflows</p>
          </div>

          {/* Feedback Alerts */}
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-2.5 p-3 rounded-xl text-xs font-semibold mb-4 border ${
                feedback.type === 'error'
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
              ) : (
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </motion.div>
          )}

          {/* Register Form */}
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            {/* Full Name Input Field */}
            <div className="space-y-1.5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <User size={15} />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameTouched) setNameTouched(false);
                  }}
                  onBlur={() => setNameTouched(true)}
                  placeholder="Full Name"
                  disabled={isLoading}
                  className={`w-full bg-slate-950/40 border ${
                    nameTouched && name.trim().length < 2
                      ? 'border-rose-500/60 focus:ring-rose-500/10'
                      : 'border-slate-800/80 focus:border-indigo-500/60 focus:ring-indigo-500/10'
                  } rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-650 focus:ring-4 focus:outline-none transition-all duration-300`}
                />
              </div>
              {nameTouched && !name && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Full name is required.</p>
              )}
              {nameTouched && name && name.trim().length < 2 && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Name must be at least 2 characters.</p>
              )}
            </div>

            {/* Email Input Field */}
            <div className="space-y-1.5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailTouched) setEmailTouched(false);
                  }}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="name@company.com"
                  disabled={isLoading}
                  className={`w-full bg-slate-950/40 border ${
                    emailTouched && !isValidEmail(email)
                      ? 'border-rose-500/60 focus:ring-rose-500/10'
                      : 'border-slate-800/80 focus:border-indigo-500/60 focus:ring-indigo-500/10'
                  } rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-650 focus:ring-4 focus:outline-none transition-all duration-300`}
                />
              </div>
              {emailTouched && !email && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Email address is required.</p>
              )}
              {emailTouched && email && !isValidEmail(email) && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Please enter a valid email address.</p>
              )}
            </div>

            {/* Password Input Field with Interactive Checklist */}
            <div className="space-y-1.5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <Lock size={15} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordTouched) setPasswordTouched(false);
                  }}
                  onBlur={() => setPasswordTouched(true)}
                  onKeyUp={handleKeyUp}
                  placeholder="••••••••"
                  disabled={isLoading}
                  className={`w-full bg-slate-950/40 border ${
                    passwordTouched && password.length < 8
                      ? 'border-rose-500/60 focus:ring-rose-500/10'
                      : 'border-slate-800/80 focus:border-indigo-500/60 focus:ring-indigo-500/10'
                  } rounded-2xl pl-11 pr-11 py-3 text-xs text-white placeholder-slate-650 focus:ring-4 focus:outline-none transition-all duration-300`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-350 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              {/* Caps Lock Alert */}
              {capsLockActive && (
                <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-semibold pl-1.5">
                  <ArrowUp size={12} className="stroke-[2.5px] animate-bounce" />
                  <span>Caps Lock is ON</span>
                </div>
              )}

              {/* Password Strength Requirement Checklist */}
              {password && (
                <div className="p-3 bg-slate-950/50 border border-slate-900/60 rounded-xl space-y-2 mt-2">
                  <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider text-slate-500">
                    <span>Password Strength</span>
                    <span className={
                      strength.text === 'Weak' ? 'text-rose-400' :
                      strength.text === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                    }>{strength.text}</span>
                  </div>
                  <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden flex gap-0.5">
                    <div className={`h-full flex-1 transition-all duration-500 ${strength.score >= 1 ? strength.color : 'bg-transparent'}`} />
                    <div className={`h-full flex-1 transition-all duration-500 ${strength.score >= 3 ? strength.color : 'bg-transparent'}`} />
                    <div className={`h-full flex-1 transition-all duration-500 ${strength.score >= 4 ? strength.color : 'bg-transparent'}`} />
                  </div>

                  {/* Requirements checklist list items */}
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-1 text-[9px] font-semibold text-slate-500">
                    <div className={`flex items-center gap-1 transition-colors ${criteria.length ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {criteria.length ? <Check size={10} className="stroke-[3px]" /> : <X size={10} className="stroke-[3.5px] opacity-40" />}
                      <span>Min 8 characters</span>
                    </div>
                    <div className={`flex items-center gap-1 transition-colors ${criteria.number ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {criteria.number ? <Check size={10} className="stroke-[3px]" /> : <X size={10} className="stroke-[3.5px] opacity-40" />}
                      <span>At least 1 number</span>
                    </div>
                    <div className={`flex items-center gap-1 transition-colors ${criteria.uppercase ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {criteria.uppercase ? <Check size={10} className="stroke-[3px]" /> : <X size={10} className="stroke-[3.5px] opacity-40" />}
                      <span>1 uppercase letter</span>
                    </div>
                    <div className={`flex items-center gap-1 transition-colors ${criteria.symbol ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {criteria.symbol ? <Check size={10} className="stroke-[3px]" /> : <X size={10} className="stroke-[3.5px] opacity-40" />}
                      <span>1 special symbol</span>
                    </div>
                  </div>
                </div>
              )}

              {passwordTouched && !password && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Password is required.</p>
              )}
              {passwordTouched && password && password.length < 8 && (
                <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Password must be at least 8 characters.</p>
              )}
            </div>

            {/* Terms check box */}
            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer select-none text-[10px] font-semibold text-slate-400 hover:text-slate-350 leading-tight">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded-md border-slate-850 bg-slate-950/60 text-indigo-500 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 mt-0.5 cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <a href="#terms" className="text-indigo-400 hover:underline">Terms of Service</a>{' '}
                  and{' '}
                  <a href="#privacy" className="text-indigo-400 hover:underline">Privacy Policy</a>
                </span>
              </label>
            </div>

            {/* Submit Register Button */}
            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 py-3 bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-xs font-bold tracking-wider text-white rounded-2xl shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <span>Register</span>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Trust Badges & marketplace return footer */}
      <div className="w-full max-w-md text-center z-10 pt-6 flex flex-col items-center gap-8">
        {/* Marketplace Explorer Return Link */}
        <motion.button
          onClick={() => onNavigate('landing')}
          whileHover="hover"
          className="text-xs font-bold tracking-wide text-indigo-400 hover:text-indigo-300 transition-all duration-300 inline-flex items-center gap-1.5 cursor-pointer pointer-events-auto focus:outline-none focus:underline"
        >
          <span>Browse Marketplace without signing in</span>
          <motion.span
            variants={{
              hover: { x: 3 }
            }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <ArrowRight size={13} />
          </motion.span>
        </motion.button>

        {/* Security Compliance Badges */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-6 border-t border-slate-900/60 w-full text-[9px] font-bold tracking-wider text-slate-500 uppercase">
          <div className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
            <ShieldCheck size={12} className="text-emerald-500" />
            <span>256-BIT BCRYPT/AES</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
            <Server size={12} className="text-indigo-400" />
            <span>SOC3 COMPLIANT</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
            <Zap size={12} className="text-amber-500" />
            <span>LIGHTNING FAST</span>
          </div>
        </div>
      </div>
    </div>
  );
}
