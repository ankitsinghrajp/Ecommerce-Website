import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, X, ShoppingBag, Truck, Shield, ArrowRight, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';

const Cart = () => {
  const { state, updateQuantity, removeItem, clearCart } = useCart();

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(productId);
      toast({
        title: "Item Removed",
        description: "Product has been removed from your cart.",
      });
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId: string, productName: string) => {
    removeItem(productId);
    toast({
      title: "Item Removed",
      description: `${productName} has been removed from your cart.`,
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "Cart Cleared",
      description: "All items have been removed from your cart.",
    });
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="text-center max-w-md mx-auto">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <ShoppingBag className="relative w-16 h-16 text-slate-400 mx-auto mb-6 animate-bounce" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-3">Your cart is empty</h1>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Discover amazing products and start building your perfect collection.
            </p>
            <Link 
              to="/products" 
              className="group inline-flex items-center space-x-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:from-slate-900 hover:to-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = state.total;
  const shipping = state.total >= 50 ? 0 : 9.99;
  const tax = state.total * 0.08;
  const total = subtotal + shipping + tax;
  const itemCount = state.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-200/60">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1">Shopping Cart</h1>
            <p className="text-slate-500 text-sm">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          {state.items.length > 0 && (
            <button
              onClick={handleClearCart}
              className="text-sm text-slate-500 hover:text-red-500 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {state.items.map((item, index) => (
                <div 
                  key={item.product.id} 
                  className="group bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <Link 
                      to={`/products/${item.product.id}`} 
                      className="flex-shrink-0 group/image"
                    >
                      <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl aspect-square w-20 sm:w-24 group-hover:shadow-md transition-shadow duration-300">
                        <img
                          src={`http://localhost/ecommerce/${item.product.image[0]}`}
                          alt={item.product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/5 transition-colors duration-300 rounded-xl"></div>
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 min-w-0 mr-4">
                          <Link
                            to={`/products/${item.product.id}`}
                            className="block text-lg font-semibold text-slate-800 hover:text-slate-600 transition-colors duration-200 leading-snug truncate"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wide font-medium">
                            {item.product.category}
                          </p>
                        </div>
                        
                        <button
                          onClick={() => handleRemoveItem(item.product.id, item.product.name)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                          aria-label="Remove item"
                        >
                          <X className="w-4 h-4" strokeWidth={2} />
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {/* Price */}
                        <div className="text-xl font-bold text-slate-800">
                          ₹{parseFloat(item.product.price).toFixed(2)}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center bg-slate-100 rounded-lg border border-slate-200">
                            <button
                              onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                              className="p-2 hover:bg-slate-200 transition-colors duration-200 text-slate-600 rounded-l-lg"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" strokeWidth={2.5} />
                            </button>
                            <div className="px-4 py-2 text-center font-semibold text-slate-800 min-w-[50px] bg-white border-x border-slate-200">
                              {item.quantity}
                            </div>
                            <button
                              onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                              className="p-2 hover:bg-slate-200 transition-colors duration-200 text-slate-600 rounded-r-lg"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" strokeWidth={2.5} />
                            </button>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <div className="text-lg font-bold text-slate-800">
                              ₹{(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Order Summary</h2>
                
                <div className="space-y-4">
                  {/* Order Details */}
                  <div className="space-y-3 pb-4 border-b border-slate-200/60">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Subtotal</span>
                      <span className="font-semibold text-slate-800">₹{subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
                        <span className="text-slate-600">Shipping</span>
                      </div>
                      <span className={`font-semibold ${shipping === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                        {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Tax</span>
                      <span className="font-semibold text-slate-800">₹{tax.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  {/* Total */}
                  <div className="flex justify-between items-center text-lg py-2">
                    <span className="font-bold text-slate-800">Total</span>
                    <span className="font-bold text-slate-900">₹{total.toFixed(2)}</span>
                  </div>

                  {/* Free Shipping Notice */}
                  {state.total < 50 && (
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-4 mt-4">
                      <div className="flex items-start gap-3">
                        <Truck className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                        <div className="text-sm">
                          <p className="text-slate-700 mb-3">
                            Add <span className="font-bold text-blue-600">${(50 - state.total).toFixed(2)}</span> more for free shipping
                          </p>
                          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-700 ease-out"
                              style={{ width: `${Math.min((state.total / 50) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-4">
                    <Link 
                      to="/checkout" 
                      className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white py-3 px-6 rounded-xl font-semibold hover:from-slate-900 hover:to-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >
                      <span>Checkout</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    
                    <Link 
                      to="/products" 
                      className="w-full flex items-center justify-center py-3 px-6 border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 hover:border-slate-400 transition-all duration-200"
                    >
                      Continue Shopping
                    </Link>
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center justify-center gap-2 text-slate-500 text-sm pt-4 border-t border-slate-200/60">
                    <Shield className="w-4 h-4 text-emerald-500" strokeWidth={1.5} />
                    <span>Secure SSL Checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Cart;