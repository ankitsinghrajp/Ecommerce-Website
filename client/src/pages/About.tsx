import React from 'react';
import { Star, Users, Award, Globe } from 'lucide-react';
import AboutHeroSection from '@/components/sections/aboutHeroSection';
import StorySection from '@/components/sections/aboutStorySection';
import ValuesSection from '@/components/sections/aboutValueSection';
import StatsSection from '@/components/sections/statsSection';

const About = () => {
  const stats = [
    { icon: Users, value: '50,000+', label: 'Happy Customers' },
    { icon: Award, value: '5+ Years', label: 'Of Excellence' },
    { icon: Star, value: '4.8/5', label: 'Customer Rating' },
    { icon: Globe, value: '25+', label: 'Countries Served' },
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
     <AboutHeroSection/>
      {/* Stats Section */}
     <StatsSection/>

      {/* Story Section */}
    <StorySection/>

      {/* Values Section */}
      <ValuesSection/>
    </div>
  );
};

export default About;