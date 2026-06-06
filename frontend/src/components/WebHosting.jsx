import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { Button } from './ui/button';
import { toast } from "sonner";
import { useEffect } from "react";   // recaptcha 
import {
  Monitor,
  ShoppingCart,
  Briefcase,
  FileText,
  Settings,
  Layers,
  Zap,
  CheckCircle,
  X,
  Search,
  Lock,
  Users,
  TrendingUp,
  CheckCircle2,
  MessageSquare
} from 'lucide-react';


import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { useToast } from '../hooks/use-toast';

const WebHosting = () => {
  const { toast } = useToast();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);         //errorModel
  const [errorMessage, setErrorMessage] = useState("");                //errorModel
  const [activeTab, setActiveTab] = useState('ecommerce');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formTitle, setFormTitle] = useState('Web Hosting');

  // Hosting categories data
  const hostingCategories = {
    ecommerce: {
      id: 'ecommerce',
      title: 'E-commerce Hosting',
      icon: 'ShoppingCart',
      intro: 'Powerful hosting solutions designed specifically for online stores. Get the performance, security, and scalability your e-commerce business needs to succeed.',
      types: [
        {
          id: 1,
          title: 'Single Hosting',
          description: 'Perfect for small online stores starting out',
          icon: 'Store',
          features: ['1 Website', '5GB Storage', 'Email Support']
        },
        {
          id: 2,
          title: 'Shared Hosting',
          description: 'Cost-effective solution for growing e-shops',
          icon: 'ShoppingBag',
          features: ['5 Websites', '50GB Storage', 'Free SSL']
        },
        {
          id: 3,
          title: 'VPS Hosting',
          description: 'More control and faster performance',
          icon: 'Boxes',
          features: ['Unlimited Sites', '100GB SSD', 'Dedicated Resources']
        },
        {
          id: 4,
          title: 'Cloud Hosting',
          description: 'Scalable and secure for large stores',
          icon: 'CloudCog',
          features: ['Auto-Scaling', 'CDN Included', '99.9% Uptime']
        }
      ]
    },
    devops: {
      id: 'devops',
      title: 'DevOps Hosting',
      icon: 'Settings',
      intro: 'Enterprise-grade hosting infrastructure with industry-standard control panels and cloud platforms. Built for teams that demand reliability and control.',
      types: [
        {
          id: 1,
          title: 'cPanel',
          description: 'Industry-standard control panel for easy management',
          icon: 'Gauge',
          features: ['User-Friendly', 'One-Click Apps', 'Email Support']
        },
        {
          id: 2,
          title: 'Plesk Panel',
          description: 'Modern interface for Windows & Linux hosting',
          icon: 'PanelTop',
          features: ['Multi-Platform', 'Git Integration', 'Docker Support']
        },
        {
          id: 3,
          title: 'AWS',
          description: 'Amazon Web Services cloud infrastructure',
          icon: 'Cloud',
          features: ['Global CDN', 'Auto-Scaling', 'Enterprise Security']
        },
        {
          id: 4,
          title: 'Azure',
          description: 'Microsoft Azure cloud platform',
          icon: 'CloudUpload',
          features: ['.NET Support', 'Hybrid Cloud', 'AI Integration']
        }
      ]
    },
    commercial: {
      id: 'commercial',
      title: 'Commercial Hosting',
      icon: 'Building2',
      intro: 'Professional hosting solutions for corporate websites, business portfolios, and service brands. Emphasize scalability and brand reliability for your business.',
      types: [
        {
          id: 1,
          title: 'Corporate Hosting',
          description: 'Enterprise-level hosting for corporate websites',
          icon: 'Building',
          features: ['High Performance', 'Premium Support', 'Advanced Security']

        },
        {
          id: 2,
          title: 'Business Portfolio',
          description: 'Showcase your business with style and speed',
          icon: 'Briefcase',
          features: ['Fast Loading', 'Custom Domain', 'Professional Email']
        },
        {
          id: 3,
          title: 'Service Brand',
          description: 'Perfect for service-based businesses',
          icon: 'Award',
          features: ['Booking Systems', 'CRM Integration', 'Analytics']
        },
        {
          id: 4,
          title: 'Multi-Site',
          description: 'Manage multiple commercial sites efficiently',
          icon: 'Network',
          features: ['Centralized Control', 'Bulk Updates', 'Cost Effective']
        }
      ]
    },
    development: {
      id: 'development',
      title: 'Development Hosting',
      icon: 'Code',
      intro: 'Optimized hosting environments for developers and testers. Support for multiple tech stacks, staging environments, and seamless version control integration.',
      types: [
        {
          id: 1,
          title: 'Staging Environment',
          description: 'Test before you deploy to production',
          icon: 'TestTube',
          features: ['Git Integration', 'Isolated Testing', 'Easy Rollback']
        },
        {
          id: 2,
          title: 'Multi-Stack Support',
          description: 'Node.js, Python, PHP, Ruby support',
          icon: 'Layers',
          features: ['Multiple Runtimes', 'Custom Config', 'SSH Access']
        },
        {
          id: 3,
          title: 'Dev Sandbox',
          description: 'Experiment freely in isolated environments',
          icon: 'FlaskConical',
          features: ['Full Root Access', 'Custom Installs', 'Snapshot Backups']
        },
        {
          id: 4,
          title: 'CI/CD Hosting',
          description: 'Continuous integration and deployment ready',
          icon: 'GitBranch',
          features: ['Auto Deploy', 'Webhook Support', 'Build Pipelines']
        }
      ]
    },
    wordpress: {
      id: 'wordpress',
      title: 'WordPress Hosting',
      icon: 'FileCode',
      intro: 'Specialized hosting optimized for WordPress performance. Get lightning-fast speeds, one-click installation, and free SSL certificates for your WordPress sites.',
      types: [
        {
          id: 1,
          title: 'Basic WordPress',
          description: 'Perfect for blogs and personal sites',
          icon: 'FileText',
          features: ['One-Click Install', 'Auto Updates', 'Fast Loading Speed']
        },
        {
          id: 2,
          title: 'Managed WordPress',
          description: 'Fully managed WordPress hosting',
          icon: 'Shield',
          features: ['Auto Backups', 'Security Scans', 'Expert Support']
        },
        {
          id: 3,
          title: 'WooCommerce',
          description: 'Optimized for WordPress e-commerce',
          icon: 'ShoppingCart',
          features: ['WooCommerce Ready', 'Payment Gateway', 'High Traffic']
        },
        {
          id: 4,
          title: 'Multisite WordPress',
          description: 'Host multiple WordPress sites efficiently',
          icon: 'FolderTree',
          features: ['Network Setup', 'Shared Themes', 'Central Management']
        }
      ]
    }
  };

  // Comparison table data
  const comparisonData = {
    headers: ['Feature', 'Single', 'Shared', 'VPS', 'Cloud'],
    rows: [
      { feature: 'Storage Space', single: '5 GB', shared: '50 GB', vps: '100 GB SSD', cloud: 'Scalable' },
      { feature: 'Bandwidth', single: '50 GB', shared: 'Unmetered', vps: 'Unmetered', cloud: 'Unlimited' },
      { feature: 'SSL Support', single: 'No SSL', shared: 'Free SSL', vps: 'Free SSL', cloud: 'Free SSL' },
      { feature: 'Control Panel', single: 'Limited', shared: 'cPanel', vps: 'Full cPanel', cloud: 'Custom Panel' },
      { feature: ' Support', single: 'Email', shared: 'Email', vps: 'Priority Phone', cloud: 'Dedicated Manager' },
      // { feature: 'Price per Month', single: '₹299', shared: '₹599', vps: '₹1,499', cloud: '₹2,999' }
    ],
    plans: [
      { id: 'single', name: 'Single', popular: false },
      { id: 'shared', name: 'Shared', popular: true },
      { id: 'vps', name: 'VPS', popular: false },
      { id: 'cloud', name: 'Cloud', popular: false }
    ]
  };

  // Why Choose Us points
  const whyChooseUs = [
    {
      icon: 'Shield',
      title: '99.9% Uptime Guarantee',
      description: 'Your website stays online when your customers need it'
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast Speed',
      description: 'Optimized servers for blazing fast page load times'
    },
    {
      icon: 'Lock',
      title: 'Free SSL Certificate',
      description: 'Secure your site with industry-standard encryption'
    },
    {
      icon: 'HeadphonesIcon',
      title: 'Expert Support',
      description: 'Round-the-clock assistance from our hosting experts'
    }
  ];

  // Benefits data
  const benefits = [
    'Blazing-fast website performance',
    '99.9% uptime guarantee',
    'Free SSL certificate included',
    'Easy cPanel management',
    '1-click WordPress installer',
    'Unlimited bandwidth and storage',
    'Expert support'
  ];
  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Amit Patel',
      position: 'CEO, TechStart India',
      image: '/img/Web/Web_M1.webp',
      quote: 'MBW Techimpex hosting services have been exceptional. Our website loads incredibly fast and we have never experienced any downtime. Their support team is always ready to help.'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      position: 'E-commerce Manager, Fashion Hub',
      image: '/img/Web/Web_G1.webp',
      quote: 'Switching to MBW was the best decision for our online store. The performance improvement was immediate, and our customers noticed the difference. Highly recommended!'
    },
    {
      id: 3,
      name: 'Rahul Sharma',
      position: 'Founder, Digital Solutions',
      image: '/img/Web/Web_M2.webp',
      quote: 'Professional hosting at affordable prices. The migration process was seamless, and the technical support team went above and beyond to ensure everything worked perfectly.'
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: 'What is web hosting and why do I need it?',
      answer: 'Web hosting is a service that stores your website files on a server, making them accessible on the internet 24/7. Without hosting, your website cannot be viewed online. We provide reliable, fast, and secure hosting infrastructure so your website is always available to your visitors.'
    },
    {
      question: 'What type of hosting is right for my website?',
      answer: 'It depends on your needs. Shared hosting is perfect for small to medium websites and blogs. If you have high traffic or need more resources, VPS or dedicated hosting would be better. Our team can help you choose the right plan based on your specific requirements.'
    },

    {
      question: 'Can I upgrade my hosting plan later?',
      answer: 'Absolutely! As your website grows, you can easily upgrade to a higher plan with more resources. The upgrade process is seamless, and our team will assist you to ensure there is no downtime during the transition.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer technical support via email, phone, and live chat. Our hosting experts are always available to help you with any issues, from setup to troubleshooting. We also provide free website migration assistance for new customers.'
    },
    {
      question: 'Do you provide a free SSL certificate?',
      answer: 'Yes! All our hosting plans include a free SSL certificate to keep your website secure and build trust with your visitors. Installation is automatic, and your site will always load via HTTPS.'
    },
    {
      question: 'Is website migration included with your hosting?',
      answer: 'Yes, we offer free website migration assistance for all new customers. Our team will safely transfer your website, emails, and databases from your old host to our servers without any downtime.'
    }
  ];

  // Handle testimonial navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get reCAPTCHA token
    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("⚠️ Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-hosting-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token, // ✅ send to backend
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);

        // Reset fields
        setFormData({
          name: "",
          email: "",
          message: "",
        });

        // Reset Google reCAPTCHA
        window.grecaptcha.reset();
      } else {
        setErrorMessage(result.message || "❌ Sending failed. Please try again later.");
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorMessage("⚠️ Server Error: " + error.message);
      setShowErrorModal(true);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-hosting");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);



  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      {/* 1. Intro Section - What is Web Hosting */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                What is Web Hosting?
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Web hosting is a service that makes your website accessible on the internet. Think of it as renting space on a powerful computer (server) that's always connected to the internet. Your website files, images, and data are stored on this server, allowing visitors from anywhere in the world to access your site 24/7.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                With our reliable hosting infrastructure, 99.9% uptime guarantee, and blazing-fast servers, your website will always be available when your customers need it. We handle all the technical details so you can focus on growing your business.
              </p>
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105"
              >
                Get Started Today
              </Button>
            </div>

            {/* Right Animation/Image */}
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1569660424259-87e64a80f6fc?w=800&h=600&fit=crop"
                  alt="Web Hosting Infrastructure"
                  loading="lazy"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Floating elements for visual interest */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-75"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Types of Web Hosting - Comprehensive Section */}
      <section className="py-20 bg-gradient-to-br from-white via-blue-50/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Types of Web Hosting
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find the perfect hosting type for your website needs
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {Object.values(hostingCategories).map((category) => {
              const IconComponent = Icons[category.icon];
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === category.id
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                  {category.title}
                </button>
              );
            })}
          </div>

          {/* Active Category Content */}
          {Object.values(hostingCategories).map((category) => {
            if (activeTab !== category.id) return null;
            const CategoryIcon = Icons[category.icon];

            return (
              <div key={category.id} className="animate-fadeIn">
                {/* Category Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 mb-12 text-white">
                  <div className="flex items-start gap-4">
                    {CategoryIcon && (
                      <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <CategoryIcon className="w-8 h-8" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-3">{category.title}</h3>
                      <p className="text-blue-100 text-lg leading-relaxed">{category.intro}</p>
                    </div>
                  </div>
                </div>

                {/* Hosting Types Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {category.types.map((type) => {
                    const TypeIcon = Icons[type.icon];
                    return (
                      <div
                        key={type.id}
                        className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                      >
                        <div className="flex flex-col h-full">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            {TypeIcon && <TypeIcon className="w-7 h-7 text-blue-600" />}
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {type.title}
                          </h4>
                          <p className="text-gray-600 text-sm mb-4 flex-grow">
                            {type.description}
                          </p>
                          <div className="space-y-2 pt-4 border-t border-gray-100">
                            {type.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <Icons.Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Get Started CTA */}
                <div className="text-center">
                  <Button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-md"
                  >
                    Get Started with {category.title}
                  </Button>
                </div>
              </div>
            );
          })}

          {/* Compare Plans Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Compare Hosting Plans
              </h3>
              <p className="text-lg text-gray-600">
                Choose the plan that best fits your needs
              </p>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-hidden rounded-2xl border border-gray-200 shadow-xl">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 to-blue-700">
                    {comparisonData.headers.map((header, idx) => (
                      <th
                        key={idx}
                        className="px-6 py-4 text-left text-white font-bold text-lg first:rounded-tl-2xl last:rounded-tr-2xl"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {comparisonData.rows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-gray-700">{row.single}</td>
                      <td className="px-6 py-4 text-gray-700 bg-blue-50/30">{row.shared}</td>
                      <td className="px-6 py-4 text-gray-700">{row.vps}</td>
                      <td className="px-6 py-4 text-gray-700">{row.cloud}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-gray-900">Choose Plan</td>
                    {comparisonData.plans.map((plan) => (
                      <td key={plan.id} className={`px-6 py-6 ${plan.popular ? 'bg-blue-50/50' : ''}`}>
                        <Button
                          onClick={() => {
                            setFormTitle(`${plan.name} Web Hosting`);
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`w-full ${plan.popular
                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                            : 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300'
                            } px-4 py-2 rounded-lg font-semibold transition-all`}
                        >
                          {plan.popular ? 'Most Popular' : 'Select Plan'}
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="lg:hidden space-y-6">
              {comparisonData.plans.map((plan) => {
                const planData = {
                  single: comparisonData.rows.map(r => ({ feature: r.feature, value: r.single })),
                  shared: comparisonData.rows.map(r => ({ feature: r.feature, value: r.shared })),
                  vps: comparisonData.rows.map(r => ({ feature: r.feature, value: r.vps })),
                  cloud: comparisonData.rows.map(r => ({ feature: r.feature, value: r.cloud }))
                };

                return (
                  <div
                    key={plan.id}
                    className={`rounded-xl border-2 overflow-hidden ${plan.popular ? 'border-blue-600 shadow-xl' : 'border-gray-200 shadow-md'
                      }`}
                  >
                    <div className={`p-4 ${plan.popular ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-900'}`}>
                      <h4 className="text-xl font-bold text-center">
                        {plan.name} Hosting
                        {plan.popular && <span className="ml-2 text-sm">⭐ Popular</span>}
                      </h4>
                    </div>
                    <div className="bg-white p-6 space-y-3">
                      {planData[plan.id].map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                          <span className="font-medium text-gray-700">{item.feature}</span>
                          <span className="text-gray-900 font-semibold">{item.value}</span>
                        </div>
                      ))}
                      <Button
                        onClick={() => {
                          setFormTitle(`${plan.name} Web Hosting`);
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-full mt-4 ${plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300'
                          } px-4 py-3 rounded-lg font-semibold transition-all`}
                      >
                        Choose {plan.name}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Why Choose Us?
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChooseUs.map((item, index) => {
                const IconComponent = Icons[item.icon];
                return (
                  <div
                    key={index}
                    className="text-center p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all group"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      {IconComponent && <IconComponent className="w-8 h-8 text-blue-600" />}
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Benefits List */}
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Benefits of Our Web Hosting
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                      <Icons.Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Comparison Visual */}
            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1616506436028-1980ead3ebe7?w=800&h=600&fit=crop"
                  alt="Professional Hosting Infrastructure"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-600">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  You vs. Our Professional Hosting
                </h3>
                <div className="space-y-3 text-gray-600">
                  <p className="flex items-center gap-2">
                    <Icons.X className="w-5 h-5 text-red-500" />
                    <span className="line-through">Slow load times and frequent downtime</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Icons.Check className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Lightning-fast speeds with 99.9% uptime</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Icons.X className="w-5 h-5 text-red-500" />
                    <span className="line-through">Limited support and resources</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Icons.Check className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Expert support and scalable resources</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by businesses across industries
            </p>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-100">
              <div className="flex flex-col items-center text-center space-y-6">
                {/* Quote Icon */}
                <Icons.Quote className="w-12 h-12 text-blue-600" />

                {/* Testimonial Content */}
                <p className="text-xl text-gray-700 leading-relaxed max-w-2xl">
                  "{testimonials[currentTestimonial].quote}"
                </p>

                {/* Client Info */}
                <div className="flex flex-col items-center space-y-3">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[currentTestimonial].position}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
            >
              <Icons.ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
            >
              <Icons.ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${index === currentTestimonial
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our web hosting
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-xl border border-gray-200 px-6 hover:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-blue-600 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Get in Touch
            </h2>
            <p className="text-xl text-blue-100">
              Have questions? We're here to help you get started
            </p>
          </div>

          <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
              {formTitle}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Full Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs"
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
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label
                  htmlFor="email"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs"
                >
                  Email Address *
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all pointer-events-none
        peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs"
                >
                  Message *
                </label>
              </div>

              <div className="relative">
                <div
                  id="recaptcha-hosting"
                  className="g-recaptcha"
                  data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                ></div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className=" bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              >
                Send Message
              </Button>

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

            <h2 className="text-2xl font-bold text-blue-700 mb-2">Message Sent!</h2>
            <p className="text-gray-600 mb-6">Our team will contact you soon.</p>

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

    </div>
  );
};

export default WebHosting;
