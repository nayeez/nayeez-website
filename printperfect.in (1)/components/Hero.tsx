import React from 'react';
import { ArrowRight, Star, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-10 pb-20">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-brand-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Ready for Next-Day Delivery</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Print anything, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600">
                Perfectly.
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              From premium business cards to custom apparel, we bring your designs to life with museum-quality printing and smart design tools.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2">
                Start Designing <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                Browse Products
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-slate-500 font-medium">
               <div className="flex items-center gap-2">
                 <CheckCircle className="w-4 h-4 text-green-500" /> No hidden fees
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle className="w-4 h-4 text-green-500" /> Free design check
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle className="w-4 h-4 text-green-500" /> 100% Satisfaction
               </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <div className="flex -space-x-3">
                 <img src="https://picsum.photos/40/40?random=10" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                 <img src="https://picsum.photos/40/40?random=11" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                 <img src="https://picsum.photos/40/40?random=12" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">+2k</div>
              </div>
              <div>
                <div className="flex text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs text-slate-500">Trusted by 2,000+ businesses</p>
              </div>
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-purple-600/20 rounded-3xl transform rotate-3"></div>
             <img 
               src="https://images.unsplash.com/photo-1562564055-71e051d33c19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
               alt="Print Shop Workspace" 
               className="relative rounded-3xl shadow-2xl w-full object-cover h-[500px] transform transition-transform hover:-translate-y-2 duration-500"
             />
             
             {/* Floating UI Card - Glassmorphism */}
             <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 w-64">
                <div className="flex items-start gap-3">
                   <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                   </div>
                   <div>
                      <p className="font-bold text-slate-800">Quality Check</p>
                      <p className="text-xs text-slate-500 mt-1">Every pixel inspected by AI before printing starts.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;