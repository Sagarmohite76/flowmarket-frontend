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

function App() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-[#94a3b8] flex flex-col relative bg-grid-pattern">
      {/* Top sticky nav */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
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
    </div>
  );
}

export default App;
