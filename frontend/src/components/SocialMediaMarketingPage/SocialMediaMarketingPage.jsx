import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import Header from '../Header';
import Footer from '../Footer';
import { Toaster } from '../ui/sonner';
import { CheckCircle, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SocialMediaMarketingPage = () => {
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [showInquiryPopup, setShowInquiryPopup] = useState(false);
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [showPopup, setShowPopup] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeStep, setActiveStep] = useState(0);


  const handleInquirySubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Get Recaptcha token
    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("⚠️ Please verify reCAPTCHA!");
      setShowErrorModal(true);
      return;
    }

    // 2️⃣ Basic validation
    if (!inquiryData.name || !inquiryData.email || !inquiryData.phone) {
      setErrorMessage("⚠️ Please fill all required fields!");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-smm-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...inquiryData,
          recaptchaToken: token,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true); // SUCCESS POPUP
        setInquiryData({ name: "", email: "", phone: "", message: "" });
        window.grecaptcha.reset();
      } else {
        setErrorMessage(result.message || "❌ Failed to send. Try again!");
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorMessage("⚠️ Server Error!");
      setShowErrorModal(true);
    }
  };

  // Scroll animation for active step
  useEffect(() => {
    const handleScroll = () => {
      const processSection = document.getElementById('seo-process-section');
      if (processSection) {
        const rect = processSection.getBoundingClientRect();
        const scrollProgress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / rect.height)
        );
        const newActiveStep = Math.floor(scrollProgress * 5);
        setActiveStep(Math.min(4, newActiveStep));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Social Media Services
  const smmServices = [
    {
      title: 'Facebook & Instagram Marketing',
      description: 'Build engaged communities and drive conversions',
      icon: '/img/Social/Facebook .svg'
    },
    {
      title: 'LinkedIn Marketing',
      description: 'B2B lead generation and professional networking',
      icon: '/img/Social/LinkedIn .svg'
    },
    {
      title: 'YouTube Campaigns',
      description: 'Video marketing that captivates and converts',
      icon: '/img/Social/Youtube.svg'
    },
    {
      title: 'Influencer Collaborations',
      description: 'Partner with influencers to expand your reach',
      icon: '/img/Social/Influencer.svg'
    },
    {
      title: 'Meta Ads & Paid Campaigns',
      description: 'Targeted advertising for maximum ROI',
      icon: '/img/Social/meta.svg'
    },
    {
      title: 'Content Planning & Calendar',
      description: 'Strategic content that resonates with your audience',
      icon: '/img/Social/content.svg'
    }
  ];

  // Benefits
  const benefits = [
    'Data-driven targeting strategies',
    'Creative storytelling for your brand voice',
    'Continuous performance optimization',
    'Real-time analytics & transparent reporting',
    'Campaign monitoring'
  ];

  // SEO + Social Process
  const seoProcessSteps = [
    {
      number: '01',
      title: 'Audience & Keyword Intelligence',
      description:
        'Discover what your audience searches and engages with across Google and social platforms.'
    },
    {
      number: '02',
      title: 'Integrated Content Strategy',
      description:
        'Create SEO-friendly content designed to perform on search engines and social feeds alike.'
    },
    {
      number: '03',
      title: 'Cross-Platform Optimization',
      description:
        'Optimize posts, meta tags, and visuals to boost discoverability and engagement on all channels.'
    },
    {
      number: '04',
      title: 'Engagement & Authority Building',
      description:
        'Leverage social signals and backlinks to strengthen search rankings and brand trust.'
    },
    {
      number: '05',
      title: 'Data-Driven Refinement',
      description:
        'Analyze performance metrics to refine content, targeting, and growth strategy continuously.'
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Arjun Mehta',
      role: 'Marketing Head, Fashion Brand',
      review:
        'MBW transformed our Instagram presence. We saw a 400% increase in engagement and 250% growth in followers within 3 months!',
      avatar:
        '/img/Web/Web_M1.webp',
      rating: 5
    },
    {
      name: 'Sneha Reddy',
      role: 'Founder, Food Delivery Startup',
      review:
        'Their LinkedIn strategy helped us connect with investors and partners. We closed 2 major deals through their campaigns!',
      avatar:
        '/img/Web/Web_G1.webp',
      rating: 5
    },
    {
      name: 'Karthik Iyer',
      role: 'CEO, Tech Solutions',
      review:
        'Professional, creative, and results-driven. Our Social Media Marketing ROI increased by 300% with their expert management.',
      avatar:
        '/img/Web/Web_M2.webp',
      rating: 5
    }
  ];

  // Callback Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-smm");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Toaster />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-gray-900">
              What is <span className="text-blue-600">Social Media Marketing</span>?
            </h1>
            <p className="text-lg text-gray-600">
              Social Media Marketing connects your brand with customers across platforms that matter most — Facebook, Instagram, LinkedIn, and beyond. We create engaging content, build communities, and drive measurable results through strategic campaigns.
            </p>
            {/* <Button
              onClick={() => setShowCallbackForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-lg shadow-md hover:shadow-xl transition-all"
            >
              Start Growing Online
            </Button> */}
          </div>

          <div className="relative">
            <img
              src="/img/Social/social_Hero.webp"
              alt="Social Media Marketing"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Callback Form Popup */}
      {showCallbackForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 relative animate-fadeIn">
            <button
              onClick={() => setShowCallbackForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <Icons.X className="w-6 h-6" />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">Request a Callback</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 placeholder-gray-400 resize-none"
                required
              ></textarea>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all"
              >
                Submit Request
              </Button>
            </form>

            {/* Thank You Popup */}
            {showPopup && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="bg-white p-6 rounded-xl shadow-2xl text-center animate-fadeIn">
                  <h3 className="text-2xl font-bold text-blue-600 mb-2">Thank You!</h3>
                  <p className="text-gray-600">
                    Your message has been successfully sent. We'll get back to you soon.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Social Media Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Social Media Marketing Expertise
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            Build stronger engagement, trust, and conversions through our multi-channel approach.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {smmServices.map((service, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-blue-50/30 rounded-xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-4 border border-gray-200 shadow-sm">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="w-8 h-8 object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>




          {/* Background Pattern Divider */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 via-purple-50 to-blue-100 h-1 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Section 3: Strategy & Benefits - Why Choose Our SMM Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose MBW for Social Media Marketing?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative">
              <img
                src="/img/Social/why_choose.webp"
                alt="Social Media Analytics"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6 shadow-xl">
                <div className="text-3xl font-bold">150%</div>
                <div className="text-sm">Engagement Growth</div>
              </div>
            </div>

            {/* Right: Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{benefit}</p>
                  </div>
                </div>
              ))}

              {/* CTA Callout Box */}
              <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  Let's elevate your brand presence
                </h3>
                <p className="mb-4 text-blue-100">
                  Connect with our experts today and start your Social Media Marketing success story
                </p>
                {/* <Button
                  onClick={() => setShowCallbackForm(true)}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Connect Now
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: SEO-Driven Content Integration */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Amplify Reach with <span className="text-blue-600">SEO + Social Synergy</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We integrate SEO with Social Media Marketing to ensure your content ranks higher, reaches wider audiences, and drives long-term growth.
            </p>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            {/* Left: SEO Elements */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-200 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                  <Icons.Search className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">SEO Elements</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Keyword Research</h4>
                    <p className="text-gray-600 text-sm">Target high-value search terms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">On-Page Optimization</h4>
                    <p className="text-gray-600 text-sm">Optimize content structure and meta data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Analytics Tracking</h4>
                    <p className="text-gray-600 text-sm">Monitor rankings and traffic sources</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Link Building</h4>
                    <p className="text-gray-600 text-sm">Build authority through quality backlinks</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Social Amplification */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border-2 border-purple-200 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                  <Icons.Share2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Social Amplification</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Strategic Sharing</h4>
                    <p className="text-gray-600 text-sm">Distribute content across platforms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Social Backlinks</h4>
                    <p className="text-gray-600 text-sm">Drive traffic back to your website</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Engagement Metrics</h4>
                    <p className="text-gray-600 text-sm">Boost visibility through interactions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icons.CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Viral Potential</h4>
                    <p className="text-gray-600 text-sm">Exponential reach through shares</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Central Synergy Connector */}
          <div className="flex justify-center -mt-8 mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8 py-4 shadow-xl">
              <div className="flex items-center gap-3">
                <Icons.Zap className="w-6 h-6" />
                <span className="font-bold text-lg">Combined Power = 10X Results</span>
                <Icons.Zap className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: SEO Optimization Process */}
      <section id="seo-process-section" className="py-16 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Our SEO-Backed Growth Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that combines SEO and Social Media Marketing for maximum impact
            </p>
          </div>

          {/* Timeline Steps */}
          <div className="relative">

            {/* Timeline Line (background) */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600 rounded-full z-0"></div>

            <div className="relative z-10 space-y-12">
              {seoProcessSteps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                >
                  {/* Content Card */}
                  <div className="flex-1 relative z-20">
                    <div
                      className={`bg-white rounded-xl p-6 shadow-xl border-l-4 ${activeStep >= index
                        ? 'border-blue-600 shadow-blue-200'
                        : 'border-gray-300'
                        } transition-all duration-500 ${activeStep >= index ? 'shadow-2xl scale-105' : ''
                        }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`text-5xl font-bold ${activeStep >= index ? 'text-blue-600' : 'text-gray-300'
                            } transition-colors`}
                        >
                          {step.number}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>

                      {activeStep >= index && (
                        <div className="mt-4 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </div>

                  {/* Center Circle */}
                  <div className="hidden lg:block relative z-20">
                    <div
                      className={`w-16 h-16 rounded-full border-4 ${activeStep >= index
                        ? 'border-blue-600 bg-blue-600 shadow-lg shadow-blue-300'
                        : 'border-gray-300 bg-white'
                        } flex items-center justify-center transition-all duration-500`}
                    >
                      {activeStep >= index && (
                        <Icons.Check className="w-8 h-8 text-white" />
                      )}
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>


          {/* Testimonials Carousel */}
          <div className="mt-16 bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What Our Clients Say</h3>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Icons.Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            <div className="relative min-h-[250px]">
              <div className="text-center">
                <Icons.Quote className="w-12 h-12 text-blue-600 mx-auto mb-6" />
                <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonials[currentTestimonial].review}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover shadow-lg"
                  />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</div>
                    <div className="text-sm text-gray-600">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all"
              >
                <Icons.ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-blue-600 w-6' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all"
              >
                <Icons.ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Dominate Social Media?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's create a winning Social Media Marketing strategy for your brand
          </p>
          <Button
            onClick={() => navigate('/contact')}
            className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Get Started Today
          </Button>
        </div>
      </section>

      {/* SMM Inquiry Form Section */}
      <section id="smm-inquiry-form" className="py-20 bg-gradient-to-br from-white via-blue-50 to-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <h3 className="text-3xl font-bold text-blue-800 mb-10 text-center">
            Request Social Media Marketing Assistance
          </h3>

          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <form onSubmit={handleInquirySubmit} className="space-y-6">

              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  value={inquiryData.name}
                  onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Name *
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  value={inquiryData.email}
                  onChange={(e) => setInquiryData({ ...inquiryData, email: e.target.value })}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Email *
                </label>
              </div>

              {/* Phone */}
              <div className="relative">
                <input
                  type="tel"
                  value={inquiryData.phone}
                  onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  rows={4}
                  value={inquiryData.message}
                  onChange={(e) => setInquiryData({ ...inquiryData, message: e.target.value })}
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition resize-none"
                />
                <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 
            peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs">
                  Message (Optional)
                </label>
              </div>

              <div className="relative">
                <div
                  id="recaptcha-smm"
                  className="g-recaptcha"
                  data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                ></div>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="px-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center animate-fadeIn">

            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-blue-600" />
            </div>

            <h2 className="text-2xl font-bold text-blue-700 mb-2">
              Request Sent Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              Our team will contact you shortly.
            </p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {showErrorModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center animate-fadeIn">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <X className="w-10 h-10 text-red-600" />
            </div>

            <h2 className="text-2xl font-bold text-red-700 mb-2">Submission Failed</h2>
            <p className="text-gray-600 mb-6">{errorMessage}</p>

            <button
              onClick={() => setShowErrorModal(false)}
              className="px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}



      {/* Add other sections here (benefits, SEO process, testimonials, etc.) */}

      <Footer />
    </div>
  );
};

export default SocialMediaMarketingPage;
