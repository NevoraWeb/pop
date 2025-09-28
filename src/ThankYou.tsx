import React from 'react';
import { 
  CheckCircle, 
  ArrowRight, 
  Clock, 
  Star,
  Zap,
  Target,
  TrendingUp,
  Mail
} from 'lucide-react';

function ThankYou() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <img src="/nevora-logo.png" alt="Nevora Web" className="h-8 w-8" />
              <a 
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
              >
                Nevora Web
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-300 hover:text-cyan-400 transition-colors">Home</a>
              <a href="mailto:info@nevoraweb.com" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mb-6 animate-pulse">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Thank You!</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            We've received your message — we'll contact you within 
            <span className="text-cyan-400 font-semibold"> 24 hours</span> to discuss your project.
          </p>

          {/* Status Indicators */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-16">
            <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-3">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-semibold">Form Submitted</span>
            </div>
            <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm border border-cyan-500/30 rounded-full px-6 py-3">
              <Clock className="h-5 w-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Response in 24h</span>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-black/40 to-purple-900/20 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full mb-6 border border-cyan-500/20">
              <Zap className="h-4 w-4" />
              <span className="text-sm">Free Demo Available</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Want to See What We Can Do 
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> for Your Business</span>?
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book a free demo and see your high-converting website before paying a single penny. 
              No commitment, just results.
            </p>
            
            <a
              href="https://calendly.com/nevoraweb/free-consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 group before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] before:animate-[shine_2.5s_ease-in-out_infinite] before:skew-x-12"
            >
              <span>Book My Free Demo</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <p className="text-sm text-gray-400 mt-4">
              ⚡ Usually available within 2-3 business days
            </p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Trusted by Businesses Across London
            </h3>
            <p className="text-lg text-gray-300">
              We build AI-powered websites that convert 
              <span className="text-cyan-400 font-semibold"> 2-3x better</span> than traditional designs.
            </p>
          </div>
          
          {/* Trust Indicators */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Conversion Focused</h4>
              <p className="text-gray-300">Every element designed to turn visitors into customers</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Proven Results</h4>
              <p className="text-gray-300">Our websites consistently outperform industry standards</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Lightning Fast</h4>
              <p className="text-gray-300">Optimized for speed and search engine rankings</p>
            </div>
          </div>

          {/* Social Proof */}
          <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
            <div className="flex justify-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-lg text-gray-300 italic mb-4">
              "Nevora Web transformed our online presence completely. Our conversion rate increased by 180% within the first month!"
            </p>
            <p className="text-cyan-400 font-semibold">— Sarah M., London Business Owner</p>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              What Happens Next?
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-white">1</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">We Review Your Submission</h4>
              <p className="text-gray-300">
                Our team analyzes your business needs and current online presence within 24 hours.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-white">2</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Personal Consultation Call</h4>
              <p className="text-gray-300">
                We'll email you to schedule a free consultation to understand your vision perfectly.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-white">3</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Custom Design Preview</h4>
              <p className="text-gray-300">
                See your new website design before making any commitment or payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <img src="/nevora-logo.png" alt="Nevora Web" className="h-8 w-8" />
              <a 
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
              >
                Nevora Web
              </a>
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@nevoraweb.com" className="hover:text-cyan-400 transition-colors">
                  info@nevoraweb.com
                </a>
              </div>
              <div className="text-gray-400 text-center md:text-right">
                <p>&copy; 2025 Nevora Web. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ThankYou;