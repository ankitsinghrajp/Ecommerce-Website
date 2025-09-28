import React, { useState } from 'react';
import { 
  RotateCcw, 
  Shield, 
  Package, 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  Phone,
  Mail,
  MessageCircle,
  Truck,
  FileText,
  Zap,
  Settings,
} from 'lucide-react';

const Returns = () => {
  const returnPolicies = [
    {
      category: 'Standard Electronics',
      items: ['Electronic Components', 'Sensors', 'LCD Displays'],
      returnWindow: '30 days',
      condition: 'Unopened packaging, original condition',
      restockingFee: 'None',
      icon: Zap,
      color: 'text-blue-600'
    },
    {
      category: 'IoT & Development',
      items: ['IoT Modules', 'Micro-Controller Tools', 'Development Boards'],
      returnWindow: '15 days',
      condition: 'Functional, with all accessories',
      restockingFee: '10% if opened',
      icon: Settings,
      color: 'text-purple-600'
    },
    {
      category: 'Hardware & Machinery',
      items: ['Printers', 'Vending Machine Parts'],
      returnWindow: '14 days',
      condition: 'Original packaging required',
      restockingFee: '15% restocking fee',
      icon: Package,
      color: 'text-orange-600'
    }
  ];

  const steps = [
    {
      number: 1,
      title: "Initiate Return",
      description: "Login to your account and select items to return",
      icon: FileText,
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: 2,
      title: "Get Authorization",
      description: "Receive RMA number and return instructions",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500"
    },
    {
      number: 3,
      title: "Package & Ship",
      description: "Use provided label to ship your items back",
      icon: Package,
      color: "from-purple-500 to-pink-500"
    },
    {
      number: 4,
      title: "Receive Refund",
      description: "Get your money back within 3-5 business days",
      icon: CreditCard,
      color: "from-orange-500 to-red-500"
    }
  ];

  const handleChat = () => {
  const phoneNumber = "919876543210"; // 91 = India country code, then 10-digit number
  const message = "Hello, I would like to know more about your services!";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
     <div className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1626335507832-40da3b65de57?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center">
  {/* Gradient overlay for readability */}
  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/70 to-black/80"></div>

  <div className="relative container mx-auto px-4 py-16 sm:py-24">
    <div className="text-center max-w-4xl mx-auto">
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <RotateCcw className="relative w-16 h-16 text-white animate-spin-slow" strokeWidth={1.5} />
        </div>
      </div>

      <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6 animate-fadeInUp">
        Returns & Refunds
      </h1>
      <p
        className="text-xl text-slate-300 leading-relaxed animate-fadeInUp"
        style={{ animationDelay: '200ms' }}
      >
        Easy returns on all ElectroMart products. Your satisfaction is our priority.
      </p>

      <div
        className="flex flex-wrap justify-center gap-4 mt-8 animate-fadeInUp"
        style={{ animationDelay: '400ms' }}
      >
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
          <Shield className="w-5 h-5 text-emerald-400" />
          <span className="text-white font-medium">30-Day Guarantee</span>
        </div>
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
          <Truck className="w-5 h-5 text-blue-400" />
          <span className="text-white font-medium">Free Return Shipping</span>
        </div>
      </div>
    </div>
  </div>
</div>


      <div className="container mx-auto px-4 py-12">
        {/* Return Process Steps */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Simple Return Process</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Returning your ElectroMart purchases is quick and hassle-free
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div 
                  key={step.number}
                  className="relative group animate-fadeInUp"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <div className="flex flex-col items-center text-center">
                      <div className={`relative mb-4 p-4 rounded-2xl bg-gradient-to-r ${step.color}`}>
                        <IconComponent className="w-8 h-8 text-white" strokeWidth={1.5} />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {step.number}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  
                  {/* Connection Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-slate-300 to-transparent"></div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Category-Specific Policies */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Return Policies by Category</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Different product categories have specific return terms and conditions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {returnPolicies.map((policy, index) => {
              const IconComponent = policy.icon;
              return (
                <div 
                  key={policy.category}
                  className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fadeInUp"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <IconComponent className={`w-8 h-8 ${policy.color}`} strokeWidth={1.5} />
                    <h3 className="text-xl font-bold text-slate-800">{policy.category}</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">Includes:</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {policy.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 gap-3 pt-4 border-t border-slate-200">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Return Window:</span>
                        <span className="text-sm font-bold text-slate-800">{policy.returnWindow}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Condition:</span>
                        <span className="text-sm text-slate-800">{policy.condition}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Fee:</span>
                        <span className="text-sm text-slate-800">{policy.restockingFee}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* What Can/Cannot be Returned */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* What Can Be Returned */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-6 animate-fadeInLeft">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-emerald-800">What Can Be Returned</h3>
              </div>
              
              <ul className="space-y-3">
                {[
                  'Unopened electronic components in original packaging',
                  'Defective items within warranty period',
                  'Wrong items sent due to our error',
                  'IoT modules with all accessories and documentation',
                  'LCD displays without physical damage',
                  'Sensors in working condition',
                  'Development boards with original software licenses'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                    <span className="text-emerald-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Cannot Be Returned */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 rounded-2xl p-6 animate-fadeInRight">
              <div className="flex items-center gap-3 mb-6">
                <XCircle className="w-8 h-8 text-red-600" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-red-800">What Cannot Be Returned</h3>
              </div>
              
              <ul className="space-y-3">
                {[
                  'Custom or special-order components',
                  'Items damaged by misuse or mishandling',
                  'Components modified or altered',
                  'Software licenses that have been activated',
                  'Items returned after the return window',
                  'Components exposed to liquids or corrosion',
                  'Printer parts with toner/ink stains'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                    <span className="text-red-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl md:rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Our customer support team is here to help with your return or refund questions
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <a 
                href="tel:+1-800-ELECTRO"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-8 h-8 text-blue-400 mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-white mb-2">Call Us</h3>
                <p className="text-slate-300 text-sm mb-3">Mon-Fri 9AM-6PM EST</p>
                <p className="text-blue-400 font-medium">+1-800-ELECTRO</p>
              </a>
              
              <a 
                href="mailto:returns@electromart.com"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-8 h-8 text-emerald-400 mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-white mb-2">Email Us</h3>
                <p className="text-slate-300 text-sm mb-3">24/7 Response</p>
                <p className="text-emerald-400 font-medium">returns@electromart.com</p>
              </a>
              
              <div
                 onClick={handleChat}
                className="group cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="w-8 h-8 text-purple-400 mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-white mb-2">Chat With Us</h3>
                <p className="text-slate-300 text-sm mb-3">Instant Support</p>
                <p className="text-purple-400 font-medium">Start Chat</p>
              </div>
            </div>
          </div>
        </section>

      </div>
      
      <style jsx>{`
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
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-fadeInLeft {
          animation: fadeInLeft 0.6s ease-out forwards;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 0.6s ease-out forwards;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Returns;