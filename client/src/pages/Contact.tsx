
import ContactHeroSection from '@/components/sections/contactheroSection';
import ContactInformation from '@/components/sections/contactInformationSection';
import FAQSection from '@/components/sections/FaqSection';
import { Mail, MessageCircle, Phone } from 'lucide-react';

const Contact = () => {

    const handleChat = () => {
  const phoneNumber = "919876543210"; // 91 = India country code, then 10-digit number
  const message = "Hello, I would like to know more about your services!";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};


  return (
    <div className="">
      {/* Hero Section */}
    <ContactHeroSection/>
      {/* Contact Information */}
      <ContactInformation/>

      {/* FAQ Section */}
      <FAQSection/>

       <section className="mb-16 md:max-w-7xl md:mx-auto mx-2">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 md:rounded-3xl rounded-xl p-8 sm:p-12 text-center">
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
  );
};

export default Contact;