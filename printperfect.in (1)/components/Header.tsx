import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, X, ChevronDown, Sparkles, Phone } from 'lucide-react';
import TopBar from './TopBar';
import MegaMenu from './MegaMenu';
import AIDesignModal from './AIDesignModal';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories = ['Products', 'Apparel', 'Marketing', 'Gifts'];

  return (
    <>
      <div className="relative z-50 flex flex-col">
        {/* Row 0: Utility Bar */}
        <div className="bg-slate-900 text-slate-300 text-[11px] py-1.5 px-4 hidden md:block">
          <div className="max-w-[1400px] mx-auto flex justify-between items-center">
             <span>Premium Printing for Businesses & Individuals</span>
             <div className="flex gap-4">
                <a href="#" className="hover:text-white">Support</a>
                <a href="#" className="hover:text-white">Order Status</a>
             </div>
          </div>
        </div>

        {/* Row 1: Main Branding & Search (White Background) */}
        <div className="bg-white py-4 border-b border-gray-100 relative z-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between gap-4 md:gap-8">
              
              {/* Logo */}
              <div className="flex items-center gap-4 min-w-fit">
                <button 
                  className="lg:hidden p-2 -ml-2 text-slate-600"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  <Menu className="w-6 h-6" />
                </button>
                
                <a href="/" className="flex items-center group">
                  <div className="relative w-8 h-8 mr-2">
                     <div className="absolute top-0 left-0 w-4 h-4 bg-cmyk-c rounded-full mix-blend-multiply opacity-90"></div>
                     <div className="absolute top-0 right-0 w-4 h-4 bg-cmyk-m rounded-full mix-blend-multiply opacity-90"></div>
                     <div className="absolute bottom-0 left-0 w-4 h-4 bg-cmyk-y rounded-full mix-blend-multiply opacity-90"></div>
                     <div className="absolute bottom-0 right-0 w-4 h-4 bg-cmyk-k rounded-full mix-blend-multiply opacity-90"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl md:text-2xl font-bold text-slate-900 leading-none tracking-tight">
                      Print<span className="text-brand-600">Perfect</span>
                      <span className="text-brand-600 text-xs align-top">.in</span>
                    </span>
                  </div>
                </a>
              </div>

              {/* Central Search Bar (Desktop) */}
              <div className="flex-1 max-w-3xl hidden md:block">
                <div className="relative flex items-center w-full">
                  <div className="absolute left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Search for business cards, banners, mugs..." 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-l-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-slate-400"
                  />
                  <button className="bg-brand-600 text-white px-6 py-3 rounded-r-lg hover:bg-brand-700 font-medium text-sm transition-colors border border-transparent border-l-0">
                    Search
                  </button>
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2 md:gap-6 min-w-fit">
                {/* Contact - Desktop Only */}
                <div className="hidden xl:flex flex-col items-end mr-2">
                   <span className="text-[10px] text-slate-400 uppercase tracking-wide font-bold">Need Help?</span>
                   <a href="tel:+919876543210" className="text-sm font-bold text-slate-700 hover:text-brand-600 flex items-center gap-1">
                     <Phone className="w-3 h-3" /> 987-654-3210
                   </a>
                </div>

                <div className="h-8 w-px bg-slate-100 hidden xl:block"></div>

                <button className="hidden sm:flex flex-col items-center group">
                   <div className="p-2 text-slate-600 group-hover:text-brand-600 group-hover:bg-brand-50 rounded-full transition-colors">
                      <User className="w-5 h-5" />
                   </div>
                   <span className="text-[10px] text-slate-500 font-medium mt-0.5 group-hover:text-brand-600">Sign In</span>
                </button>

                <button className="hidden sm:flex flex-col items-center group relative">
                   <div className="p-2 text-slate-600 group-hover:text-brand-600 group-hover:bg-brand-50 rounded-full transition-colors relative">
                      <ShoppingCart className="w-5 h-5" />
                      <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-brand-600 rounded-full border-2 border-white">2</span>
                   </div>
                   <span className="text-[10px] text-slate-500 font-medium mt-0.5 group-hover:text-brand-600">Cart</span>
                </button>
              </div>
            </div>

            {/* Mobile Search Bar (Visible only on mobile) */}
            <div className="mt-4 md:hidden">
              <div className="relative flex items-center w-full">
                <div className="absolute left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Navigation (Sticky) */}
        <div className={`bg-white border-b border-gray-100 transition-all duration-300 ${scrolled ? 'fixed top-0 left-0 w-full shadow-md py-0' : 'relative py-0'} z-10`}>
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between h-12">
              
              {/* Desktop Nav Links */}
              <div className="hidden lg:flex items-center h-full space-x-1">
                <button 
                  className="flex items-center gap-2 text-sm font-bold text-slate-900 px-4 py-2 bg-gray-50 rounded-md mr-4 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMobileMenuOpen(true)}
                >
                  <Menu className="w-4 h-4" /> All Categories
                </button>

                {navCategories.map((cat) => (
                  <div 
                    key={cat}
                    className="relative group h-full flex items-center"
                    onMouseEnter={() => setActiveCategory(cat)}
                    onMouseLeave={() => setActiveCategory(null)}
                  >
                    <button className={`flex items-center text-sm font-medium px-4 py-1.5 rounded-full transition-colors ${activeCategory === cat ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'}`}>
                      {cat} <ChevronDown className={`w-3 h-3 ml-1 transition-transform duration-200 ${activeCategory === cat ? 'rotate-180' : ''}`} />
                    </button>
                    {/* Invisible bridge for hover */}
                    <div className="absolute top-full left-0 w-full h-4 bg-transparent"></div>
                  </div>
                ))}
                
                <div className="w-px h-6 bg-gray-200 mx-2"></div>
                
                <a href="#" className="text-sm font-medium text-slate-600 hover:text-brand-600 px-4 py-2">Design Services</a>
              </div>

              {/* AI Assistant - Always Visible in Nav Bar */}
              <button 
                onClick={() => setIsAIModalOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-indigo-600 text-white px-4 py-1.5 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition-all group ml-auto lg:ml-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 group-hover:rotate-12 transition-transform" />
                <span className="text-xs font-bold tracking-wide">AI Designer</span>
              </button>
            </div>
          </div>

          {/* Mega Menu Dropdown Container */}
          <div 
            className="absolute top-full left-0 w-full"
            onMouseEnter={() => activeCategory && setActiveCategory(activeCategory)}
            onMouseLeave={() => setActiveCategory(null)}
          >
             <MegaMenu isVisible={!!activeCategory} activeCategory={activeCategory} />
          </div>
        </div>
      </div>

      {/* Spacing for fixed header when scrolled */}
      {scrolled && <div className="h-12 hidden lg:block"></div>}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex lg:hidden">
           <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
           <div className="relative w-[80%] max-w-sm bg-white h-full shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-left duration-300">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                 <span className="font-bold text-lg text-slate-800">Menu</span>
                 <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                    <X className="w-5 h-5" />
                 </button>
              </div>
              
              <div className="p-4 space-y-6">
                <div className="relative">
                   <input type="text" placeholder="Search products..." className="w-full p-3 pl-10 bg-gray-50 rounded-lg border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none" />
                   <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Categories</h3>
                  {navCategories.map(cat => (
                    <button key={cat} className="w-full text-left p-3 font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg flex justify-between items-center transition-colors">
                      {cat} <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400" />
                    </button>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-1">
                   <button className="w-full text-left p-3 font-medium text-slate-700 hover:bg-gray-50 rounded-lg">Design Services</button>
                   <button className="w-full text-left p-3 font-medium text-slate-700 hover:bg-gray-50 rounded-lg">My Account</button>
                   <button className="w-full text-left p-3 font-medium text-slate-700 hover:bg-gray-50 rounded-lg">Track Order</button>
                </div>
              </div>
              
              <div className="mt-auto p-4 bg-gray-50 border-t border-gray-100">
                 <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAIModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white p-3 rounded-xl shadow-lg"
                 >
                   <Sparkles className="w-4 h-4 text-yellow-400" /> Ask AI Assistant
                 </button>
              </div>
           </div>
        </div>
      )}
      
      <AIDesignModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
    </>
  );
};

export default Header;