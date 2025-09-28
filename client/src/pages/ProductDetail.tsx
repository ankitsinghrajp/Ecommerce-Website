import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Heart, Truck, Shield, Plus, Minus } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';
import ProductCard from '@/components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE_URL = 'http://localhost/ecommerce/api/products';

  // Fetch product data from API
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/get.php`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
          const products = data.data || [];
          const foundProduct = products.find(p => p.id == id);
          
          if (foundProduct) {
            setProduct(foundProduct);
            
            // Get related products (same category, excluding current product)
            const related = products
              .filter(p => p.id != id && p.category === foundProduct.category)
              .slice(0, 4);
            setRelatedProducts(related);
          } else {
            setError('Product not found');
          }
        } else {
          throw new Error(data.message || 'Failed to fetch products');
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProductData();
    }
  }, [id]);

  // Get product images - use images array if available, fallback to single image
  const getProductImages = () => {
    if (!product) return [];
    if (product.image && Array.isArray(product.image) && product.image.length > 0) {
      return product.image;
    }
    // Fallback to single image if images array doesn't exist
    return product.image ? [product.image] : [];
  };

  const productImages = getProductImages();

  const handleAddToCart = async () => {
    if (!product?.inStock) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable.",
        variant: "destructive"
      });
      return;
    }

    setIsAddingToCart(true);
    
    // Simulate API call with animation
    setTimeout(() => {
      addItem(product, quantity);
      toast({
        title: "Added to Cart",
        description: `${quantity} x ${product.name} added to your cart.`,
      });
      setIsAddingToCart(false);
    }, 800);
  };

  const renderStars = (rating) => {
    const numericRating = parseFloat(rating) || 0;
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 transition-all duration-200 ${
          index < Math.floor(numericRating)
            ? 'text-yellow-400 fill-yellow-400 scale-110'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center p-8 bg-white rounded-3xl shadow-2xl max-w-md mx-auto">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-600 rounded-full mx-auto mb-6 flex items-center justify-center">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The product you\'re looking for doesn\'t exist.'}</p>
          <button 
            onClick={() => navigate('/products')} 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-pink-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        {/* Enhanced Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="group flex items-center space-x-3 text-gray-600 hover:text-blue-600 mb-12 transition-all duration-300 transform hover:translate-x-1"
        >
          <div className="p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:bg-blue-50">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg">Back</span>
        </button>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
          {/* Product Image Section */}
          <div className="relative">
            <div className="sticky top-8">
              {/* Main Image */}
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-2xl transform hover:scale-105 transition-all duration-700 group mb-6">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 group-hover:from-blue-500/10 group-hover:to-purple-600/10 transition-all duration-500"></div>
                
                {productImages.length > 0 ? (
                  <img
                    src={`http://localhost/ecommerce/${productImages[selectedImageIndex]}`}
                    alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                    className={`w-full h-full rounded-md object-contain p-12 transition-all duration-700 ${
                      isImageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                    }`}
                    onLoad={() => setIsImageLoaded(true)}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/500x500?text=Image+Not+Found';
                      setIsImageLoaded(true);
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p>No Image Available</p>
                    </div>
                  </div>
                )}
                
                {/* Loading spinner */}
                {!isImageLoaded && productImages.length > 0 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
          
                {/* Stock indicator */}
                {product.inStock ? (
                  <div className="absolute top-6 left-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    ✓ In Stock
                  </div>
                ) : (
                  <div className="absolute top-6 left-6 bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Out of Stock
                  </div>
                )}

                {/* Image counter */}
                {productImages.length > 1 && (
                  <div className="absolute bottom-6 right-6 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    {selectedImageIndex + 1} / {productImages.length}
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-5 gap-3">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedImageIndex(index);
                        setIsImageLoaded(false);
                      }}
                      className={`relative aspect-square overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 transform hover:scale-105 ${
                        selectedImageIndex === index 
                          ? 'ring-4 ring-blue-500 ring-offset-2 scale-105' 
                          : 'hover:shadow-lg'
                      }`}
                    >
                      <img
                        src={`http://localhost/ecommerce/${image}`}
                        alt={`${product.name} - Thumbnail ${index + 1}`}
                        className="w-full h-full object-contain p-2"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/100x100?text=Image';
                        }}
                      />
                      {/* Active indicator */}
                      {selectedImageIndex === index && (
                        <div className="absolute inset-0 bg-blue-500/20 rounded-xl"></div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-4 animate-fadeInUp">
            {/* Category Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 via-purple-50 to-pink-100 rounded-full border border-blue-200/50 shadow-sm">
              <span className="text-sm font-bold text-blue-800 uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            {/* Product Title & Rating */}
            <div className="space-y-6">
              <h1 className="text-3xl font-black text-gray-800 leading-tight bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600 bg-clip-text">
                {product.name}
              </h1>
              
              {/* Enhanced Rating Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-2">
                  {renderStars(product.rating)}
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-gray-800">{parseFloat(product.rating || 0).toFixed(1)}</span>
                  <span className="text-gray-500 text-lg">({(product.reviews || 0).toLocaleString()} reviews)</span>
                </div>
              </div>
            </div>

            {/* Animated Price */}
            <div className="relative inline-block">
              <div className="text-2xl font-black bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                ₹{parseFloat(product.price || 0).toFixed(2)}
              </div>
            </div>

            {/* Enhanced Description */}
            <div className="relative p-4 backdrop-blur-sm  transition-all duration-500">
              <p className="text-md text-gray-700 leading-relaxed font-medium">
                {product.description}
              </p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-3 p-1 backdrop-blur-sm rounded-2xl">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-600 rounded-full "></div>
                  <span className="text-green-600 font-bold text-lg">In Stock - Ready to Ship</span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full "></div>
                  <span className="text-red-600 font-bold text-lg">Currently Out of Stock</span>
                </>
              )}
            </div>

            {/* Enhanced Quantity & Actions */}
            <div className="space-y-8 p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <label className="text-2xl font-bold text-gray-800">Quantity</label>
                <div className="flex items-center bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={!product.inStock}
                    className="p-4 hover:bg-gray-200 transition-colors disabled:opacity-50 hover:scale-105 transform duration-200"
                  >
                    <Minus className="w-6 h-6" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 text-center text-2xl font-bold bg-transparent border-0 focus:outline-none"
                    disabled={!product.inStock}
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={!product.inStock}
                    className="p-4 hover:bg-gray-200 transition-colors disabled:opacity-50 hover:scale-105 transform duration-200"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1  gap-6">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isAddingToCart}
                  className="relative group bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white p-6 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center justify-center space-x-3">
                    {isAddingToCart ? (
                      <>
                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Adding...</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-7 h-7" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Related Products */}
        {relatedProducts.length > 0 && (
          <section className="relative mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-gray-800 mb-1">You Might Also Like</h2>
              <div className="mt-1 text-md text-gray-600">Discover more amazing products</div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <div 
                  key={relatedProduct.id} 
                  className="transform hover:scale-105 transition-all duration-500 animate-fadeInUp"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;