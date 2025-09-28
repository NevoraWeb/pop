import React, { useState } from 'react';
import ThankYou from './ThankYou';
import { 
  ArrowRight, 
  Zap, 
  Target, 
  Clock, 
  Star, 
  CheckCircle, 
  Mail, 
  Phone,
  MapPin,
  Palette,
  Code,
  Smartphone,
  TrendingUp,
  Twitter,
  Instagram,
} from 'lucide-react';

function App() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    website: '',
    phone: '',
    message: '',
    company: '' // honeypot field
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [formMessageType, setFormMessageType] = useState<'success' | 'error' | 'info'>('info');

  const EDGE_FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-contact`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Bot check - honeypot field
    if (formData.company) return;
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormMessage('Please fill required fields.');
      setFormMessageType('error');
      return;
    }
    
    setIsSubmitting(true);
    setFormMessage('Sending...');
    setFormMessageType('info');
    
    try {
      const payload = {
        name: formData.name.trim(),
        businessName: formData.businessName.trim(),
        email: formData.email.trim(),
        website: formData.website.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      };

      const response = await fetch(EDGE_FUNCTION_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error (${response.status} ${response.statusText}): ${errorText}`);
      }

      const result = await response.json();
      
      setFormMessage('Thanks! We got your message.');
      setFormMessageType('success');
      setIsSubmitted(true);
      
      // Redirect to thank you page after 2 seconds
      setTimeout(() => {
        window.location.href = '/?thank-you=true';
      }, 2000);
      
    } catch (error) {
      console.error('Error:', error);
      setFormMessage('Error sending. Please try again.');
      setFormMessageType('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Show thank you page if URL contains thank-you parameter
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('thank-you') === 'true') {
      setShowThankYou(true);
    }
  }, []);

  if (showThankYou) {
    return <ThankYou />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10 mt-8 sm:mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 mt-4 sm:mt-0">
            <div className="flex items-center space-x-2">
              <img src="/nevora-logo.png" alt="Nevora Web" className="h-8 w-8" />
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer"
              >
                Nevora Web
              </button>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-300 hover:text-cyan-400 transition-colors">Services</a>
              <a href="#process" className="text-gray-300 hover:text-cyan-400 transition-colors">Process</a>
              <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a>
              <button 
                onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative overflow-hidden bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] before:animate-[shine_2.5s_ease-in-out_infinite] before:skew-x-12"
              >
                Claim
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight mt-8 sm:mt-0">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Low Converting Website?</span>
                <br />
                <span className="text-white">We Will Take Care</span>
                <br />
                <span className="text-white">
                  Of That!
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Replace your old website with a new one that turns visitors into customers.
                Pay only after you see the live preview. 
                No upfront cost.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button 
                  onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative overflow-hidden bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 group before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] before:animate-[shine_2.5s_ease-in-out_infinite] before:skew-x-12"
                >
                  <span>Claim Your Free Design</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="bg-black/40 backdrop-blur-sm border border-red-500/30 rounded-full px-6 py-4 flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="text-red-400 font-semibold text-sm">Limited Spots Available</div>
                    <div className="text-gray-300 text-xs">Only 5 free consultation slots left this week</div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-8 mt-8 sm:mt-0">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-cyan-400" />
                  <span className="text-gray-300">24-hour response with mails</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">No Upfront Cost</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10 mt-16 lg:mt-0">
                <div className="bg-black/30 rounded-2xl p-6 mb-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded w-3/4"></div>
                    <div className="h-4 bg-white/20 rounded w-1/2"></div>
                    <div className="h-4 bg-white/20 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-gray-300 mb-2">Your website preview</p>
                  <div className="flex justify-center space-x-4">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Premium Web Solutions for 
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Businesses</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We create stunning, high-converting websites that elevate your business above the competition.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Custom Design</h3>
              <p className="text-gray-300">Unique, premium designs tailored to your brand and market.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Code className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Development</h3>
              <p className="text-gray-300">Fast, secure, and SEO-optimized websites built with modern technology.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Mobile First</h3>
              <p className="text-gray-300">Did you know that approximately 92.3% of internet users access the internet using a mobile phone? Therefore, we will optimize your website for mobile.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Conversion Focus</h3>
              <p className="text-gray-300">Designs optimized to turn visitors into customers for your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-300">
              Simple, transparent process. No hidden fees, no surprises.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Tell Us About Your Business</h3>
              <p className="text-gray-300 mb-6">
                Fill out our form with your business details and main challenges. 
                We'll understand your needs and target audience.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Website Ready in 48 Hours</h3>
              <p className="text-gray-300 mb-6">
                Our team creates a custom design specifically for your business. 
                We respond within 48 hours with your website preview.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">Love It? Make It Yours</h3>
              <p className="text-gray-300 mb-6">
                If you love the design, we'll build and launch your website. 
                If not, no worries – it's completely free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section id="lead-form" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-black/40 to-purple-900/20 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full mb-6 border border-cyan-500/20">
                <Zap className="h-4 w-4" />
                <span className="text-sm">Free Website Design</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to See Your 
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Dream Website</span>?
              </h2>
              <p className="text-xl text-gray-300">
                Tell us about your business and we'll create a stunning website design for you – completely free.
              </p>
            </div>
            
            {isSubmitted ? (
              <div className="text-center py-12">
                <h3 className="text-2xl font-semibold text-white mb-4">We Connect & Plan</h3>
                <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                <p className="text-gray-300">
                  Within 24 hours, we'll email you to discuss your website requirements 
                  and schedule a call to understand your vision perfectly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* honeypot (bot trap) */}
                <input 
                  type="text" 
                  name="company" 
                  value={formData.company}
                  onChange={handleChange}
                  style={{display: 'none'}} 
                  tabIndex={-1} 
                  autoComplete="off"
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-300 mb-2">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                      placeholder="Your Business Ltd"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                    placeholder="Your Email"
                  />
                </div>
                
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-gray-300 mb-2">
                    Current Website (if any)
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                    placeholder="https://www.yourbusiness.com (optional)"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number (optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                    placeholder="Phone"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    What's your main struggle with your current website or online presence? *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors resize-none"
                    placeholder="Your Message"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative overflow-hidden w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center space-x-2 group before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] before:animate-[shine_2.5s_ease-in-out_infinite] before:skew-x-12"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send'}</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                {formMessage && (
                  <p className={`text-sm text-center ${
                    formMessageType === 'success' ? 'text-green-400' : 
                    formMessageType === 'error' ? 'text-red-400' : 
                    'text-gray-400'
                  }`}>
                    {formMessage}
                  </p>
                )}
                
                <p className="text-sm text-gray-400 text-center">
                  We'll email you within 24 hours to discuss your requirements. Your information is completely secure.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Follow Our 
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with our latest work, web design tips, and business insights. Join our growing community of successful businesses.
            </p>
          </div>
          
          <div className="flex justify-center items-center space-x-8 mb-12">
            <a 
              href="https://x.com/NevoraWeb" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 hover:scale-110"
            >
              <Twitter className="h-8 w-8 text-white group-hover:text-gray-300 transition-colors" />
            </a>
            
            <a 
              href="https://instagram.com/nevorawebsites" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-all duration-300 hover:scale-110"
            >
              <Instagram className="h-8 w-8 text-pink-400 group-hover:text-pink-300 transition-colors" />
            </a>
          </div>
          
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Transform Your
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Digital Presence</span>?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Get your high-converting website before the price increases!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <span className="text-gray-300">info@nevoraweb.com</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose Nevora Web?</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Free website design with no upfront costs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">24-hour response with personalized consultation call</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Premium, conversion-focused designs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Mobile-first, SEO-optimized websites</span>
                </li>
              </ul>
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
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Nevora Web
              </span>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>&copy; 2025 Nevora Web. All rights reserved.</p>
              <p className="text-sm mt-1">Premium web design for businesses</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;