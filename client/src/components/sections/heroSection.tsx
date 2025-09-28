import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const HeroSection = () => {
  // Using a placeholder image for demo - replace with your heroBanner
  const heroBanner = "https://images.unsplash.com/photo-1678057832673-fbcc3ade9d80?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-slate-950/70"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6 lg:px-12">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light leading-tight mb-6">
          From Sensors to Systems,
          <span className="block font-medium text-amber-400">
            We’ve Got You Covered.
          </span>
        </h1>
        
        <p className="text-xl lg:text-2xl max-w-3xl mx-auto text-white/90 mb-10 font-light leading-relaxed">
          “Explore a wide range of components – from microcontrollers and sensors to power devices and tools – everything you need to build, innovate, and succeed.”
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={'/products'}>
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-8 py-4 rounded-lg transition-colors duration-200 inline-flex items-center justify-center space-x-2">
            <span>Shop Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          </Link>
          <Link to={'/about'}>
          <button className="border border-white/40 text-white hover:bg-white hover:text-slate-900 font-medium px-8 py-4 rounded-lg transition-colors duration-200">
            Learn More
          </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;