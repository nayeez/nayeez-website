import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-white text-xl font-bold">PrintPerfect.in</h3>
          <p className="text-sm leading-relaxed text-slate-400">
            India's most trusted online printing platform. We combine cutting-edge technology with artisanal quality to deliver perfection, every time.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Customer Care</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-brand-400 transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Track Your Order</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-brand-400 transition-colors">Corporate Printing</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Design Services</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Bulk Orders</a></li>
            <li><a href="#" className="hover:text-brand-400 transition-colors">Reseller Program</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
          <p className="text-sm text-slate-400 mb-4">Subscribe for exclusive offers and design tips.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-brand-500 outline-none text-white placeholder-slate-500" 
            />
            <button className="bg-brand-600 text-white p-2 rounded-lg hover:bg-brand-500 transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2024 PrintPerfect.in. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;