import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Truck, Shield, Lock, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';

const Checkout = () => {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    
    // Payment Information
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    
    // UPI Details
    upiId: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      toast({
        title: "Order Placed Successfully!",
        description: "Thank you for your purchase. You'll receive a confirmation email shortly.",
      });
      navigate('/orders');
    }, 2000);
  };

  const subtotal = state.total;
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <ShoppingBag className="relative w-16 h-16 text-slate-400 mx-auto mb-6 animate-bounce" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">Your cart is empty</h1>
            <p className="text-slate-600 mb-8">Add some products to your cart before checkout.</p>
            <button 
              onClick={() => navigate('/products')} 
              className="group inline-flex items-center space-x-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:from-slate-900 hover:to-black transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-800 mb-2">Secure Checkout</h1>
          <div className="flex items-center gap-2 text-slate-600">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span className="text-sm">SSL encrypted and secure</span>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg animate-fadeInUp">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                <h2 className="text-xl font-bold text-slate-800">Shipping Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="Enter your first name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="Enter your last name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="+91 (555) 123-4567"
                  />
                </div>
                
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">Address *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="123 Main Street, Delhi"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="Mumbai"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="Maharashtra"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    required
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    placeholder="400001"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium text-sm">Country *</label>
                  <select
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                  >
                    <option value="India">India</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                <h2 className="text-xl font-bold text-slate-800">Payment Method</h2>
              </div>
              
              {/* Payment Method Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <label className={`group cursor-pointer p-4 border-2 rounded-xl transition-all duration-200 hover:shadow-md ${
                  formData.paymentMethod === 'card' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-slate-200 hover:border-blue-300 bg-white/50'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex flex-col items-center space-y-2 text-center">
                    <CreditCard className={`w-6 h-6 ${formData.paymentMethod === 'card' ? 'text-blue-600' : 'text-slate-500'}`} />
                    <span className="font-medium text-sm">Credit Card</span>
                  </div>
                </label>
                
                <label className={`group cursor-pointer p-4 border-2 rounded-xl transition-all duration-200 hover:shadow-md ${
                  formData.paymentMethod === 'upi' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-slate-200 hover:border-blue-300 bg-white/50'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex flex-col items-center space-y-2 text-center">
                    <Smartphone className={`w-6 h-6 ${formData.paymentMethod === 'upi' ? 'text-blue-600' : 'text-slate-500'}`} />
                    <span className="font-medium text-sm">UPI</span>
                  </div>
                </label>
                
                <label className={`group cursor-pointer p-4 border-2 rounded-xl transition-all duration-200 hover:shadow-md ${
                  formData.paymentMethod === 'cod' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-slate-200 hover:border-blue-300 bg-white/50'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex flex-col items-center space-y-2 text-center">
                    <Truck className={`w-6 h-6 ${formData.paymentMethod === 'cod' ? 'text-blue-600' : 'text-slate-500'}`} />
                    <span className="font-medium text-sm">Cash on Delivery</span>
                  </div>
                </label>
              </div>

              {/* Card Payment Fields */}
              {formData.paymentMethod === 'card' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-slate-700 font-medium text-sm">Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      required={formData.paymentMethod === 'card'}
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-slate-700 font-medium text-sm">Expiry Date *</label>
                    <input
                      type="text"
                      name="expiryDate"
                      required={formData.paymentMethod === 'card'}
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-slate-700 font-medium text-sm">CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      required={formData.paymentMethod === 'card'}
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    />
                  </div>
                  
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-slate-700 font-medium text-sm">Name on Card *</label>
                    <input
                      type="text"
                      name="cardName"
                      required={formData.paymentMethod === 'card'}
                      placeholder="John Doe"
                      value={formData.cardName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    />
                  </div>
                </div>
              )}

              {/* UPI Payment Fields */}
              {formData.paymentMethod === 'upi' && (
                <div className="animate-fadeIn">
                  <div className="space-y-2">
                    <label className="block text-slate-700 font-medium text-sm">UPI ID *</label>
                    <input
                      type="text"
                      name="upiId"
                      required={formData.paymentMethod === 'upi'}
                      placeholder="example@upi"
                      value={formData.upiId}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                    />
                  </div>
                </div>
              )}

              {/* COD Message */}
              {formData.paymentMethod === 'cod' && (
                <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 p-4 rounded-xl animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-amber-800 font-medium text-sm">
                        Cash on Delivery - Pay when your order arrives
                      </p>
                      <p className="text-amber-600 text-xs mt-1">
                        Please have exact change ready for the delivery person.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg animate-fadeInUp" style={{ animationDelay: '400ms' }}>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Order Summary</h2>
                
                {/* Order Items */}
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {state.items.map((item) => (
                    <div key={item.product.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="relative">
                        <img
                          src={`http://localhost/ecommerce/${item.product.image}`}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="absolute -top-2 -right-2 bg-slate-800 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-800 font-medium text-sm truncate">
                          {item.product.name}
                        </p>
                        <p className="text-slate-500 text-xs">₹{parseFloat(item.product.price).toFixed(2)} each</p>
                      </div>
                      <p className="text-slate-800 font-semibold text-sm">
                        ₹{(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
                
                <hr className="border-slate-200 mb-4" />
                
                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-slate-600">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      <span>Shipping</span>
                    </div>
                    <span className={shipping === 0 ? 'text-emerald-600 font-medium' : ''}>
                      {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-slate-600">
                    <span>Tax</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  
                  <hr className="border-slate-200" />
                  
                  <div className="flex justify-between text-slate-800 text-lg font-bold">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isProcessing}
                  className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white py-4 px-6 rounded-xl font-semibold hover:from-slate-900 hover:to-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Place Order</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                
                <div className="flex items-center justify-center gap-2 text-slate-500 text-xs text-center mt-4">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Checkout;