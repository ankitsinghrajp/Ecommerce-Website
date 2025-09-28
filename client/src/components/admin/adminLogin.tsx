import { Eye, EyeOff, Lock, Shield } from 'lucide-react'
import React, { useState } from 'react'

const AdminLogin = () => {
      const [showPassword, setShowPassword] = useState(false);
      const [secretKey, setSecretKey] = useState('');
        const [loginError, setLoginError] = useState('');
        const [isLoading, setIsLoading] = useState(false);
         const [isAuthenticated, setIsAuthenticated] = useState(false);
           const [activeTab, setActiveTab] = useState('overview');
           const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

       // Secret key for admin access
  const ADMIN_SECRET_KEY = 'admin123';

   const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    // Simulate API call
    setTimeout(() => {
      if (secretKey === ADMIN_SECRET_KEY) {
        setIsAuthenticated(true);
        setSecretKey('');
      } else {
        setLoginError('Invalid secret key. Please try again.');
      }
      setIsLoading(false);
    }, 1000);
  };


  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('overview');
    setMobileMenuOpen(false);
  };

  return (
     <div className="min-h-screen bg-gradient-to-br from-blue-200 to-slate-300 flex items-center justify-center p-4">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-10 w-full max-w-md mx-4">
          <div className="bg-gradient-to-r from-blue-800 to-blue-900 backdrop-blur-lg rounded-3xl shadow-2xl p-6 sm:p-8 border border-white/20">
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mx-auto mb-4 flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-500">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Admin Portal</h1>
              <p className="text-gray-300 text-sm sm:text-base">Enter your secret key to access the dashboard</p>
            </div>

            {/* Login Form */}
            <div className="space-y-4 sm:space-y-6">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Secret Key
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={secretKey}
                    onChange={(e) => setSecretKey(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    placeholder="Enter secret key"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-sm">
                  {loginError}
                </div>
              )}

              <button
                onClick={handleLogin}
                disabled={isLoading || !secretKey}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>Access Dashboard</span>
                  </>
                )}
              </button>
            </div>

            {/* Demo Info */}
            <div className="mt-6 sm:mt-8 p-4 bg-blue-500/20 border border-blue-500/50 rounded-xl">
              <p className="text-sm text-blue-300">
                <strong>Demo Secret Key:</strong> admin123
              </p>
            </div>
          </div>
        </div>
      </div>
  )
}

export default AdminLogin