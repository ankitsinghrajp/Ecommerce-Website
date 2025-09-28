import React from 'react';

const ContactHeroSection: React.FC = () => {
  return (
    <section className="relative h-[60vh]  flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590548908526-b3a07c3400ce?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Modern retail store interior"
          className="w-full h-[60vh] object-cover transform scale-105 transition-transform duration-700 ease-out"
        />
        {/* Gradient Overlays for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse" 
             style={{ animationDelay: '0s', animationDuration: '3s' }} />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/30 rounded-full animate-pulse" 
             style={{ animationDelay: '1s', animationDuration: '4s' }} />
        <div className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse" 
             style={{ animationDelay: '2s', animationDuration: '5s' }} />
      </div>

      {/* Content Container */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading with Animation */}
          <div className="mb-8 transform transition-all duration-1000 ease-out">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              <span className="inline-block transform transition-transform duration-700 hover:scale-105">
                Contact
              </span>
              <span className="inline-block ml-4 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent transform transition-transform duration-700 delay-200 hover:scale-105">
                Us
              </span>
            </h1>
          </div>

          {/* Description with Staggered Animation */}
          <div className="space-y-6 transform transition-all duration-1000 delay-300 ease-out">
            <p className="text-lg sm:text-xl lg:text-2xl text-white/95 leading-relaxed font-light max-w-3xl mx-auto">
             Have a question or need assistance? 
              <span className="font-semibold text-yellow-400 mx-2">We're here to help.</span>
               Get in touch with our friendly customer service team.
            </p>
       
          </div>
        </div>
      </div>

      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>
    </section>
  );
};

export default ContactHeroSection;