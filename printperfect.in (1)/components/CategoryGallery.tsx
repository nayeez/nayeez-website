import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const CategoryGallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
          <div>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Shop by Category</h2>
             <p className="text-slate-500">Everything you need to build your brand.</p>
          </div>
          <a href="#" className="hidden md:block font-bold text-brand-600 hover:text-brand-700 hover:underline">View All Categories</a>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 h-auto md:h-[600px]">
          
          {/* Item 1: Business Stationery (Large, vertical on desktop) */}
          <div className="group relative col-span-1 md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1662579893086-53842186985a?q=80&w=1200&auto=format&fit=crop" 
              alt="Business Stationery" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
               <div className="flex justify-between items-end">
                 <div>
                    <span className="text-brand-300 font-bold text-xs uppercase tracking-wider mb-2 block">Essential</span>
                    <h3 className="text-white text-3xl font-bold mb-2">Business Stationery</h3>
                    <p className="text-slate-300 text-sm max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      Premium cards, letterheads, and envelopes that leave a lasting mark.
                    </p>
                 </div>
                 <div className="bg-white text-slate-900 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                    <ArrowUpRight className="w-5 h-5" />
                 </div>
               </div>
            </div>
          </div>

          {/* Item 2: Corporate Gifting (Wide on top right) */}
          <div className="group relative col-span-1 md:col-span-2 md:row-span-1 rounded-3xl overflow-hidden cursor-pointer min-h-[250px]">
            <img 
              src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=800&auto=format&fit=crop" 
              alt="Corporate Gifting" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
            <div className="absolute top-0 left-0 p-8">
               <h3 className="text-white text-2xl font-bold">Corporate Gifting</h3>
               <p className="text-white/90 text-sm mt-1">Leave an impression.</p>
            </div>
            <div className="absolute bottom-6 right-6">
                <span className="inline-flex items-center gap-2 bg-white/90 backdrop-blur text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                   Explore Gifts <ArrowUpRight className="w-4 h-4" />
                </span>
            </div>
          </div>

          {/* Item 3: Apparel (Square bottom right) */}
          <div className="group relative col-span-1 md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden cursor-pointer min-h-[250px]">
             <img 
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop" 
              alt="Custom Apparel" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
               <h3 className="text-white text-xl font-bold">Apparel</h3>
            </div>
          </div>

          {/* Item 4: Marketing Materials (Square bottom right) */}
          <div className="group relative col-span-1 md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden cursor-pointer min-h-[250px] bg-slate-100 border border-slate-200">
             <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div>
                   <h3 className="text-slate-900 text-xl font-bold">Marketing Materials</h3>
                   <p className="text-slate-500 text-sm mt-2">Flyers, banners, and signage.</p>
                </div>
                <div className="self-end">
                   <img 
                     src="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=400&auto=format&fit=crop" 
                     alt="Flyers" 
                     className="w-32 h-32 object-cover rounded-xl shadow-md rotate-[-6deg] group-hover:rotate-0 transition-transform duration-300"
                   />
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CategoryGallery;