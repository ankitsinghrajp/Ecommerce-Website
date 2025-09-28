import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Cpu,
  Printer,
  Box,
  Monitor,
  Sliders,
  Wifi,
  Smartphone,
  Watch,
  Headphones
} from "lucide-react";

// Category icon mapping
const categoryIcons = {
  "Electronics": <Cpu className="h-4 w-4" />,
  "Wearables": <Watch className="h-4 w-4" />,
  "Furniture": <Monitor className="h-4 w-4" />,
  "Accessories": <Headphones className="h-4 w-4" />,
  // Default icon for unknown categories
  "default": <Box className="h-4 w-4" />
};

// Fallback images for categories
const fallbackImages = {
  "Electronics": "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300",
  "Wearables": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
  "Furniture": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300",
  "Accessories": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
  "default": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300"
};

export const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost/ecommerce/api/products/get.php');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success && result.data) {
          // Extract unique categories from products
          const uniqueCategories = [];
          const categoryMap = new Map();
          
          result.data.forEach(product => {
            if (product.category && !categoryMap.has(product.category)) {
              categoryMap.set(product.category, true);
              
              // Find the first product in this category to get an image
              const categoryProduct = result.data.find(p => p.category === product.category);
              const categoryImage = categoryProduct?.image?.[0] || null;
              
              uniqueCategories.push({
                name: product.category,
                image: categoryImage,
                icon: categoryIcons[product.category] || categoryIcons.default
              });
              
              // Stop when we have 6 categories
              if (uniqueCategories.length >= 6) {
                return;
              }
            }
          });
          
          setCategories(uniqueCategories);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Function to get image URL - you might need to adjust the base path
  const getImageUrl = (imagePath) => {
    if (!imagePath) return fallbackImages.default;
    
    // If it's already a full URL, return as is
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    
    // Adjust this path according to your server configuration
    return `http://localhost/ecommerce/images/products/${imagePath}`;
  };

  if (loading) {
    return (
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-heading mb-4">Shop by Category</h2>
            <p className="text-xl text-secondary">Loading categories...</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-300 h-32 rounded-lg mb-2"></div>
                <div className="bg-gray-300 h-4 rounded w-3/4 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-padding bg-surface">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-heading mb-4">Shop by Category</h2>
          <p className="text-red-500">Error loading categories: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-heading mb-4">Shop by Category</h2>
          <p className="text-xl text-secondary">
            Explore our diverse range of product categories.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group"
            >
              <div className="card-elevated overflow-hidden hover:shadow-custom-lg transition-all duration-300 transform group-hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={getImageUrl(category.image)}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = fallbackImages[category.name] || fallbackImages.default;
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-2 right-2 w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center text-lg">
                    {category.icon}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4 text-center">
                  <h3 className="text-heading font-semibold text-sm group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};