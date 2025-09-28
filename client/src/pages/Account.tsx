import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Key, Package, Heart, Eye, EyeOff, Shield, Bell, CreditCard, Settings } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [profileData, setProfileData] = useState({
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'rahul@example.com',
    phone: '49983 57678',
    address: '123 Main Street',
    city: 'Jaipur',
    state: 'Rajasthan',
    zipCode: '300001'
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    toast({
      title: "Welcome back!",
      description: "You have successfully logged in.",
    });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match.",
        variant: "destructive"
      });
      return;
    }
    setIsLoggedIn(true);
    toast({
      title: "Account Created!",
      description: "Welcome to Sewastack Ecommerce! Your account has been created successfully.",
    });
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile Updated",
      description: "Your profile information has been updated successfully.",
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('profile');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  // Auth Form Component
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl p-8 border border-white/20 transform transition-all duration-700 hover:shadow-3xl">
            
            {/* Header */}
            <div className="text-center mb-8 space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center transform transition-transform duration-500 hover:scale-110 hover:rotate-3">
                <User className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  {isLogin ? 'Welcome Back' : 'Join Us Today'}
                </h1>
                <p className="text-slate-600 leading-relaxed">
                  {isLogin 
                    ? 'Sign in to access your account and continue your journey' 
                    : 'Create your account and unlock amazing shopping experiences'
                  }
                </p>
              </div>
            </div>

            {/* Tab Toggle */}
            <div className="flex mb-8 bg-slate-100 rounded-2xl p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                  isLogin 
                    ? 'bg-white text-slate-800 shadow-md transform scale-105' 
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                  !isLogin 
                    ? 'bg-white text-slate-800 shadow-md transform scale-105' 
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <input
                      type="email"
                      required
                      value={loginData.email}
                      onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium">Password</label>
                  <div className="relative group">
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-200"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Sign In to Your Account
                </button>
                
                <div className="text-center">
                  <a href="#" className="text-blue-600 text-sm hover:text-blue-700 hover:underline transition-all duration-200">
                    Forgot your password?
                  </a>
                </div>
              </form>
            ) : (
              /* Signup Form */
              <form onSubmit={handleSignup} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-slate-700 font-medium">First Name</label>
                    <input
                      type="text"
                      required
                      value={signupData.firstName}
                      onChange={(e) => setSignupData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="First name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-slate-700 font-medium">Last Name</label>
                    <input
                      type="text"
                      required
                      value={signupData.lastName}
                      onChange={(e) => setSignupData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="Last name"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <input
                      type="email"
                      required
                      value={signupData.email}
                      onChange={(e) => setSignupData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium">Password</label>
                  <div className="relative group">
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <input
                      type="password"
                      required
                      value={signupData.password}
                      onChange={(e) => setSignupData(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="Create a strong password"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-slate-700 font-medium">Confirm Password</label>
                  <div className="relative group">
                    <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <input
                      type="password"
                      required
                      value={signupData.confirmPassword}
                      onChange={(e) => setSignupData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Create Your Account
                </button>
              </form>
            )}

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
              <div className="flex items-center justify-center space-x-2 text-sm text-slate-500">
                <Shield className="w-4 h-4" />
                <span>Your data is secure with us</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Account Dashboard
  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, color: 'from-blue-500 to-blue-600' },
    { id: 'orders', label: 'Orders', icon: Package, color: 'from-green-500 to-green-600' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, color: 'from-pink-500 to-pink-600' },
    { id: 'security', label: 'Security', icon: Key, color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              My Account
            </h1>
            <p className="text-slate-600">Manage your account settings and preferences</p>
          </div>
          <button 
            onClick={handleLogout} 
            className="flex items-center space-x-2 px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 transform hover:scale-105 shadow-sm hover:shadow-md"
          >
            <span className="font-medium">Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 sticky top-8">
              
              {/* Profile Card */}
              <div className="text-center mb-8">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <span className="text-white font-bold text-2xl">
                      {profileData.firstName[0]}{profileData.lastName[0]}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p className="text-slate-600 text-sm">{profileData.email}</p>
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-500">{profileData.city}, {profileData.state}</span>
                </div>
              </div>
              
              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map(({ id, label, icon: Icon, color }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 group ${
                      activeTab === id
                        ? 'bg-gradient-to-r ' + color + ' text-white shadow-lg'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition-all duration-300 ${
                      activeTab === id 
                        ? 'bg-white/20' 
                        : 'bg-slate-100 group-hover:bg-slate-200'
                    }`}>
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <span className="font-medium">{label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-8 xl:col-span-9">
            
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Profile Information</h2>
                    <p className="text-slate-600">Update your personal details and contact information</p>
                  </div>
                </div>
                
                <form onSubmit={handleProfileUpdate} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">First Name</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                        <input
                          type="text"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">Last Name</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                        <input
                          type="text"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">Email Address</label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">Phone Number</label>
                      <div className="relative group">
                        <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-slate-700 font-medium">Street Address</label>
                      <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                        <input
                          type="text"
                          value={profileData.address}
                          onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">City</label>
                      <input
                        type="text"
                        value={profileData.city}
                        onChange={(e) => setProfileData(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">State</label>
                      <input
                        type="text"
                        value={profileData.state}
                        onChange={(e) => setProfileData(prev => ({ ...prev, state: e.target.value }))}
                        className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-slate-700 font-medium">ZIP Code</label>
                      <input
                        type="text"
                        value={profileData.zipCode}
                        onChange={(e) => setProfileData(prev => ({ ...prev, zipCode: e.target.value }))}
                        className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                      />
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    Update Profile Information
                  </button>
                </form>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Order History</h2>
                    <p className="text-slate-600">Track and manage your past orders</p>
                  </div>
                </div>
                
                <div className="text-center py-16">
                  <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl mx-auto mb-8 flex items-center justify-center">
                    <Package className="w-16 h-16 text-slate-400" strokeWidth={1} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">No orders yet</h3>
                  <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
                    When you place your first order, it will appear here. Start exploring our amazing products!
                  </p>
                  <button 
                    onClick={() => window.location.href = '/products'} 
                    className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    Start Shopping Now
                  </button>
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">My Wishlist</h2>
                    <p className="text-slate-600">Save and organize your favorite products</p>
                  </div>
                </div>
                
                <div className="text-center py-16">
                  <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl mx-auto mb-8 flex items-center justify-center">
                    <Heart className="w-16 h-16 text-pink-400" strokeWidth={1} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Your wishlist is empty</h3>
                  <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
                    Discover products you love and save them here for easy access later.
                  </p>
                  <button 
                    onClick={() => window.location.href = '/products'} 
                    className="bg-gradient-to-r from-pink-600 to-pink-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-pink-700 hover:to-pink-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    Browse Products
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl">
                    <Key className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Security Settings</h2>
                    <p className="text-slate-600">Manage your account security and privacy</p>
                  </div>
                </div>
                
                <div className="space-y-12">
                  {/* Change Password Section */}
                  <div className="space-y-6">
                    <div className="border-l-4 border-purple-500 pl-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Change Password</h3>
                      <p className="text-slate-600">Keep your account secure with a strong password</p>
                    </div>
                    
                    <form className="space-y-6 bg-slate-50 p-8 rounded-2xl">
                      <div className="space-y-2">
                        <label className="block text-slate-700 font-medium">Current Password</label>
                        <div className="relative group">
                          <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                          <input 
                            type="password" 
                            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 transition-all duration-300 hover:border-slate-300"
                            placeholder="Enter current password"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="block text-slate-700 font-medium">New Password</label>
                        <div className="relative group">
                          <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                          <input 
                            type={showNewPassword ? "text" : "password"}
                            className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 transition-all duration-300 hover:border-slate-300"
                            placeholder="Enter new password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-200"
                          >
                            {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="block text-slate-700 font-medium">Confirm New Password</label>
                        <div className="relative group">
                          <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-500 transition-colors duration-200" />
                          <input 
                            type="password" 
                            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 transition-all duration-300 hover:border-slate-300"
                            placeholder="Confirm new password"
                          />
                        </div>
                      </div>
                      
                      <button 
                        type="submit" 
                        className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                      >
                        Update Password
                      </button>
                    </form>
                  </div>
                  
                  <hr className="border-slate-200" />
                  
                  {/* Login Sessions Section */}
                  <div className="space-y-6">
                    <div className="border-l-4 border-blue-500 pl-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Active Sessions</h3>
                      <p className="text-slate-600">Monitor and manage your active login sessions</p>
                    </div>
                    
                    <div className="bg-slate-50 p-8 rounded-2xl">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="font-medium text-slate-900">Current Session</span>
                        </div>
                        <span className="text-sm text-slate-500">Active now</span>
                      </div>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p>Chrome on Windows • 192.168.1.1</p>
                        <p>Last activity: Just now</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;