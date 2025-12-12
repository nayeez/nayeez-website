import React from 'react';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

const products: Product[] = [
  {
    id: '1',
    name: 'Soft Touch Business Cards',
    category: 'Business Essentials',
    price: 499.00,
    image: 'https://images.unsplash.com/photo-1593015545263-2283e37517c8?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  },
  {
    id: '2',
    name: 'A5 Flyers (Matte Finish)',
    category: 'Marketing',
    price: 1299.00,
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
    rating: 4.8
  },
  {
    id: '3',
    name: 'Premium Cotton T-Shirt',
    category: 'Apparel',
    price: 499.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
    rating: 4.7
  },
  {
    id: '4',
    name: 'Die-Cut Vinyl Stickers',
    category: 'Marketing',
    price: 199.00,
    image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  }
];

const FeaturedProducts: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <span className="text-brand-600 font-bold tracking-wider text-xs uppercase mb-2 block">Our Best Sellers</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Trending Products</h2>
            <p className="text-slate-500 mt-2 max-w-lg">High-quality printing products loved by businesses and creators.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-slate-900 font-bold hover:text-brand-600 transition-colors group">
            View All Products <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative cursor-pointer">
              
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 mb-4 shadow-sm border border-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-sm text-slate-800 border border-gray-100">
                  {product.category}
                </div>

                {/* Hover Action Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent h-1/2">
                  <button className="w-full bg-white text-slate-900 py-3 rounded-xl font-bold shadow-lg hover:bg-brand-50 transition-colors flex items-center justify-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Customize
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors leading-tight mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-yellow-400">
                       <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
                    <span className="text-xs text-slate-400">/ 5.0</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-slate-900 text-lg">₹{product.price}</span>
                  <span className="text-xs text-slate-500 font-medium">starting at</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <div className="mt-10 md:hidden text-center">
           <a href="#" className="inline-flex items-center justify-center w-full px-6 py-3 border border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-gray-50 transition-colors">
            View Full Catalog
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;