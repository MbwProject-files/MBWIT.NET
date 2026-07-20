import React, { useState } from 'react';
import {
  ShoppingCart,
  Store,
  CreditCard,
  Truck,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Settings,
  Database,
  Users
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { Button } from './ui/button';

const EcommercePage = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projectGallery = {
    1: [ // Automotive
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503376762391-447545e7fc51?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop'
    ],
    2: [ // Food
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop'
    ],
    3: [ // Gifts
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511216335778-7cb8f49fa7a3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1608755728617-aefab37d2edd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1577054489370-128a3f8c8574?w=800&h=600&fit=crop'
    ]
  };

  // E-commerce Platforms
  const platforms = [
    {
      name: 'Shopify Development',
      description: 'Fully hosted, scalable, and customizable e-commerce solution for fast-growing brands.',
      icon: <ShoppingCart className="w-10 h-10" />,
      color: 'from-green-50 to-emerald-100'
    },
    {
      name: 'WooCommerce',
      description: 'Flexible and open-source platform built on WordPress for total control over your store.',
      icon: <Store className="w-10 h-10" />,
      color: 'from-purple-50 to-fuchsia-100'
    },
    {
      name: 'Custom E-commerce',
      description: 'Tailor-made e-commerce applications built from scratch to meet unique business requirements.',
      icon: <Settings className="w-10 h-10" />,
      color: 'from-blue-50 to-cyan-100'
    }
  ];

  // Benefits
  const benefits = [
    {
      title: 'Secure Payment Gateways',
      description: 'Integration with trusted payment providers for safe and seamless transactions.',
      icon: <CreditCard className="w-6 h-6" />
    },
    {
      title: 'Inventory Management',
      description: 'Real-time stock tracking, order fulfillment, and automated notifications.',
      icon: <Database className="w-6 h-6" />
    },
    {
      title: 'Mobile-Optimized Design',
      description: 'Flawless shopping experience across all devices and screen sizes.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'High Performance & Speed',
      description: 'Lightning-fast load times to prevent cart abandonment and boost conversions.',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Robust Data Security',
      description: 'Advanced encryption and SSL to protect customer data and build trust.',
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: 'Shipping & Logistics Integrations',
      description: 'Automated shipping rates, label printing, and tracking updates.',
      icon: <Truck className="w-6 h-6" />
    }
  ];

  // Why Choose Us
  const whyChooseUs = [
    {
      feature: 'End-to-End Development',
      value: 'From ideation to launch, we handle design, development, and deployment.'
    },
    {
      feature: 'SEO-Friendly Architecture',
      value: 'Built-in SEO best practices to help your store rank higher on search engines.'
    },
    {
      feature: 'Scalable Solutions',
      value: 'E-commerce stores designed to grow with your business and handle peak traffic.'
    },
    {
      feature: 'Conversion Rate Optimization',
      value: 'Intuitive UI/UX and seamless checkout flows to maximize sales.'
    },
    {
      feature: '24/7 Ongoing Support',
      value: 'Dedicated maintenance and troubleshooting to keep your store running 24/7.'
    }
  ];

  // FAQs
  const faqs = [
    {
      question: 'Which e-commerce platform is right for my business?',
      answer: 'It depends on your specific needs, budget, and scale. We typically recommend Shopify for quick setup and ease of use, WooCommerce for content-heavy stores, and Custom builds for unique, complex requirements.'
    },
    {
      question: 'Can you integrate my store with my existing ERP/CRM?',
      answer: 'Yes, we can seamlessly integrate your e-commerce platform with third-party tools, including ERPs, CRMs, accounting software, and marketing automation platforms.'
    },
    {
      question: 'How long does it take to launch an e-commerce website?',
      answer: 'A standard store can take 4-6 weeks to launch. More complex, custom implementations may take 2-3 months depending on features and integrations.'
    },
    {
      question: 'Will my e-commerce site be mobile-friendly?',
      answer: 'Absolutely. All our e-commerce websites are fully responsive and optimized for mobile devices to provide a flawless shopping experience.'
    },
    {
      question: 'Do you provide support after the website is launched?',
      answer: 'Yes, we offer ongoing maintenance, security updates, and technical support to ensure your store continues to operate smoothly.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* 1. Intro Section - E-commerce Development */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                E-commerce Development Solutions
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Transform your retail business with high-performance, scalable, and secure online stores. We build e-commerce experiences that drive sales and engage customers.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you need a custom-built solution from scratch or a robust setup on platforms like Shopify or WooCommerce, our expert team delivers tailored stores designed to convert visitors into loyal buyers.
              </p>
              <Button
                onClick={() => scrollToSection('platforms')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105"
              >
                Explore Solutions
              </Button>
            </div>

            {/* Right Animation/Image */}
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/img/E-commerce/E-commerce.png"
                  alt="E-commerce Store Development"
                  loading="lazy"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Floating elements for visual interest */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-600 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-400 rounded-full opacity-20 animate-pulse delay-75"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. E-commerce Projects Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Our E-commerce Projects Completed
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcasing successful online stores that deliver real business results
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {[
              {
                id: 1,
                title: 'Car Industry E-commerce',
                category: 'Automotive',
                image: '/img/E-commerce/Car_addon_logo.jpg',
                description: 'Complete e-commerce platform for automotive parts and accessories',
                objectFit: 'object-contain p-4',
                bgColor: 'bg-white'
              },
              {
                id: 2,
                title: 'Food Industry E-commerce',
                category: 'Food & Beverage',
                image: '/img/E-commerce/csf_logo.webp',
                description: 'Online ordering and delivery platform for the food industry',
                objectFit: 'object-contain p-4',
                bgColor: 'bg-white'
              },
              {
                id: 3,
                title: 'Gift Items E-commerce',
                category: 'Retail & Gifts',
                image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&h=600&fit=crop',
                description: 'Customized gifting platform with personalized wrapping and delivery options',
                objectFit: 'object-cover',
                bgColor: 'bg-gray-100'
              }
            ].map((project) => (
              <div
                key={project.id}
                onClick={() => {
                  setActiveCategory(activeCategory === project.id ? null : project.id);
                  if (activeCategory !== project.id) {
                    setTimeout(() => {
                      const element = document.getElementById('project-gallery');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 150);
                  }
                }}
                className={`group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${activeCategory === project.id ? 'border-indigo-600' : 'border-transparent'}`}
              >
                <div className={`relative overflow-hidden aspect-video ${project.bgColor}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={`w-full h-full ${project.objectFit} group-hover:scale-110 transition-transform duration-500`}
                  />
                  <div className={`absolute inset-0 transition-all duration-300 flex items-center justify-center ${activeCategory === project.id ? 'bg-indigo-600/20' : 'bg-indigo-600/0 group-hover:bg-indigo-600/90'}`}>
                    <div className={`transition-opacity duration-300 text-center px-6 ${activeCategory === project.id ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}>
                      <p className="text-white text-lg font-semibold mb-3">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-full mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Gallery based on selection */}
          {activeCategory && (
            <div id="project-gallery" className="mt-12 animate-fadeIn transition-all duration-500">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                Project Gallery
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {projectGallery[activeCategory].map((imgUrl, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden shadow-md aspect-[4/3] group cursor-pointer relative">
                    <img 
                      src={imgUrl} 
                      alt={`Gallery image ${idx + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Platforms Section */}
      <section id="platforms" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              E-commerce Platforms We Master
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage top-tier platforms to build stores that suit your business model perfectly.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className={`group bg-gradient-to-br ${platform.color} rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-gray-200 transform hover:-translate-y-2`}
              >
                <div className="flex flex-col space-y-6 items-center text-center">
                  <div className="text-indigo-600 drop-shadow-md">
                    {platform.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors">
                      {platform.name}
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      {platform.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Key Features of Our E-commerce Stores
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-5 p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <div className="text-indigo-600">{benefit.icon}</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose Us for E-commerce?
            </h2>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-indigo-100">
            <div className="space-y-6">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row md:items-center gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-indigo-600"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.feature}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-xl border border-gray-200 px-8 hover:border-indigo-300 transition-all shadow-sm hover:shadow-md"
              >
                <AccordionTrigger className="text-left text-xl font-semibold text-gray-900 hover:text-indigo-600 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 text-lg leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default EcommercePage;
