import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Server, AlertCircle, CheckCircle2, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../common/Logo';
import loginBg from '../../assets/loginbackground.jpg';

interface LoginProps {
  onNavigate: (view: 'landing' | 'login' | 'register') => void;
}

export default function Login({ onNavigate }: LoginProps) {
  // Navigation inside Auth: 'login' | 'forgot'
  const [authSubView, setAuthSubView] = useState<'login' | 'forgot'>('login');

  // Login form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  // Visibility & keyboard states
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  
  // Loading & Feedback states
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGitHubLoading, setIsGitHubLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  // Field validation touched states
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  // Forgot password form states
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotEmailTouched, setForgotEmailTouched] = useState(false);
  const [forgotFeedback, setForgotFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  // Validation helpers
  const isValidEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleKeyUp = (e: React.KeyboardEvent) => {
    setCapsLockActive(e.getModifierState('CapsLock'));
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);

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

    setFeedback(null);
    setIsLoading(true);

    // Simulate API authorization request
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'error@flowmarket.com') {
        setFeedback({ type: 'error', message: 'Invalid credentials. Please try again.' });
      } else {
        setFeedback({ type: 'success', message: 'Signed in successfully! Redirecting...' });
        setTimeout(() => {
          onNavigate('landing');
        }, 1200);
      }
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    setFeedback(null);
    setTimeout(() => {
      setIsGoogleLoading(false);
      setFeedback({ type: 'success', message: 'Google Authentication successful!' });
      setTimeout(() => {
        onNavigate('landing');
      }, 1000);
    }, 1500);
  };

  const handleGitHubSignIn = () => {
    setIsGitHubLoading(true);
    setFeedback(null);
    setTimeout(() => {
      setIsGitHubLoading(false);
      setFeedback({ type: 'success', message: 'GitHub Authentication successful!' });
      setTimeout(() => {
        onNavigate('landing');
      }, 1000);
    }, 1500);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotEmailTouched(true);

    if (!forgotEmail) {
      setForgotFeedback({ type: 'error', message: 'Email address is required.' });
      return;
    }
    if (!isValidEmail(forgotEmail)) {
      setForgotFeedback({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setForgotFeedback(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setForgotFeedback({
        type: 'success',
        message: 'Password reset link sent! Please check your email inbox.'
      });
    }, 1500);
  };

  // Modern background moving orbs configuration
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

      {/* Background Decorative Mesh Orbs */}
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
          <Logo size={24} className="text-indigo-400 group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-display font-bold text-xl text-white tracking-wide bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
            FlowMarket
          </span>
        </div>

        <div className="pointer-events-auto">
          {authSubView === 'login' ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('register')}
              className="text-xs font-semibold text-slate-350 hover:text-white bg-slate-900/60 hover:bg-slate-950/60 border border-slate-900/80 px-4 py-2 rounded-2xl transition-all duration-300 cursor-pointer"
            >
              Sign Up
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setAuthSubView('login');
                setForgotFeedback(null);
              }}
              className="text-xs font-semibold text-slate-350 hover:text-white bg-slate-900/60 hover:bg-slate-950/60 border border-slate-900/80 px-4 py-2 rounded-2xl transition-all duration-300 cursor-pointer"
            >
              Back to Sign In
            </motion.button>
          )}
        </div>
      </header>

      {/* Central Card Container */}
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

        <AnimatePresence mode="wait">
          {authSubView === 'login' ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="bg-glass-premium/80 p-7 sm:p-8 rounded-3xl border border-slate-800/60 shadow-[0_25px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl relative overflow-hidden"
            >
              {/* Card Top Border Line Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold font-display text-white tracking-tight">Welcome back</h2>
                <p className="text-xs text-slate-400 mt-2 px-2 leading-relaxed">
                  Sign in to access, share, and deploy production-ready n8n workflows.
                </p>
              </div>

              {/* Feedback Alert Message */}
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

              {/* Social Login SSO Buttons */}
              <div className="flex flex-col gap-2.5">
                {/* Continue with Google SSO */}
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading || isGoogleLoading || isGitHubLoading}
                  className="w-full py-3 px-4 bg-slate-950/60 hover:bg-slate-950/90 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl font-semibold text-xs text-slate-200 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  {isGoogleLoading ? (
                    <svg className="animate-spin h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" width="24" height="24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        fill="#EA4335"
                      />
                    </svg>
                  )}
                  <span>{isGoogleLoading ? 'Connecting...' : 'Continue with Google'}</span>
                </motion.button>

                {/* Continue with GitHub SSO */}
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="button"
                  onClick={handleGitHubSignIn}
                  disabled={isLoading || isGoogleLoading || isGitHubLoading}
                  className="w-full py-3 px-4 bg-slate-950/60 hover:bg-slate-950/90 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl font-semibold text-xs text-slate-200 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  {isGitHubLoading ? (
                    <svg className="animate-spin h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4 fill-current text-slate-200" viewBox="0 0 24 24" width="24" height="24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  )}
                  <span>{isGitHubLoading ? 'Connecting...' : 'Continue with GitHub'}</span>
                </motion.button>
              </div>

              {/* Separator Line */}
              <div className="flex items-center gap-3 my-6">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-800/50 to-slate-800/80" />
                <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase shrink-0">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-slate-800/50 to-slate-800/80" />
              </div>

              {/* Credentials Form */}
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Email Input Field */}
                <div className="space-y-1.5">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-purple-400 transition-colors">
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
                      disabled={isLoading || isGoogleLoading || isGitHubLoading}
                      className={`w-full bg-slate-950/40 border ${
                        emailTouched && !isValidEmail(email) 
                          ? 'border-rose-500/60 focus:ring-rose-500/10' 
                          : 'border-slate-800/80 focus:border-purple-500/60 focus:ring-purple-500/10'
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

                {/* Password Input Field */}
                <div className="space-y-1.5">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-purple-400 transition-colors">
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
                      disabled={isLoading || isGoogleLoading || isGitHubLoading}
                      className={`w-full bg-slate-950/40 border ${
                        passwordTouched && password.length < 8
                          ? 'border-rose-500/60 focus:ring-rose-500/10'
                          : 'border-slate-800/80 focus:border-purple-500/60 focus:ring-purple-500/10'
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

                  {passwordTouched && !password && (
                    <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Password is required.</p>
                  )}
                  {passwordTouched && password && password.length < 8 && (
                    <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Password must be at least 8 characters.</p>
                  )}
                </div>

                {/* Options & Forgot Password Links */}
                <div className="flex items-center justify-between text-[11px] font-semibold pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-slate-400 hover:text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded-md border-slate-850 bg-slate-950/60 text-purple-600 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 cursor-pointer"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthSubView('forgot');
                      setFeedback(null);
                    }}
                    className="text-purple-400 hover:text-purple-300 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Submit Sign In Button */}
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={isLoading || isGoogleLoading || isGitHubLoading}
                  className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 via-indigo-700 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-xs font-bold tracking-wider text-white rounded-2xl shadow-lg shadow-purple-600/15 hover:shadow-purple-600/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <span>Sign In</span>
                  )}
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="forgot"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="bg-glass-premium/80 p-7 sm:p-8 rounded-3xl border border-slate-800/60 shadow-[0_25px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl relative overflow-hidden"
            >
              {/* Card Top Border Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold font-display text-white tracking-tight">Forgot Password?</h2>
                <p className="text-xs text-slate-400 mt-1.5">Enter your email and we'll send a recovery link</p>
              </div>

              {/* Forgot View Feedbacks */}
              {forgotFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-2.5 p-3 rounded-xl text-xs font-semibold mb-4 border ${
                    forgotFeedback.type === 'error'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                  }`}
                >
                  {forgotFeedback.type === 'error' ? (
                    <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                  )}
                  <span>{forgotFeedback.message}</span>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {/* Email Field */}
                <div className="space-y-1.5">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-purple-400 transition-colors">
                      <Mail size={15} />
                    </div>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value);
                        if (forgotEmailTouched) setForgotEmailTouched(false);
                      }}
                      onBlur={() => setForgotEmailTouched(true)}
                      placeholder="name@company.com"
                      disabled={isLoading}
                      className={`w-full bg-slate-950/40 border ${
                        forgotEmailTouched && !isValidEmail(forgotEmail) 
                          ? 'border-rose-500/60 focus:ring-rose-500/10' 
                          : 'border-slate-800/80 focus:border-purple-500/60 focus:ring-purple-500/10'
                      } rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-650 focus:ring-4 focus:outline-none transition-all duration-300`}
                    />
                  </div>
                  {forgotEmailTouched && !forgotEmail && (
                    <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Email address is required.</p>
                  )}
                  {forgotEmailTouched && forgotEmail && !isValidEmail(forgotEmail) && (
                    <p className="text-[10px] text-rose-400 font-semibold pl-1.5">Please enter a valid email address.</p>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 via-indigo-700 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-xs font-bold tracking-wider text-white rounded-2xl shadow-lg shadow-purple-600/15 hover:shadow-purple-600/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <span>Send Recovery Link</span>
                  )}
                </motion.button>
              </form>

              {/* Navigation Footer */}
              <div className="text-center mt-6 pt-5 border-t border-slate-900/60">
                <button
                  onClick={() => {
                    setAuthSubView('login');
                    setForgotFeedback(null);
                  }}
                  className="text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors flex items-center justify-center gap-1 mx-auto cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust Badges & marketplace return footer */}
      <div className="w-full max-w-md text-center z-10 pt-6 flex flex-col items-center gap-8">
        {/* Marketplace Explorer Return Link */}
        <motion.button
          onClick={() => onNavigate('landing')}
          whileHover="hover"
          className="text-xs font-bold tracking-wide text-purple-400 hover:text-purple-300 transition-all duration-300 inline-flex items-center gap-1.5 cursor-pointer pointer-events-auto focus:outline-none focus:underline"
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
            <span>SECURE WORKFLOW DEPLOYMENT</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
            <Server size={12} className="text-indigo-400" />
            <span>SOC2 COMPLIANT</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
            <Lock size={12} className="text-amber-500" />
            <span>ENCRYPTED SECRETS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
