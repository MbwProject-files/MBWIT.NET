import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Icons from 'lucide-react';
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
} from './ui/accordion';

const WebsiteDevelopment = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    businessName: '',
    message: ''
  });

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ 1. Get reCAPTCHA token
    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // ✅ 2. Validate required fields
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("⚠️ Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      // ✅ 3. Send data + token to backend
      const response = await fetch("/api/send-business-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,
        }),
      });

      const result = await response.json();

      // ✅ 4. Handle success
      if (result.success) {
        setShowSuccessModal(true);

        setFormData({
          name: "",
          phone: "",
          email: "",
          businessName: "",
          message: "",
        });

        // Reset reCAPTCHA
        window.grecaptcha.reset();
      } else {
        setErrorMessage(result.message || "❌ Sending failed. Please try again.");
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorMessage("⚠️ Server Error: " + error.message);
      setShowErrorModal(true);
    }
  };


  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Website Solutions Data
  const solutions = [
    {
      title: 'Business Websites',
      description: 'Professional sites that represent your brand online.',
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      title: 'E-Commerce Websites',
      description: 'Complete online store setup with secure payment systems.',
      icon: <ShoppingCart className="w-6 h-6" />
    },
    {
      title: 'Portfolio Websites',
      description: 'Showcase your achievements, projects, and professional identity.',
      icon: <Layers className="w-6 h-6" />
    },
    {
      title: 'Landing Pages',
      description: 'High-conversion pages built for marketing and campaigns.',
      icon: <FileText className="w-6 h-6" />
    },
    {
      title: 'CMS Websites',
      description: 'Easy-to-manage websites with content management systems.',
      icon: <Settings className="w-6 h-6" />
    },
    {
      title: 'Custom Web Apps',
      description: 'Tailored solutions for business operations and workflows.',
      icon: <Monitor className="w-6 h-6" />
    }
  ];

  // Why Choose Us Data
  const features = [
    {
      title: 'Modern & Responsive Design',
      description: 'Optimized for all devices, screens, and browsers.',
      icon: <Monitor className="w-6 h-6" />
    },
    {
      title: 'SEO-Friendly Structure',
      description: 'Built to rank better on search engines.',
      icon: <Search className="w-6 h-6" />
    },
    {
      title: 'Fast & Secure Performance',
      description: 'Clean code and reliable infrastructure.',
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: 'Brand-Focused UI/UX',
      description: 'Design that aligns with your business identity.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'Full Support & Maintenance',
      description: 'Continuous improvements and updates.',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Scalable Architecture',
      description: 'Built to grow with your business without performance loss.',
      icon: <Layers className="w-6 h-6" />
    }
  ];

  // Process Steps
  const processSteps = [
    {
      number: '01',
      title: 'Requirement Gathering',
      description: 'Understand your brand and goals.'
    },
    {
      number: '02',
      title: 'Design + Wireframes',
      description: 'Create visual layout and user flow.'
    },
    {
      number: '03',
      title: 'Development & Testing',
      description: 'Build optimized pages with testing.'
    },
    {
      number: '04',
      title: 'Deployment & Support',
      description: 'Launch your site with ongoing maintenance.'
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      name: 'Vijay',
      role: 'Company Owner',
      text: 'The website exceeded our expectations and improved our brand image.'
    },
    {
      name: 'Lakshmi',
      role: 'Marketing Lead',
      text: 'Clean design, responsive team, and timely delivery.'
    },
    {
      name: 'Arun',
      role: 'Startup Founder',
      text: 'Professional communication and reliable long-term support.'
    }
  ];

  // FAQ Data
  const faqs = [
    {
      question: 'How long does it take to complete a website?',
      answer: 'Timeline depends on features, typically 1–4 weeks.'
    },
    {
      question: 'Do you handle hosting and domain setup?',
      answer: 'Yes, we provide end-to-end support including hosting & domain configuration.'
    },
    {
      question: 'Can I update my website later?',
      answer: 'Yes, we offer CMS options and post-launch support.'
    },
    {
      question: 'Do you provide content writing?',
      answer: 'Yes, professional content writing can be added based on requirement.'
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer: 'Yes, all websites we build are fully responsive and optimized for all screen sizes.'
    },
    {
      question: 'Can you integrate payment gateways or third-party tools?',
      answer: 'Yes, we can integrate payment gateways, CRM systems, WhatsApp chat, analytics, and other services.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-dev");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background - Using GIF */}
        <div className="absolute inset-0 z-0">
          {/* Performance Tip: Replacing GIF with high-res static image or optimized video improves PageSpeed */}
          <img
            src="https://images.unsplash.com/photo-1569660424259-87e64a80f6fc?w=800&h=600&fit=crop"
            alt="Web Hosting Infrastructure"
            loading="lazy"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="space-y-6 animate-fadeIn">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Professional Website Development <br className="hidden sm:block" />
              <span className="text-blue-300">for Your Business</span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-50 max-w-4xl mx-auto leading-relaxed">
              We build modern, responsive, and high-performance websites tailored to your brand.
              Whether you are establishing your first online presence or upgrading an existing site,
              we ensure a seamless user experience with clean, efficient design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                // onClick={() => scrollToSection('solutions')}
                onClick={() => navigate('/portfolio')}
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105"
              >
                View Our Work
              </Button>
              <Button
                onClick={() => navigate('/contact')}
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Contact Us
              </Button>

            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Website Solutions Section */}
      <section id="solutions" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Custom Website Solutions That Fit Your Needs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We develop websites for various business goals and industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition-colors shadow-md">
                    <div className="text-white">{solution.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose Our Development Services?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <div className="text-blue-600">{feature.icon}</div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              How We Work
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 h-full border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-white">{step.number}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <MessageSquare className="w-10 h-10 text-blue-600 mb-4" />
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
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
                className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-lg border border-gray-200 px-6 hover:border-blue-300 transition-all"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-blue-600 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Let's Build Your Website
            </h2>
          </div>

          <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
              Business Inquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Full Name *
                </label>
              </div>

              {/* Phone */}
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Phone *
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Email *
                </label>
              </div>

              {/* Business Name */}
              <div className="relative">
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Business Name *
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer resize-none"
                />
                <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 pointer-events-none transition-all
            peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs">
                  Requirement Message (Optional)
                </label>
              </div>

              <div className="relative">
                <div
                  id="recaptcha-dev"
                  className="g-recaptcha"
                  data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                ></div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              >
                Submit Inquiry
              </Button>
            </form>



          </div>
        </div>
      </section>

      {/* Success Popup */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center">
            <CheckCircle className="w-12 h-12 mx-auto text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold text-blue-700 mb-2">Message Sent Successfully!</h2>
            <p className="text-gray-600 mb-6">We will get back to you shortly.</p>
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

export default WebsiteDevelopment;
