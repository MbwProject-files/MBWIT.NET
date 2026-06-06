import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const securityTools = [
  { name: 'Cloudflare', logo: '/img/security/cloudfare.svg'  },
  { name: 'Google Safe Browsing', logo: '/img/security/Google.svg' },
  { name: 'Let\'s Encrypt', logo: '/img/security/LetEncrypt.svg' },
  { name: 'Sucuri', logo: '/img/security/Sucuri.svg' },
  { name: 'GoDaddy', logo: '/img/security/Godaddy.svg' },
  { name: 'Namecheap', logo: '/img/security/Namecheap.svg' },
  { name: 'Comodo', logo: '/img/security/Comodo.svg' },
  { name: 'Norton', logo: '/img/security/Norton.svg' }
];

const testimonials = [
  {
    id: 1,
    quote: "MBW's proactive domain protection saved our website from downtime. Their 24/7 monitoring gives us complete peace of mind.",
    author: "Rajesh Kumar",
    position: "CTO, TechVision Solutions",
    rating: 5
  },
  {
    id: 2,
    quote: "After a security breach attempt, MBW implemented comprehensive protection that has kept us secure for over 3 years. Highly recommended!",
    author: "Priya Sharma",
    position: "IT Director, Global Retail Inc",
    rating: 5
  },
  {
    id: 3,
    quote: "The best investment for our e-commerce platform. SSL setup, firewall protection, and continuous monitoring - all handled professionally.",
    author: "David Chen",
    position: "Founder, StartupHub Asia",
    rating: 5
  },
  {
    id: 4,
    quote: "MBW's domain renewal service is a lifesaver. We never have to worry about expiration or DNS issues anymore.",
    author: "Anita Desai",
    position: "Marketing Head, Digital Solutions Ltd",
    rating: 5
  }
];

const SecurityTools = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="security-tools" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Trusted Security Tools & Certifications
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We partner with industry-leading security providers to deliver enterprise-grade protection
          </p>
        </div>

        {/* Security Tools Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {securityTools.map((tool, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 flex items-center justify-center hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1 group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                 <img
  src={tool.logo}
  alt={tool.name}
  className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-all duration-300"
/>

                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Security Badge */}
          <div className="mt-12 flex justify-center">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-2xl inline-flex items-center gap-6 animate-float">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <Star className="w-10 h-10 text-blue-600 fill-blue-600" />
                </div>
              </div>
              <div className="text-white">
                <div className="text-3xl font-bold">Certified Secure</div>
                <div className="text-blue-100 text-lg">Enterprise-Grade Protection</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What Our Clients Say
          </h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Testimonial Content */}
            <div className="relative">
              <Quote className="absolute -top-4 -left-4 w-12 h-12 text-blue-100" />
              
              <div className="relative z-10 px-8">
                {/* Quote */}
                <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 text-center italic">
                  "{testimonials[currentTestimonial].quote}"
                </p>

                {/* Author */}
                <div className="flex flex-col items-center space-y-3">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gray-900 text-lg">
                      {testimonials[currentTestimonial].author}
                    </div>
                    <div className="text-gray-600">
                      {testimonials[currentTestimonial].position}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Dot Indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentTestimonial
                        ? 'bg-blue-600 w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityTools;
