import React from 'react';
import { Star, Users, Globe, Award, Heart, Zap } from 'lucide-react';

const StorySection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-500 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '6s', animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Story Content */}
          <div className="space-y-8">
            {/* Section Header */}
            <div className="space-y-4">
              
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                Our
                <span className="block bg-gradient-to-r from-yellow-800 to-yellow-700 bg-clip-text text-transparent">
                  Story
                </span>
              </h2>
              
            </div>

            {/* Story Paragraphs with Animation */}
            <div className="space-y-6">
              <div className="group">
                <p className="text-lg text-gray-700 leading-relaxed transition-all duration-300 group-hover:text-gray-900">
                  <span className="font-semibold text-blue-600">ElectroMart</span> was founded in 2019 with a simple vision: to make premium, 
                  high-quality products accessible to everyone. What started as a small 
                  online store has grown into a trusted destination for discerning customers 
                  worldwide.
                </p>
              </div>

              <div className="group">
                <p className="text-lg text-gray-700 leading-relaxed transition-all duration-300 group-hover:text-gray-900">
                  We believe that <span className="font-semibold text-purple-600">quality shouldn't be a luxury</span>. Every product in our 
                  collection is carefully selected for its craftsmanship, durability, 
                  and value. Our team works tirelessly to ensure that each item meets 
                  our rigorous standards.
                </p>
              </div>

              <div className="group">
                <p className="text-lg text-gray-700 leading-relaxed transition-all duration-300 group-hover:text-gray-900">
                  Today, we're proud to serve customers in over <span className="font-bold text-green-600">25 countries</span>, offering 
                  an ever-expanding range of products that combine functionality with style.
                </p>
              </div>
            </div>

          </div>

          {/* Mission Card */}
          <div className="relative">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl transform -rotate-1" />
            
            <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              {/* Mission Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To curate and deliver exceptional products that enhance our customers' 
                  lives while providing an unparalleled shopping experience.
                </p>
              </div>

              {/* Mission Values */}
              <div className="space-y-4">
                <div className="group flex items-center p-4 rounded-xl hover:bg-blue-50 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                    <Star className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Quality First</h4>
                    <p className="text-sm text-gray-600">Premium products, rigorously tested</p>
                  </div>
                </div>

                <div className="group flex items-center p-4 rounded-xl hover:bg-purple-50 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">Customer Focused</h4>
                    <p className="text-sm text-gray-600">Your satisfaction is our priority</p>
                  </div>
                </div>

                <div className="group flex items-center p-4 rounded-xl hover:bg-green-50 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                    <Globe className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-300">Global Reach</h4>
                    <p className="text-sm text-gray-600">Serving customers worldwide</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;