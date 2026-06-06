import React, { useState } from 'react';
import { testimonials } from '../mockData';
import { ChevronLeft, ChevronRight, Quote, ExternalLink, Star } from 'lucide-react';
import { Button } from './ui/button';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by businesses worldwide for quality and results
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 relative">
            {/* Google Reviews Badge - Top Right Corner */}
            <div className="absolute top-4 right-4 lg:top-6 lg:right-6">
              <img
                src="/google-reviews.png"
                alt="Google Reviews"
                loading="lazy"
                className="w-24 lg:w-32 h-auto object-contain"
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {/* Client Image */}
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  loading="lazy"
                  className="w-32 h-32 lg:w-40 lg:h-40 rounded-full object-cover border-4 border-blue-100 shadow-lg"
                />
              </div>

              {/* Testimonial Content */}
              <div className="flex-1 text-center lg:text-left space-y-4">
                <Quote className="w-12 h-12 text-blue-600 opacity-50 mx-auto lg:mx-0" />
                <p className="text-lg lg:text-xl text-gray-700 leading-relaxed italic">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-blue-600 font-medium">
                    {testimonials[currentIndex].position}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-blue-600 w-8' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* CTA - Google Reviews Button */}
        {/* <div className="text-center mt-12">
          <a
            href="https://g.page/r/Ce79tJa21McQEAE/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <span> Google Reviews</span>
              <ExternalLink className="w-5 h-5" />
            </Button>
          </a>
        </div> */}

        {/* Google Review QR Section - Image Left, Content Right */}
        <div className="mt-20 bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 lg:p-12">
            {/* Left Side - QR Sticker Image */}
            <div className="flex justify-center md:justify-start">
              <img
                src="/reviews (1).png"
                alt="Scan to Review Us on Google"
                loading="lazy"
                width="320"
                height="320"
                className="w-64 h-64 lg:w-80 lg:h-80 object-contain transform hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Right Side - Content */}
            <div className="space-y-6 text-center md:text-left">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full">
                <p className="text-blue-700 font-semibold text-sm">Your Feedback Matters</p>
              </div>

              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Share Your Experience
              </h3>

              <p className="text-lg text-gray-600 leading-relaxed">
                We value your feedback! Scan the QR code with your phone camera or click the button below to leave us a review on Google. Your review helps us improve and helps others discover our services.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
                <a
                  href="https://g.page/r/Ce79tJa21McQEAE/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-md hover:shadow-lg flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    Leave a Review
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 justify-center md:justify-start">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
                <span>Rated 4.8/5 by our clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;