import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, Headphones } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import HeroSection from '@/components/sections/heroSection';
import FeaturesSection from '@/components/sections/featuresSection';
import { CategorySection } from '@/components/sections/categorySection';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_ENDPOINT = 'http://localhost/ecommerce/api/featured/get.php';

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(API_ENDPOINT);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setFeaturedProducts(result.data || []);
      } else {
        throw new Error(result.message || 'Failed to fetch featured products');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching featured products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  // If loading, show skeleton
  if (loading) {
    return (
      <div className="space-y-0">
        <HeroSection />
        <FeaturesSection />
        
        {/* Loading skeleton for featured products */}
        <section className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]"></div>
          
          <div className="container-custom relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-heading mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-secondary">
                Loading our handpicked selection...
              </p>
            </div>

            <div className="relative mb-16">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 rounded-2xl"></div>
              
              <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl shadow-blue-500/5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[...Array(4)].map((_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="bg-gray-300 h-64 rounded-xl mb-4"></div>
                      <div className="h-4 bg-gray-300 rounded mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-6 bg-gray-300 rounded w-1/2 mt-2"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CategorySection />
        
        {/* Newsletter Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Subscribe to our newsletter for the latest products and exclusive offers.
            </p>
            <form className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-text-primary bg-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="btn-accent"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  // If error, show error message but still render other sections
  if (error) {
    console.warn('Featured products error:', error);
    // Continue rendering without featured products section
  }

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <HeroSection/>

      {/* Features Section */}
      <FeaturesSection/>

      {/* Featured Products - Only show if we have products */}
      {featuredProducts.length > 0 && (
        <section className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]"></div>
          
          {/* Floating geometric shapes */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 right-10 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-lg animate-bounce"></div>

          <div className="container-custom relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-heading mb-4">
                Featured Products
              </h2>
              
              <p className="text-xl text-secondary">
                Discover our handpicked selection of premium products that combine quality, 
                <span className="font-medium"> style</span>, and 
                <span className="font-medium"> functionality</span>.
              </p>
            </div>

            {/* Products Grid Container with enhanced styling */}
            <div className="relative mb-16">
              {/* Grid background pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 rounded-2xl"></div>
              
              <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl shadow-blue-500/5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {featuredProducts.slice(0, 4).map((product) => (
                    <div key={product.id} className="transform hover:scale-105 transition-all duration-500 hover:z-10 relative">
                      <div className="absolute -top-2 -left-2 z-20">
                        <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          Featured
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center">
              <div className="relative inline-block group">
                {/* Button glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                
                <Link 
                  to="/products" 
                  className="relative inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 hover:from-blue-700 hover:via-purple-700 hover:to-purple-800 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
                >
                  <span className="text-lg">View All Products</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                  
                  {/* Button shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                </Link>
              </div>
              
              <p className="text-slate-500 mt-4 text-sm">
                Explore our complete collection of {featuredProducts.length > 4 ? `${featuredProducts.length}+` : ''} premium products
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Show message if no featured products but no error */}
      {!error && featuredProducts.length === 0 && (
        <section className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="container-custom text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 border border-white/20 shadow-xl">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-12 h-12 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No Featured Products Yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Our featured products section is being prepared. Check back soon for handpicked selections!
              </p>
              <Link 
                to="/products" 
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <span>Browse All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <CategorySection/>

      {/* Newsletter Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Subscribe to our newsletter for the latest products and exclusive offers.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-text-primary bg-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="btn-accent"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;