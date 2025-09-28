import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!product.inStock) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable.",
        variant: "destructive"
      });
      return;
    }

    addItem(product, 1);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };


  return (
    <Link to={`/products/${product.id}`} className="block group">
      <div className="relative bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-1 hover:border-blue-200">
        {/* Product Image Container - Reduced height */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <img
            src={`http://localhost/ecommerce/${product.image[0]}`}
            alt={product.name}
            className="w-full h-full object-contain transition-all duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          
          
          {/* Subtle Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Stock Status Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300">
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg font-medium text-sm">
                Out of Stock
              </div>
            </div>
          )}

          {/* Category Badge - Animated */}
          <div className="absolute top-3 left-3 transform transition-all duration-300 group-hover:scale-105">
            <span className="bg-gray-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-medium uppercase tracking-wide">
              {product.category}
            </span>
          </div>

      
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3">
          {/* Product Name - Standalone */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
              {product.name}
            </h3>
          </div>

          {/* Price & Stock Status Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline">
              <span className="text-lg font-bold text-gray-950 transition-colors duration-200 group-hover:text-blue-600">
                ₹{parseFloat(product.price).toFixed(2)}
              </span>
            </div>
            
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
              product.inStock 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Add to Cart Button - Standalone */}
          <div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-all duration-200 ease-out flex items-center justify-center gap-2 ${
                product.inStock
                  ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>
          </div>
        </div>

        {/* Animated Hover Border */}
        <div className="absolute inset-0 rounded-xl border border-blue-300/0 group-hover:border-blue-300/30 transition-all duration-300 pointer-events-none" />
        
        {/* Subtle shine effect on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
      </div>
    </Link>
  );
};

export default ProductCard;