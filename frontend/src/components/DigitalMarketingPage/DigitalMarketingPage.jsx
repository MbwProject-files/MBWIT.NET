import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { Button } from '../ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { toast } from 'sonner';
import Header from '../Header';
import Footer from '../Footer';
import { Toaster } from '../ui/sonner';
import { useNavigate } from "react-router-dom";
import { CheckCircle, X } from "lucide-react";

import { useEffect } from "react";   // recaptcha 





const DigitalMarketingPage = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });



  const [currentReview, setCurrentReview] = useState(0);

  // Stats data
  const stats = [
    { label: 'Years of Experience', value: '20+', icon: 'Award' },
    { label: 'Clients Served', value: '300+', icon: 'Users' },
    { label: 'Client Retention', value: '95%', icon: 'TrendingUp' },
    { label: 'Campaign Impressions', value: '1M+', icon: 'Target' }
  ];

  // Client logos
  const clients = [
    { name: 'Auro Power Systems', logo: '/img/Digital/1.webp' },
    { name: 'Ms man power ', logo: '/img/Digital/2.webp' },
    { name: 'Etalvis', logo: '/img/Digital/3.webp' },
    { name: 'Sidharism', logo: '/img/Digital/4.webp' },

  ];

  // Digital Marketing Services
  const digitalServices = [
    {
      title: 'Content Creation',
      description: 'Engaging content that tells your brand story',
      icon: 'FileText'
    },
    {
      title: 'Social Media Marketing',
      description: 'Build communities and drive engagement',
      icon: 'Share2'
    },
    {
      title: 'Search Engine Optimization (SEO)',
      description: 'Improving SEO authority by earning high-quality, relevant backlinks from trusted industry and business websites',
      icon: 'Target'
    },
    {
      title: 'Search Engine Marketing',
      description: 'Get found by customers actively searching',
      icon: 'Search'
    },
    {
      title: 'Performance Marketing',
      description: 'Data-driven campaigns that deliver ROI',
      icon: 'BarChart3'
    },
    {
      title: 'Influencer Marketing',
      description: 'Leverage authentic voices to reach audiences',
      icon: 'Users'
    },
    {
      title: 'Meta Ads Marketing',
      description: 'Facebook & Instagram advertising expertise',
      icon: 'Facebook'
    },
    {
      title: 'Google Ads Marketing',
      description: 'PPC campaigns that convert',
      icon: 'Globe'
    },
    {
      title: 'LinkedIn Marketing',
      description: 'B2B marketing that generates leads',
      icon: 'Linkedin'
    },
    {
      title: 'E-Commerce Marketing',
      description: 'Drive sales with targeted campaigns',
      icon: 'ShoppingCart'
    },
    {
      title: 'WhatsApp Marketing',
      description: 'Direct customer engagement via WhatsApp',
      icon: 'MessageCircle'
    },
    {
      title: 'Transactional Mailing Solution',
      description: 'Automate and deliver essential emails with reliability and speed',
      icon: 'MailCheck'
    },
    {
      title: 'Platform-Based Solution',
      description: 'Integrate marketing tools seamlessly across leading digital platforms',
      icon: 'Layers'
    }
  ];

  // Tools we use
  const tools = [
    { name: 'Canva', icon: '/img/Digital/Canva.svg' },
    { name: 'Google Trends', icon: '/img/Digital/trends.svg' },
    { name: 'Google Analytics', icon: '/img/Digital/analysit.svg' },
    { name: 'Google Search Console', icon: '/img/Digital/search.svg' },
    { name: 'Google Tag Manager', icon: '/img/Digital/tag.svg' },
    { name: 'SEMrush', icon: '/img/Digital/SEMrush.svg' },
    { name: 'Ahrefs', icon: '/img/Digital/arefs.svg' },
    { name: 'Meta Ads Manager', icon: '/img/Digital/meta_ads.svg' },
    { name: 'HubSpot', icon: '/img/Digital/Hub.svg' },
    { name: 'Mailchimp', icon: '/img/Digital/mail.svg' },
    { name: 'Looker Studio', icon: '/img/Digital/look.svg' },
    { name: 'Hotjar', icon: '/img/Digital/Hotjar.svg' }
  ];

  // Process steps
  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'Deep dive into your business goals and target audience'
    },
    {
      number: '02',
      title: 'Audience Research',
      description: 'Identify and understand your ideal customers'
    },
    {
      number: '03',
      title: 'Campaign Planning',
      description: 'Create data-driven marketing strategies'
    },
    {
      number: '04',
      title: 'Content Creation',
      description: 'Develop compelling content that converts'
    },
    {
      number: '05',
      title: 'Multi-Channel Execution',
      description: 'Launch campaigns across all relevant platforms'
    },
    {
      number: '06',
      title: 'Monitoring & Optimization',
      description: 'Continuous improvement based on performance data'
    },
    {
      number: '07',
      title: 'Performance Reporting',
      description: 'Transparent reporting with actionable insights'
    },
    {
      number: '08',
      title: 'Growth & Retention',
      description: 'Nurture long-term customer relationships and scale your results'
    }
  ];


  // Client reviews
  const reviews = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO, TechVision Solutions',
      rating: 5,
      review: 'MBW Techimpex transformed our digital presence. Their strategic approach to digital marketing increased our lead generation by 300% in just 6 months!',
      avatar: '/img/Digital/DM_1.webp'
    },
    {
      name: 'Priya Sharma',
      role: 'Marketing Director, Global Retail Inc',
      rating: 5,
      review: 'Outstanding results with our Meta Ads campaigns! The team is professional, responsive, and truly understands how to drive ROI.',
      avatar: '/img/Digital/DM_G1.webp'
    },
    {
      name: 'Vikram Patel',
      role: 'Founder, StartupHub Asia',
      rating: 5,
      review: 'Their expertise in content marketing and SEO helped us achieve first-page rankings for our target keywords. Highly recommended!',
      avatar: '/img/Digital/DM_2.webp'
    },
    {
      name: 'Anita Desai',
      role: 'E-commerce Manager, Fashion Forward',
      rating: 5,
      review: 'MBW helped us scale our e-commerce business with targeted Google Ads. Sales increased by 250% within the first quarter!',
      avatar: '/img/Digital/DM_G2.webp'
    }
  ];

  // FAQs
  const faqs = [
    {
      question: 'What digital marketing services do you offer?',
      answer: 'We offer comprehensive digital marketing services including Social Media Marketing, Search Engine Marketing (SEM), SEO, Content Marketing, Performance Marketing, Influencer Marketing, Meta & Google Ads, LinkedIn Marketing, E-commerce Marketing, and WhatsApp Marketing/API integration.'
    },
    {
      question: 'How long does it take to see results from digital marketing?',
      answer: 'Results vary by channel and strategy. SEO typically shows significant results in 3-6 months, while paid advertising (Google Ads, Meta Ads) can generate leads within weeks. Social media marketing builds momentum over 2-3 months. We provide regular reports to track progress.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We have experience across multiple industries including Technology, E-commerce, Healthcare, Real Estate, Manufacturing, Education, and Professional Services. Our data-driven approach allows us to create effective campaigns for any B2B or B2C business.'
    },
    {
      question: 'Can you manage my social media ads?',
      answer: 'Absolutely! We specialize in managing social media advertising campaigns across Meta (Facebook & Instagram), LinkedIn, X, and other platforms. Our team handles everything from strategy and creative development to campaign optimization and reporting.'
    },
    {
      question: 'How do you measure campaign success?',
      answer: 'We track relevant KPIs based on your goals: website traffic, lead generation, conversion rates, cost per acquisition (CPA), return on ad spend (ROAS), engagement metrics, and more. You receive detailed monthly reports with insights and recommendations for continuous improvement.'
    },
    {
      question: 'Do you require long-term contracts?',
      answer: 'We offer flexible engagement models. While we recommend at least 3-6 months to see meaningful results, we provide both project-based and ongoing retainer options. Our goal is to build long-term partnerships based on results and trust.'
    },
    {
      question: 'How do you improve SEO authority?',
      answer: 'We improve SEO authority by earning high-quality, relevant backlinks from trusted industry and business websites. This link-building strategy, combined with technical optimization and quality content, helps your site rank higher and stay there.'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get recaptcha token
    let token = "";
    try {
      if (window.grecaptcha && window.grecaptcha.getResponse) {
        token = window.grecaptcha.getResponse();
      }
    } catch (error) {
      console.warn("reCAPTCHA not ready or failed to load");
    }

    if (!token) {
      setErrorMessage("Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // Required fields
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMessage("⚠️ Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-growth-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token, // ⬅️ send token
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        // Reset captcha
        window.grecaptcha.reset();
      } else {
        setErrorMessage(result.message || "❌ Sending Failed. Try again.");
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorMessage("⚠️ Server Error. Check backend.");
      setShowErrorModal(true);
    }
  };


  const scrollToContact = () => {
    const element = document.getElementById('contact-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-dm");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <Toaster />

      {/* Hero Section with Contact Form */}
      <section id="contact-form-section" className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                What is <span className="text-blue-600">Digital Marketing</span>?
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Digital Marketing is the art of connecting your brand with the right audience through data-driven strategies, creativity, and technology. We help businesses grow their online presence, generate qualified leads, and drive measurable results across all digital channels.
              </p>
              <Button
                onClick={() => navigate("/contact")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-105"
              >
                Reach Our Experts
              </Button>

            </div>

            {/* Right: Contact Form */}
            <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
                Let's Grow Your Business
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl 
        bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600
        transition peer"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 
        text-gray-500 transition-all pointer-events-none
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 
        peer-valid:top-0 peer-valid:text-xs"
                  >
                    Full Name *
                  </label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl 
        bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600
        transition peer"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 
        text-gray-500 transition-all pointer-events-none
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 
        peer-valid:top-0 peer-valid:text-xs"
                  >
                    Email Address *
                  </label>
                </div>

                {/* Phone */}
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl 
        bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600
        transition peer"
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 
        text-gray-500 transition-all pointer-events-none
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 
        peer-valid:top-0 peer-valid:text-xs"
                  >
                    Phone Number *
                  </label>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl 
        bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600
        transition peer resize-none"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-4 top-4 bg-white px-1 text-gray-500 
        transition-all pointer-events-none
        peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 
        peer-valid:top-1 peer-valid:text-xs"
                  >
                    Message (Optional)
                  </label>
                </div>

                <div className="relative">
                  <div
                    id="recaptcha-dm"
                    className="g-recaptcha"
                    data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                  ></div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 
      text-white py-4 rounded-xl text-lg font-semibold shadow-lg 
      transition-transform hover:scale-[1.03]"
                >
                  Send Enquiry
                </Button>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* About & Experience Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Our Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Data-driven, customer-focused, 360° digital marketing solutions that deliver measurable results for your business.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = Icons[stat.icon];
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4">
                    {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Clients */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-600">Proud to partner with India's most trusted brands</p>
          </div>

          {/* Client Logos Grid */}
          {/* Client Logos Grid */}
          <div className="flex flex-wrap justify-center items-center gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-all group w-40 h-24"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Digital Marketing Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Comprehensive Digital Marketing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end digital marketing solutions tailored to your business goals
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {digitalServices.map((service, index) => {
              const IconComponent = Icons[service.icon];
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 cursor-pointer transform hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                    {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Tools We Use */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Tools That Power Our Digital Marketing</h2>
            <p className="text-xl text-gray-600">
              Our campaigns are powered by industry-leading marketing tools
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {tools.map((tool, index) => {
              const IconComponent = Icons[tool.icon];
              const isImageIcon = tool.icon.endsWith('.svg') || tool.icon.includes('/'); // Detect if it's an image path

              return (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-all"
                >
                  {/* Icon (original color, no hover effect) */}
                  <div className="mb-3">
                    {isImageIcon ? (
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      IconComponent && (
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      )
                    )}
                  </div>

                  {/* Label */}
                  <span className="text-sm font-medium text-gray-800 text-center">
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>



        </div>
      </section>

      {/* Why Your Business Needs Digital Marketing */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative">
              <img
                src="/img/Digital/DM.webp"
                alt="Digital Marketing Growth"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-xl p-6 shadow-xl">
                <div className="text-3xl font-bold">120%</div>
                <div className="text-sm">Average ROI Increase</div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Why Your Business Can't Ignore Digital Marketing
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Build Brand Awareness Faster</h3>
                    <p className="text-gray-600">Reach millions of potential customers across digital platforms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Reach Your Target Audience Effectively</h3>
                    <p className="text-gray-600">Precision targeting ensures your message reaches the right people</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Improve ROI with Data-Backed Insights</h3>
                    <p className="text-gray-600">Make informed decisions based on real-time analytics</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Stay Competitive in Your Industry</h3>
                    <p className="text-gray-600">Keep pace with competitors and capture market share</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Strengthen Customer Relationships</h3>
                    <p className="text-gray-600">Engage with customers at every touchpoint of their journey</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Icons.Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Earn High-Quality Backlinks</h3>
                    <p className="text-gray-600">We’re improving SEO authority by earning high-quality, relevant backlinks from trusted industry and business websites.</p>
                  </div>
                </div>
              </div>
              <Button
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-105"
              >
                Boost Your Business Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Our Proven Digital Marketing Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach that delivers consistent, measurable results
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border-l-4 border-blue-600 hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="text-4xl font-bold text-blue-600 mb-3">{step.number}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Client Reviews Carousel */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">What Our Clients Say</h3>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Icons.Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Icons.CheckCircle className="w-4 h-4 text-blue-600" />
                Verified Google Review
              </div>
            </div>

            <div className="relative min-h-[200px]">
              <div className="text-center">
                <Icons.Quote className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <p className="text-lg text-gray-700 mb-6 italic">"{reviews[currentReview].review}"</p>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={reviews[currentReview].avatar}
                    alt={reviews[currentReview].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">{reviews[currentReview].name}</div>
                    <div className="text-sm text-gray-600">{reviews[currentReview].role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevReview}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all"
              >
                <Icons.ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentReview(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentReview ? 'bg-blue-600 w-6' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </div>
              <button
                onClick={nextReview}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all"
              >
                <Icons.ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our digital marketing services</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gray-50 rounded-lg border border-gray-200 px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's create a custom digital marketing strategy for your business
          </p>
          <Button
            onClick={scrollToContact}
            className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Get Started Today
          </Button>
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


      <Footer />
    </div>
  );
};

export default DigitalMarketingPage;
