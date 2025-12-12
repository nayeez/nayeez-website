import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGallery from './components/CategoryGallery';
import FeaturedProducts from './components/FeaturedProducts';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <CategoryGallery />
        <FeaturedProducts />
        <TrustSection />
        
        {/* Newsletter / CTA Section */}
        <section className="py-24 bg-slate-900 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500 rounded-full blur-[100px]"></div>
             <div className="absolute left-0 bottom-0 w-96 h-96 bg-purple-500 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to print your masterpiece?</h2>
             <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
               Join over 2,000 businesses who use PrintPerfect for their marketing materials. 
               Get 20% off your first order today.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button className="px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-500 transition-all shadow-lg shadow-brand-900/20">
                 Get Started Now
               </button>
               <button className="px-8 py-4 bg-transparent border border-slate-600 text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                 Request Sample Kit
               </button>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;