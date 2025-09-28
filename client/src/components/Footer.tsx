import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavigation = (path) => {
    console.log('Navigating to:', path);
  };

  const handleSocialClick = (platform) => {
    console.log('Opening:', platform);
  };

  return (
    <div className="">
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="space-y-6">

              {/* Company Logo */}
              <Link to={'/'}>
              <div className="flex items-center space-x-3 group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">ElectroMart</span>
              </div>
              </Link>
              <p className="text-gray-300 text-base leading-relaxed max-w-sm">
                Your destination for premium products and exceptional quality. 
                We curate the finest items to enhance your lifestyle.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Facebook, name: 'Facebook', color: 'hover:text-blue-400' },
                  { icon: Twitter, name: 'Twitter', color: 'hover:text-sky-400' },
                  { icon: Instagram, name: 'Instagram', color: 'hover:text-pink-400' },
                  { icon: Linkedin, name: 'LinkedIn', color: 'hover:text-blue-500' }
                ].map(({ icon: Icon, name, color }) => (
                  <button
                    key={name}
                    onClick={() => handleSocialClick(name)}
                    className={`p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 text-gray-400 ${color} backdrop-blur-sm hover:scale-110 hover:rotate-6`}
                    aria-label={name}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6 relative">
                Quick Links
              </h3>
              <div className="">
                  <Link to="/">
                    <button
                      className="text-gray-300 my-4 hover:text-white transition-all duration-300 text-base group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 mr-0 group-hover:mr-3"></span>
                      Home
                    </button>
                  </Link>
                  <Link to="/products">
                    <button
                      className="text-gray-300 my-4 hover:text-white transition-all duration-300 text-base group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 mr-0 group-hover:mr-3"></span>
                      Products
                    </button>
                  </Link>
                  <Link to="/about">
                    <button
                      className="text-gray-300 my-4 hover:text-white transition-all duration-300 text-base group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 mr-0 group-hover:mr-3"></span>
                      About Us
                    </button>
                  </Link>
                  <Link to="/contact">
                    <button
                      className="text-gray-300 my-4 hover:text-white transition-all duration-300 text-base group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 mr-0 group-hover:mr-3"></span>
                      Contact Us
                    </button>
                  </Link>

              </div>
            </div>

            {/* Customer Service */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6 relative">
                Customer Service
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'My Orders', path: '/orders' },
                  { name: 'Track Order', path: '/track' },
                  { name: 'Returns & Refunds', path: '/returns' },
                  { name: 'FAQ', path: '/faq' }
                ].map(({ name, path }) => (
                  <Link key={name} to={path}>
                    <button
                      onClick={() => handleNavigation(path)}
                      className="text-gray-300 my-4 hover:text-white transition-all duration-300 text-base group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 mr-0 group-hover:mr-3"></span>
                      {name}
                    </button>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6 relative">
                Contact Us
              </h3>
              <div className="space-y-5">
                <div className="flex items-center space-x-4 group">
                  <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-all duration-300">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:electromart@hotmail.com" className="text-white hover:text-blue-400 transition-colors">
                      electromart@hotmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="p-2 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-all duration-300">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a href="tel:+912233422334" className="text-white hover:text-green-400 transition-colors">
                      +91 22334 22334
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4 group">
                  <div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-all duration-300 mt-1">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Address</p>
                    <p className="text-white">
                      123 New Street<br />
                      Noida, Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-gray-700/50 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <p className="text-gray-400 text-base">
                © {currentYear} ElectroMart. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center md:justify-end gap-8">
                {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavigation(`/${item.toLowerCase().replace(/\s+/g, '-')}`)}
                    className="text-gray-400 hover:text-white transition-all duration-300 text-base relative group"
                  >
                    {item}
                   
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;