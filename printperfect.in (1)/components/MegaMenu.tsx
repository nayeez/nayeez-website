import React from 'react';
import { ArrowRight, Box, Tag, Image, Coffee } from 'lucide-react';

interface MegaMenuProps {
  isVisible: boolean;
  activeCategory: string | null;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ isVisible, activeCategory }) => {
  if (!isVisible || !activeCategory) return null;

  // Icons mapping for visual interest
  const getIcon = (cat: string) => {
    switch(cat) {
      case 'Products': return <Box className="w-5 h-5" />;
      case 'Apparel': return <Tag className="w-5 h-5" />;
      case 'Marketing': return <Image className="w-5 h-5" />;
      case 'Gifts': return <Coffee className="w-5 h-5" />;
      default: return <Box className="w-5 h-5" />;
    }
  }

  // Mock data mapping
  const menuContent: Record<string, { title: string; items: string[]; promoImage: string; promoTitle: string; promoText: string }> = {
    'Products': {
      title: 'Business Essentials',
      items: ['Business Cards', 'Flyers & Leaflets', 'Stickers & Labels', 'Posters', 'Banners & Signage', 'Booklets', 'Calendars', 'Menus'],
      promoImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400',
      promoTitle: 'Business Cards',
      promoText: 'Make a lasting impression with soft-touch finishes.'
    },
    'Apparel': {
      title: 'Custom Wearables',
      items: ['T-Shirts', 'Polos', 'Hoodies', 'Caps & Hats', 'Corporate Uniforms', 'Tote Bags', 'Aprons'],
      promoImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400',
      promoTitle: 'Summer Collection',
      promoText: 'New lightweight fabrics for your team.'
    },
    'Marketing': {
      title: 'Promotional Materials',
      items: ['Brochures', 'Presentation Folders', 'Letterheads', 'Envelopes', 'Notepads', 'Loyalty Cards'],
      promoImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=400',
      promoTitle: 'Event Kits',
      promoText: 'Everything you need for your next trade show.'
    },
    'Gifts': {
      title: 'Personalized Gifts',
      items: ['Mugs', 'Photo Books', 'Canvas Prints', 'Phone Cases', 'Keychains', 'Puzzles'],
      promoImage: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=400',
      promoTitle: 'Photo Memories',
      promoText: 'Turn your favorite moments into wall art.'
    }
  };

  const content = menuContent[activeCategory];
  if (!content) return null;

  return (
    <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-t border-gray-100 z-40 transform origin-top animate-in fade-in slide-in-from-top-1 duration-200">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 min-h-[320px]">
          
          {/* Main List */}
          <div className="col-span-3 p-8 border-r border-gray-100 bg-white">
            <div className="flex items-center gap-2 mb-6 text-brand-600">
               {getIcon(activeCategory)}
               <h3 className="font-bold text-slate-900 text-lg">{content.title}</h3>
            </div>
            <ul className="space-y-3">
              {content.items.slice(0, 8).map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-600 hover:text-brand-600 hover:pl-2 transition-all block text-[15px]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#" className="mt-8 inline-flex items-center text-brand-600 font-bold text-sm hover:underline group">
              View all {activeCategory} <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          {/* Secondary List / Categories */}
          <div className="col-span-3 p-8 border-r border-gray-100 bg-slate-50/50">
             <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-6">By Industry</h3>
             <ul className="space-y-3">
                {['Real Estate', 'Retail & Hospitality', 'Education', 'Technology', 'Healthcare'].map(ind => (
                   <li key={ind}><a href="#" className="text-slate-600 hover:text-slate-900 text-sm block">{ind}</a></li>
                ))}
             </ul>

             <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-6 mt-8">Services</h3>
             <ul className="space-y-3">
                {['Design Services', 'Mailing Services', 'Same Day Pickup'].map(svc => (
                   <li key={svc}><a href="#" className="text-slate-600 hover:text-slate-900 text-sm block">{svc}</a></li>
                ))}
             </ul>
          </div>

          {/* Featured Promo */}
          <div className="col-span-6 p-2">
            <div className="relative h-full w-full rounded-xl overflow-hidden group">
              <img src={content.promoImage} alt="Promo" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-10">
                 <span className="bg-brand-500 text-white text-xs font-bold px-2 py-1 rounded w-fit mb-3">FEATURED</span>
                 <h4 className="text-white text-3xl font-bold mb-2">{content.promoTitle}</h4>
                 <p className="text-white/90 text-lg mb-6 max-w-md">{content.promoText}</p>
                 <button className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold text-sm self-start hover:bg-brand-50 transition-colors shadow-lg">
                    Shop Collection
                 </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;