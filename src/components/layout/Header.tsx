import Logo from '../common/Logo';

interface HeaderProps {
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  onLogoClick?: () => void;
}

export default function Header({ onLoginClick, onRegisterClick, onLogoClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-900/60 bg-[#0a0e17]/70 backdrop-blur-xl shadow-[0_1px_15px_rgba(0,0,0,0.5)]">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Side: Logo & Brand with premium hover */}
        <div 
          onClick={onLogoClick}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
            <Logo size={22} className="transition-colors duration-300 group-hover:text-indigo-400" />
          </div>
          <span className="font-display font-bold text-lg text-white tracking-wide bg-gradient-to-r from-white via-white to-indigo-200 bg-clip-text text-transparent group-hover:from-indigo-200 group-hover:to-white transition-all duration-500">
            FlowMarket
          </span>
        </div>

        {/* Center: Navigation with animated sliding underlines */}
        <nav className="hidden md:flex items-center gap-8">
          {['Explore', 'Categories', 'Trending', 'Creators', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => {
                if (item === 'Explore' || item === 'Categories' || item === 'Trending' || item === 'Creators' || item === 'Pricing') {
                  if (onLogoClick) {
                    onLogoClick();
                  }
                }
              }}
              className="relative text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors duration-300 py-1.5 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onLoginClick}
            className="px-4 py-2 text-xs font-semibold tracking-wide text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/40 rounded-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
          >
            Login
          </button>
          <button 
            onClick={onRegisterClick}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-xs font-semibold tracking-wide text-white rounded-lg shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}

