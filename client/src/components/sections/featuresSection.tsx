import React, { useState } from 'react';
import { Truck, Shield, Star, Headphones, Zap, Award, Clock, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free shipping on orders over ₹50",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: Shield,
      title: "Secure Shopping",
      description: "Your privacy is our top priority.",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "Carefully curated products from trusted brands.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Expert support whenever you need it.",
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50"
    },

  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
  

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
  

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index} 
                className="group relative"
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 100}ms both`
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background Card */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} rounded-3xl transform transition-all duration-500 ${
                  hoveredIndex === index ? 'scale-105 rotate-2' : 'scale-100 rotate-0'
                } opacity-60`}></div>
                
                {/* Main Card */}
                <div className="relative bg-white/80 backdrop-blur-sm border border-white/40 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 text-center group">
                  {/* Icon Container */}
                  <div className={`relative w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 ${
                    hoveredIndex === index ? '' : ''
                  }`}>
                    <IconComponent className="w-10 h-10 text-white" strokeWidth={1.5} />
                    
                    {/* Animated Ring */}
                    <div className={`absolute inset-0 rounded-2xl border-2 border-white/30 transition-all duration-500 ${
                      hoveredIndex === index ? '' : ''
                    }`}></div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-slate-900 text-xl font-bold mb-4 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-600 text-base leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {feature.description}
                  </p>
                  
                  {/* Hover Overlay Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  

                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;