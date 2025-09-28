import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Users, Target, Globe, Star } from 'lucide-react';

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState({});
  const sectionRef = useRef();

  const stats = [
    { icon: TrendingUp, value: 150, label: 'Growth Rate %', suffix: '%' },
    { icon: Users, value: 50000, label: 'Active Users', suffix: '+' },
    { icon: Globe, value: 25, label: 'Countries Served', suffix: '' },
    { icon: Target, value: 98, label: 'Success Rate', suffix: '%' }
  ];

  // Counter animation function
  const animateValue = (start, end, duration, callback) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * (end - start) + start);
      callback(currentValue);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  // Intersection Observer for triggering animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // Animate each stat value
          stats.forEach((stat, index) => {
            setTimeout(() => {
              animateValue(0, stat.value, 2000, (value) => {
                setAnimatedValues(prev => ({
                  ...prev,
                  [index]: value
                }));
              });
            }, index * 200);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden"
    >
     

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
    

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label, suffix }, index) => (
            <div 
              key={label} 
              className={`group relative transform transition-all duration-700 delay-${index * 100} ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              {/* Card container with glassmorphism effect */}
              <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                
                {/* Gradient border on hover */}

                
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110">
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                </div>

                {/* Animated value */}
                <div className="mb-4">
                  <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                    {(animatedValues[index] || 0).toLocaleString()}{suffix}
                  </span>
                </div>

                {/* Label */}
                <div className="text-slate-600 font-medium text-lg">
                  {label}
                </div>

                {/* Progress indicator */}
                <div className="mt-4 h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-2000 delay-${index * 200} ${
                      isVisible ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>

            
              </div>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default StatsSection;