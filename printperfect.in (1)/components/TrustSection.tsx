import React from 'react';
import { Zap, ShieldCheck, Leaf, Truck } from 'lucide-react';

const TrustSection: React.FC = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-100",
      title: "Fast Turnaround",
      desc: "Same-day printing available on most popular items."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-600" />,
      bg: "bg-purple-100",
      title: "Quality Guarantee",
      desc: "If you're not 100% satisfied, we'll reprint it for free."
    },
    {
      icon: <Leaf className="w-6 h-6 text-green-600" />,
      bg: "bg-green-100",
      title: "Eco-Friendly",
      desc: "Sustainable paper stocks and soy-based inks."
    },
    {
      icon: <Truck className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-100",
      title: "Free Shipping",
      desc: "On all bulk orders over ₹2000 across India."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Why businesses trust PrintPerfect</h2>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100">
                 <div className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mb-6`}>
                    {feature.icon}
                 </div>
                 <h3 className="font-bold text-lg text-slate-900 mb-2">{feature.title}</h3>
                 <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
         </div>
      </div>
    </section>
  );
};

export default TrustSection;