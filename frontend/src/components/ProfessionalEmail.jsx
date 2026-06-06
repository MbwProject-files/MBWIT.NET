import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { useEffect } from "react";   // recaptcha 
import { CheckCircle, X } from "lucide-react";
import {
  Mail,
  Shield,
  Users,
  Cloud,
  Server,
  CheckCircle2,
  MessageSquare,
  TrendingUp,
  Settings,
  Lock,
  Database,
  Zap
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const ProfessionalEmail = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    numberOfUsers: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };



  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!formData.name || !formData.email) {
  //     toast("⚠️ Please fill in all required fields.", { style: { color: "red" } });
  //     return;
  //   }

  //   try {
  //     const response = await fetch("http://localhost:5000/send-business-email-request", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(formData),
  //     });

  //     const result = await response.json();

  //     if (result.success) {
  //       setShowSuccessModal(true);
  //       setFormData({
  //         name: "",
  //         email: "",
  //         companyName: "",
  //         numberOfUsers: "",
  //         message: "",
  //       });
  //     } else {
  //       toast("❌ Sending Failed. Please try again later.", { style: { color: "red" } });
  //     }
  //   } catch (error) {
  //     toast("⚠️ Server Error. Check backend.", { style: { color: "red" } });
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ⛔ Get reCAPTCHA token
    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // ⛔ Required fields
    if (!formData.name || !formData.email) {
      setErrorMessage("⚠️ Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-business-email-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,   // ✅ Send token to backend
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);

        setFormData({
          name: "",
          email: "",
          companyName: "",
          numberOfUsers: "",
          message: "",
        });

        window.grecaptcha.reset(); // reset widget
      } else {
        setErrorMessage(result.message || "❌ Sending Failed. Please try again later.");
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorMessage("⚠️ Server Error. Check backend.");
      setShowErrorModal(true);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const GoogleLogo = () => (
    <img
      src="/img/logo/google.svg"
      alt="Google Workspace Logo"
      className="w-15 h-15"
    />
  );

  const MicrosoftLogo = () => (
    <img
      src="/img/logo/Microsoft.svg"
      alt="Google Workspace Logo"
      className="w-14 h-auto"
    />
  );

  const RediffLogo = () => (
    <img
      src="/img/logo/rediff.webp"
      alt="Google Workspace Logo"
      className="w-14 h-auto"
    />
  );
  const ZohoLogo = () => (
    <img
      src="/img/logo/zoho1.svg"
      alt="Google Workspace Logo"
      className="w-14 h-auto"
    />
  );
  const HostingerLogo = () => (
    <img
      src="/img/logo/hostinger.svg"
      alt="Google Workspace Logo"
      className="w-14 h-auto"
    />
  );
  const GodaddyLogo = () => (
    <img
      src="/img/logo/Godad.webp"
      alt="Google Workspace Logo"
      className="w-14 h-auto"
    />
  );


  // Email Providers Data
  const emailProviders = [
    {
      name: 'Google Workspace',
      description: 'Secure, cloud-based collaboration suite with Gmail.',
      //icon: <Mail className="w-6 h-6" />,
      icon: <GoogleLogo />,
      color: 'from-red-50 to-orange-50'
    },
    {
      name: 'Microsoft 365 Emails',
      description: 'Professional Outlook email with Microsoft Office tools.',
      icon: < MicrosoftLogo />,
      color: 'from-blue-50 to-cyan-50'
    },
    {
      name: 'Rediff Business Mail',
      description: 'Reliable email hosting suitable for SME communication needs.',
      icon: <RediffLogo />,
      color: 'from-green-50 to-emerald-50'
    },
    {
      name: 'Zoho Mail',
      description: 'Cost-effective business email with privacy-focused cloud apps.',
      icon: <ZohoLogo />,
      color: 'from-yellow-50 to-amber-50'
    },

    {
      name: 'Hostinger Email',
      description: 'Affordable professional email hosting with simple management.',
      icon: <HostingerLogo />,
      color: 'from-purple-50 to-violet-50'
    },
    {
      name: 'GoDaddy Email',
      description: 'Easy domain-linked business email for quick setup.',
      icon: <GodaddyLogo />,
      color: 'from-pink-50 to-rose-50'
    }
  ];

  // Why Professional Emails Matter
  const benefits = [
    {
      title: 'Builds Trust & Credibility',
      description: 'Customers trust domain-based emails (e.g., you@yourcompany.com).',
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    {
      title: 'Better Organization & Security',
      description: 'Professional email providers offer spam, threat & malware protection.',
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: 'Collaborative Tools Included',
      description: 'Calendars, shared drives, team chat, documents, video meetings.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'Easy Scalability',
      description: 'Add users and departments anytime.',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Full Data Backup & Recovery',
      description: 'Prevent data loss and communication gaps.',
      icon: <Database className="w-6 h-6" />
    },
    {
      title: 'Admin Control & User Management',
      description: 'Centralized control to add, remove, or manage user access securely.',
      icon: <Settings className="w-6 h-6" />
    }
  ];

  // Why Choose Us
  const whyChooseUs = [
    {
      feature: 'Smooth Setup & Migration',
      value: 'We configure and migrate email systems with zero downtime.'
    },
    {
      feature: 'DNS & Domain Integration',
      value: 'Professional linking with your domain and hosting.'
    },
    {
      feature: 'User Account & Admin Panel Setup',
      value: 'Create and organize user mailboxes and permissions.'
    },
    {
      feature: 'Security Configuration',
      value: 'SPF, DKIM, DMARC setup to avoid spam & spoofing.'
    },
    {
      feature: 'On-Going Support',
      value: 'Dedicated support for changes, troubleshooting & training.'
    }
  ];

  // Pricing Plans
  const pricingPlans = [
    {
      name: 'Starter Team',
      users: '1–5 users',
      icon: <Users className="w-8 h-8" />,
      features: ['Basic email setup', 'Domain integration', 'Email support']
    },
    {
      name: 'Growing Business',
      users: '6–25 users',
      icon: <TrendingUp className="w-8 h-8" />,
      features: ['Advanced features', 'Priority support', 'Custom training']
    },
    {
      name: 'Enterprise / Corporate',
      users: '25+ users',
      icon: <Server className="w-8 h-8" />,
      features: ['Full customization', 'Priority support', 'Dedicated manager']
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Anitha',
      role: 'HR Lead',
      text: 'Our communication improved after shifting to Google Workspace through their setup support.'
    },
    {
      name: 'Manoj',
      role: 'Director',
      text: 'They helped us migrate from personal Gmail to Microsoft 365 without downtime.'
    },
    {
      name: 'Bala',
      role: 'Small Business Owner',
      text: 'Zoho email deployment was smooth and well-explained.'
    }
  ];

  // FAQs
  const faqs = [

    {
      question: 'Will my email be under my business ownership?',
      answer: 'Yes. You will have full access and admin control of accounts.'
    },
    {
      question: 'Do you configure spam and security filters?',
      answer: 'Yes. We set up SPF, DKIM, and DMARC for safe email delivery.'
    },
    {
      question: 'Can I add more users later?',
      answer: 'Yes. All platforms support scaling as your team grows.'
    },
    {
      question: 'Do you provide support for account setup and onboarding?',
      answer: 'Yes. We assist with creating user accounts, device setup, and initial onboarding training.'
    },
    {
      question: 'Can you integrate these emails with CRM or business tools?',
      answer: 'Yes. We can connect your email accounts with CRM platforms, communication apps, and internal systems.'
    },
    {
      question: 'What happens if I need to switch providers later?',
      answer: 'We offer safe migration planning and data transfer without affecting email continuity.'
    },
    {
      question: 'Are the email solutions secure for confidential business communication?',
      answer: 'Yes. We configure encryption, access control, and security policies to protect sensitive information.'
    }

  ];


  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-email");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Gradient */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=1600&q=80')] opacity-10 bg-cover bg-center"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="space-y-6 animate-fadeIn">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Professional Business Email <br className="hidden sm:block" />
              <span className="text-blue-300">Solutions</span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-50 max-w-4xl mx-auto leading-relaxed">
              Create a strong business identity with secure, reliable, and branded email accounts.
              We provide enterprise-grade email solutions that improve collaboration, trust,
              and communication for your organization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                onClick={() => scrollToSection('contact-section')}
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Get Email Solutions
              </Button>
              {/* <Button
                onClick={() => scrollToSection('/contact')}
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105"
              >
                Talk to Our Team
              </Button> */}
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

      {/* Email Providers Section */}
      <section id="email-providers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Choose the Email Platform That Fits Your Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible plans and integrations tailored to your workflow and scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emailProviders.map((provider, index) => (
              <div
                key={index}
                className={`group bg-gradient-to-br ${provider.color} rounded-xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1`}
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-14 h-14 rounded-lg  flex items-center justify-center  transition-colors shadow-md">
                    <div className="text-white">{provider.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {provider.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {provider.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Professional Emails Matter */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Your Business Needs Professional Email
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <div className="text-blue-600">{benefit.icon}</div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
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

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose Our Email Setup & Management Services?
            </h2>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="space-y-6">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row md:items-center gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-blue-600"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.feature}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Plans Available by Business Scale
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-gray-100 hover:border-blue-300"
              >
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                    <div className="text-white">{plan.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-blue-600 font-semibold text-lg">
                      {plan.users}
                    </p>
                  </div>
                  <ul className="space-y-3 w-full">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-700 bg-white rounded-lg p-6 shadow-md inline-block">
              <strong>Custom onboarding and support available for larger teams.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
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
                className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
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
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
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
                className="bg-white rounded-lg border border-gray-200 px-6 hover:border-blue-300 transition-all shadow-sm hover:shadow-md"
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
              Get Professional Email for Your Business
            </h2>
            <p className="text-xl text-blue-100">
              Tell us about your communication needs. Our team will suggest the right email solution.
            </p>
          </div>

          <div>
            <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
                Business Email Request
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
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                    Name *
                  </label>
                </div>

                {/* Email & Company */}
                <div className="grid md:grid-cols-2 gap-6">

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
                    <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                      Email *
                    </label>
                  </div>

                  {/* Company Name */}
                  <div className="relative">
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                    />
                    <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                      Company Name
                    </label>
                  </div>
                </div>

                {/* Number of Users */}
                <div className="relative">
                  <input
                    type="text"
                    name="numberOfUsers"
                    value={formData.numberOfUsers}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                  />
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                    Number of Users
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
                  <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all pointer-events-none
              peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs">
                    Message
                  </label>
                </div>

                <div
                  id="recaptcha-email"
                  className="g-recaptcha"
                  data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                  data-callback="onRecaptchaSuccess"
                ></div>

                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                >
                  Request a Quote
                </Button>
              </form>
            </div>


          </div>
        </div>
      </section>
      {/* ✅ Success Popup */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center animate-fadeIn">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-blue-700 mb-2">Request Sent Successfully!</h2>
            <p className="text-gray-600 mb-6">Our team will contact you shortly.</p>
            <button onClick={() => setShowSuccessModal(false)} className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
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

export default ProfessionalEmail;
