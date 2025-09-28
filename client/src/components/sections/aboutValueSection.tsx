import React from 'react';
import { Star, Lightbulb, Leaf, Users, Shield, Heart } from 'lucide-react';

const ValuesSection: React.FC = () => {
  const values = [
    {
      icon: Star,
      title: "Quality",
      description: "We never compromise on quality. Every product is carefully selected and tested to meet our high standards.",
      color: "blue",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We constantly seek new and innovative products that bring value and excitement to our customers.",
      color: "purple",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "We're committed to sustainable practices and partnering with environmentally conscious brands.",
      color: "green",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our customers are at the heart of everything we do. Their satisfaction is our top priority.",
      color: "orange",
      gradient: "from-orange-500 to-orange-600"
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "We believe in honest communication and transparency in all our business practices.",
      color: "indigo",
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Heart,
      title: "Community",
      description: "We're building a community of people who appreciate quality and value in their everyday lives.",
      color: "pink",
      gradient: "from-pink-500 to-pink-600"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; hover: string; border: string } } = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', hover: 'hover:bg-blue-100', border: 'border-blue-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', hover: 'hover:bg-purple-100', border: 'border-purple-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', hover: 'hover:bg-green-100', border: 'border-green-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', hover: 'hover:bg-orange-100', border: 'border-orange-200' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', hover: 'hover:bg-indigo-100', border: 'border-indigo-200' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', hover: 'hover:bg-pink-100', border: 'border-pink-200' }
    };
    return colorMap[color];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%236366f1' fill-opacity='0.1'%3E%3Cpath d='m0 40l40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-xl animate-pulse" 
           style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-green-400/20 to-blue-500/20 rounded-full blur-xl animate-pulse" 
           style={{ animationDuration: '6s', animationDelay: '1s' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
         
          
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
            Our
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Values
            </span>
          </h2>
    
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            const colors = getColorClasses(value.color);
            
            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer overflow-hidden`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon Container */}
                <div className="relative z-10 mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bg} ${colors.hover} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <IconComponent className={`w-8 h-8 ${colors.text} transition-colors duration-300`} />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {value.description}
                  </p>
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-br group-hover:${colors.border} transition-all duration-500 pointer-events-none`} />
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              </div>
            );
          })}
        </div>

     
      </div>
    </section>
  );
};

export default ValuesSection;