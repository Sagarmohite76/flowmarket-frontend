import { useState } from 'react';
import { Header, Footer } from '@/components/layout';
import {
  Hero,
  FeaturedWorkflows,
  Trending,
  PopularCategories,
  FeaturedCollections,
  TopCreators,
  WorkflowPreview,
  WhyChoose,
  CommunityImpact,
  Testimonials,
  Newsletter,
  CreatorBenefits,
  CreatorCTA
} from '@/components/sections';
import { Login, Register } from '@/components/auth';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [view, setView] = useState<'landing' | 'login' | 'register'>('landing');

  // Utility to scroll to hash anchor on landing page
  const handleLogoClick = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-[#94a3b8] flex flex-col relative bg-grid-pattern overflow-x-hidden">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col w-full"
          >
            {/* Top sticky nav */}
            <Header 
              onLoginClick={() => setView('login')} 
              onRegisterClick={() => setView('register')}
              onLogoClick={handleLogoClick}
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col w-full">
              {/* Hero Section */}
              <Hero />

              {/* Featured Workflows Grid */}
              <FeaturedWorkflows />

              {/* Trending Workflows Section */}
              <Trending />

              {/* Popular Categories Section */}
              <PopularCategories />

              {/* Featured Collections Section */}
              <FeaturedCollections />

              {/* Top Creators Section */}
              <TopCreators />

              {/* Workflow Preview Showcase Section */}
              <WorkflowPreview />

              {/* Why Choose FlowMarket Section */}
              <WhyChoose />

              {/* Community Impact Section */}
              <CommunityImpact />

              {/* Testimonials Section */}
              <Testimonials />

              {/* Newsletter Section */}
              <Newsletter />

              {/* Creator Benefits Section */}
              <CreatorBenefits />

              {/* CTA banner */}
              <CreatorCTA />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}

        {view === 'login' && (
          <motion.div
            key="login-page"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col w-full justify-center items-center"
          >
            <Login onNavigate={(targetView) => setView(targetView)} />
          </motion.div>
        )}

        {view === 'register' && (
          <motion.div
            key="register-page"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col w-full justify-center items-center"
          >
            <Register onNavigate={(targetView) => setView(targetView)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

