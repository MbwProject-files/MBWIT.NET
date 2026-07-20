import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
// import { toast } from "sonner";
import { useEffect } from "react";   // recaptcha 
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { useToast } from '../hooks/use-toast';
import {
  Shield,
  Zap,
  HeadphonesIcon,
  Clock,
  Users,
  Search,
  CheckCircle,
  X,
  Globe,
  TrendingUp,
  Award,
  Lock
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DomainSearchAnimation from '../components/DomainSearchAnimation';

const DomainRegistration = () => {
  const { toast } = useToast();
  const [showSuccessModal, setShowSuccessModal] = useState(false);    //successModel
  const [showErrorModal, setShowErrorModal] = useState(false);         //errorModel
  const [errorMessage, setErrorMessage] = useState("");                //errorModel
  const [recaptchaVerified, setRecaptchaVerified] = useState(false);   //recaptcha
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    domain: '',
    message: ''
  });



  const popularExtensions = [
    { tld: '.com', description: 'Global business presence' },
    { tld: '.in', description: 'Ideal for Indian market identity' },
    { tld: '.co.in', description: 'Local business representation' },
    { tld: '.org', description: 'Suitable for organizations & communities' },
    { tld: '.net', description: 'Trusted by technology and service brands' },
    { tld: '.io', description: 'Preferred by startups & tech innovators' },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Transparent Pricing',
      description: 'Clear cost structure with no hidden fees.'
    },
    {
      icon: Zap,
      title: 'Fast Activation',
      description: 'Domains are registered and live quickly.'
    },
    {
      icon: Globe,
      title: 'DNS & Configuration Support',
      description: 'We assist in connecting your domain with hosting.'
    },
    {
      icon: Clock,
      title: 'Renewal & Ownership Protection',
      description: 'Get timely reminders and safe account control.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Support Team',
      description: 'Assistance from people who understand your business.'
    }
  ];

  const comparisonFeatures = [
    { feature: 'Pricing', withUs: 'Transparent', typical: 'Add-on / Hidden Fees' },
    { feature: 'Support', withUs: 'Dedicated & Available', typical: 'Limited or Delayed' },
    { feature: 'Renewal', withUs: 'Reminder & Assistance', typical: 'Customer Managed Alone' },
    { feature: 'Setup', withUs: 'Guided DNS Linking', typical: 'Self-Configuration Required' }
  ];

  const testimonials = [
    {
      quote: 'Domain registration was quick and the support team guided us through DNS setup.',
      author: 'Kavitha',
      role: 'Brand Manager'
    },
    {
      quote: 'Professional service and clear communication throughout the process.',
      author: 'Suresh',
      role: 'Business Owner'
    },
    {
      quote: 'Helpful guidance in choosing a domain name that matched our brand identity.',
      author: 'Priya',
      role: 'Startup Founder'
    }
  ];

  const faqs = [
    {
      question: 'How long does domain activation take?',
      answer: 'Usually within a few minutes, depending on availability.'
    },
    {
      question: 'Will the domain be under my ownership?',
      answer: 'Yes. It will be registered in your name or your company\'s name.'
    },
    {
      question: 'Can I transfer an existing domain to you?',
      answer: 'Yes. We assist with domain transfers without affecting website access.'
    },
    {
      question: 'Do you help with DNS configuration?',
      answer: 'Yes. Our team supports domain pointing and setup.'
    },
    {
      question: 'How often do domains need renewal?',
      answer: 'Typically once a year. We provide reminders in advance.'
    },
    {
      question: 'What happens if my domain expires?',
      answer: 'There is a grace period to renew expired domains. We send reminders to help you avoid any downtime or loss.'
    },
    {
      question: 'Do you provide domain privacy protection?',
      answer: 'Yes. Domain privacy (WHOIS protection) can be enabled to hide your personal or business contact details.'
    }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Show checking toast
      toast({
        title: "Checking Availability",
        description: `Searching for ${searchQuery}...`,
      });

      // Simulate search and show result after 1.5 seconds
      setTimeout(() => {
        // Randomly determine if available (80% chance available for demo)
        const isAvailable = Math.random() > 0.2;

        if (isAvailable) {
          toast({
            title: "✅ Domain Available!",
            description: `${searchQuery} is available for registration. Contact us to secure it now!`,
          });
        } else {
          toast({
            title: "❌ Domain Taken",
            description: `${searchQuery} is already registered. Try a different name or extension.`,
            variant: "destructive"
          });
        }
      }, 1500);
    } else {
      toast({
        title: "Enter Domain Name",
        description: "Please enter a domain name to search.",
        variant: "destructive"
      });
    }
  };

  //form submission 
  //  const handleContactSubmit = async (e) => {
  //        e.preventDefault();

  //     if (!formData.name || !formData.email || !formData.domain) {
  //       toast.error("Please fill in all required fields.");
  //       return;
  //     }

  //         try {
  //           const response = await fetch("http://localhost:5000/send-domain-request", {
  //             method: "POST",
  //             headers: { "Content-Type": "application/json" },
  //             body: JSON.stringify(formData),
  //           });

  //           const result = await response.json();

  //           if (result.success) {
  //               setShowSuccessModal(true); // ✅ Show popup

  //               setFormData({
  //                 name: "",
  //                 email: "",
  //                 domain: "",
  //                 message: "",
  //               });

  //             } else {
  //               toast.error("❌ Sending Failed. Please try again later.");
  //             }
  //         } catch (error) {
  //           toast.error("⚠️ Server Error. Check your backend connection.");
  //         }
  //       };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    if (!formData.name || !formData.email || !formData.domain) {
      setErrorMessage("Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-domain-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);
        setFormData({ name: "", email: "", domain: "", message: "" });
        window.grecaptcha.reset();
      } else {
        setErrorMessage(result.message || "Failed to send. Please try again.");
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Server Error. Please try again later.");
      setShowErrorModal(true);
    }
  };








  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  useEffect(() => {
    const interval = setInterval(() => {
      const container = document.getElementById("recaptcha-domain");
      if (window.grecaptcha && window.grecaptcha.render && container && container.innerHTML === "") {
        try {
          window.grecaptcha.render("recaptcha-domain");
          clearInterval(interval);
        } catch (e) {
          clearInterval(interval);
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);



  return (
    <div className="min-h-screen">
      <Header />

      {/* Section 1: Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Domain Name Registration Made Simple
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                Establish your online identity with a professional domain name. We help you secure
                the right domain for your brand with transparent pricing, fast activation, and
                end-to-end support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => {
                    const searchSection = document.getElementById('domain-search');
                    if (searchSection) searchSection.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Check domain extentions

                </Button>
                <Button
                  onClick={scrollToContact}
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-lg transition-all"
                >
                  Talk to Our Team
                </Button>
              </div>
            </div>

            {/* Right Column - Animated Search */}
            <div className="relative h-[400px] lg:h-[450px]">
              <DomainSearchAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Domain Search + Popular Extensions */}
      <section id="domain-search" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          {/* <div className="text-center mb-8">
            <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto">
              <div className="relative">
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your preferred domain name..."
                  className="w-full px-6 py-6 pr-32 text-lg rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <Button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-md"
                >
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            </form>
            <p className="text-gray-600 mt-4">
              We assist in selecting the most suitable domain extension for your business.
            </p>
          </div> */}

          {/* Popular Extensions Table */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Popular Extensions
            </h3>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">TLD</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {popularExtensions.map((ext, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-lg font-semibold text-blue-600">
                          {ext.tld}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {ext.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Register with Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose Us
            </h2>
          </div>

          {/* First row - 3 cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {benefits.slice(0, 3).map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-lg bg-blue-600 flex items-center justify-center mb-4 shadow-md">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Second row - 2 cards centered */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.slice(3, 5).map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index + 3}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-lg bg-blue-600 flex items-center justify-center mb-4 shadow-md">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Benefits Comparison - NEW DESIGN */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Domain Services?
            </h2>
            <p className="text-xl text-gray-600">
              Experience the difference with our professional domain registration
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">100% Secure</h3>
              <p className="text-sm text-gray-700">SSL encrypted registration with ICANN compliance</p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200 hover:border-green-400 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-green-600 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Instant Setup</h3>
              <p className="text-sm text-gray-700">Domain active within minutes of registration</p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Best Price</h3>
              <p className="text-sm text-gray-700">Transparent pricing with no hidden charges</p>
            </div>

            {/* Card 4 */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200 hover:border-orange-400 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-orange-600 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-sm text-gray-700"> dedicated support team available</p>
            </div>
          </div>

          {/* Comparison Stats */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Stat 1 */}
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">99.9%</div>
                <div className="text-sm font-semibold text-gray-900 mb-1">Uptime Guarantee</div>
                <div className="text-xs text-gray-600">Industry-leading reliability</div>
              </div>

              {/* Stat 2 */}
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">5 Min</div>
                <div className="text-sm font-semibold text-gray-900 mb-1">Average Setup Time</div>
                <div className="text-xs text-gray-600">Get online faster</div>
              </div>

              {/* Stat 3 */}
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-purple-600 mb-2"> Support</div>
                <div className="text-sm font-semibold text-gray-900 mb-1">Support Available</div>
                <div className="text-xs text-gray-600">We're always here to help</div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Button
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Get Started Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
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
                <div className="mb-4">
                  <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gray-50 rounded-lg px-6 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-blue-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Section 7: Contact Form */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get Your Domain Today
            </h2>
            <p className="text-xl text-gray-600">
              Share your details and our team will assist you immediately.
            </p>
          </div>



          <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
              Request Domain Assistance
            </h3>

            <form onSubmit={handleContactSubmit} className="space-y-6">

              {/* Name */}
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                  peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs"
                >
                  Name *
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label
                  htmlFor="email"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                  peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs"
                >
                  Email *
                </label>
              </div>

              {/* Preferred Domain */}
              <div className="relative">
                <input
                  id="domain"
                  type="text"
                  value={formData.domain}
                  onChange={(e) => setFormData(prev => ({ ...prev, domain: e.target.value }))}
                  required
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer"
                />
                <label
                  htmlFor="domain"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                  peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs"
                >
                  Preferred Domain *
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition peer resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all pointer-events-none
                  peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs"
                >
                  Message (Optional)
                </label>
              </div>



              <div
                id="recaptcha-domain"
                className="g-recaptcha"
                data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                data-callback="onRecaptchaSuccess"
              ></div>


              {/* Submit */}
              <button
                type="submit"
                className="px-8 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
              >
                Request Assistance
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

            <h2 className="text-2xl font-bold text-blue-700 mb-2">Request Sent Successfully!</h2>
            <p className="text-gray-600 mb-6">Our team will contact you shortly.</p>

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


      {/* <Footer /> */}
    </div>
  );
};

export default DomainRegistration;
