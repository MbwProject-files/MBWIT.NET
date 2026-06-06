import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  X,
  Sparkles,
  Building2,
  MessageSquare,
  ArrowRight,
  ChevronDown,
  User,
  PhoneCall,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import Header from '../Header';
import Footer from '../Footer';
import { useEffect } from "react";   // recaptcha 

const Contactpage = () => {

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: [],
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // For custom dropdown
  const [recaptchaWidgetId, setRecaptchaWidgetId] = useState(null); // ✅ Store widget ID

  // MBW Services for dropdown
  const services = [
    'Domain Name Registration',
    'Web Hosting',
    'Website Development',
    'Digital Marketing',
    'Search Engine Optimisation',
    'Social Media Marketing',
    'Professional Business Emails',
    'Website & Domain Security',
    'Mobile App Development'
  ];

  // Contact information
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Office - India',
      details: ['15 F, Valmiki Street', 'T.Nagar, Chennai', 'Tamil Nadu, India - 600017'],
      color: 'blue'
    },

    {
      icon: Phone,
      title: 'Phone Numbers',
      details: ['+91 44 4260 5227', '+91 98408 86487', 'Mon - Fri, 9 AM - 6 PM'],
      color: 'green'
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['contact@mbwit.net', 'sales@mbwtechimpex.com'],
      color: 'purple'
    },
    {
      icon: MapPin,
      title: 'USA',
      details: ['Nashville, Tennessee', 'sam@mbw.co.in ', '+1  (669) 309-3155'],
      color: 'blue'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Friday: 9.30 AM - 6.30 PM', 'Saturday: 9.30 AM - 1.00 PM', 'Sunday: See you on Monday'],
      color: 'orange'
    }
  ];

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Toggle service selection
  const toggleService = (service) => {
    setFormData(prev => {
      const currentServices = prev.service || [];
      const isSelected = currentServices.includes(service);

      return {
        ...prev,
        service: isSelected
          ? currentServices.filter(s => s !== service)
          : [...currentServices, service]
      };
    });

    // Clear error when user selects a service
    if (errors.service) {
      setErrors(prev => ({
        ...prev,
        service: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.service || formData.service.length === 0) {
      newErrors.service = 'Please select at least one service';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Get reCAPTCHA token
    const token = window.grecaptcha.getResponse(recaptchaWidgetId);
    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // 2️⃣ Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-service-request-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,   // ✅ Send reCAPTCHA token
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);   // ✅ Show success modal

        // Reset form fields
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          service: [],
          message: "",
        });

        // 3️⃣ Reset reCAPTCHA
        window.grecaptcha.reset(recaptchaWidgetId);



      } else {
        setErrorMessage(result.message || "❌ Failed to send message.");
        setShowErrorModal(true);  // ❗ Show error popup
      }

    } catch (error) {
      setErrorMessage("⚠️ Server Error. Check backend connection.");
      setShowErrorModal(true); // ❗ Show error popup
    }

    setIsSubmitting(false);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        const widgetId = window.grecaptcha.render("recaptcha-contact");
        setRecaptchaWidgetId(widgetId);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50"></div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <MessageSquare className="w-6 h-6 text-blue-600" />
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Contact Us</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Let's Build Something
            <span className="block text-blue-600 mt-2">Great Together</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with MBW Techimpex for digital solutions that drive results.
            We're here to help your business succeed online.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch With Us
            </h2>
            <p className="text-lg text-gray-600">
              Multiple ways to reach our team - choose what works best for you
            </p>
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const colorClasses = {
                  blue: 'bg-blue-100 text-blue-600',
                  green: 'bg-green-100 text-green-600',
                  purple: 'bg-purple-100 text-purple-600',
                  orange: 'bg-orange-100 text-orange-600'
                };

                return (
                  <div
                    key={index}
                    // fixed card width so number-per-row is predictable; adjust 360px if you want bigger/smaller
                    className="w-[360px] max-w-[360px] flex-shrink-0"
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                      <div className={`w-14 h-14 rounded-xl ${colorClasses[info.color]} flex items-center justify-center mb-4`}>
                        <Icon className="w-7 h-7" />
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>

                      <div className="space-y-2">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 text-sm leading-relaxed">{detail}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Info */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span className="text-blue-600 font-semibold text-sm">Send Us a Message</span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Ready to Transform Your Business?
              </h2>

              <p className="text-lg text-gray-600 mb-8">
                Fill out the enquiry form and our team will get back to you within 24 hours.
                Let's discuss how we can help you achieve your digital goals.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Quick Response Time</h3>
                    <p className="text-gray-600">We respond to all enquiries within 24 hours during business days</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Free Consultation</h3>
                    <p className="text-gray-600">Get expert advice and project estimates at no cost</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Dedicated Support</h3>
                    <p className="text-gray-600">Work with experienced professionals who understand your needs</p>
                  </div>
                </div>
              </div>
              {/* Reviews Image */}
              <div className="mt-8">
                <img
                  src="/reviews (1).png"
                  alt="Client Reviews"
                  className="w-[60%] object-contain rounded-2xl"
                />
              </div>

            </div>



            {/* Right side - Form */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-xl">
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Message Sent Successfully!</h4>
                    <p className="text-sm text-green-700">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 ${errors.fullName ? 'border-red-500' : 'border-gray-200'
                        } focus:border-blue-600 focus:outline-none transition-colors`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 ${errors.email ? 'border-red-500' : 'border-gray-200'
                        } focus:border-blue-600 focus:outline-none transition-colors`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <PhoneCall className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 ${errors.phone ? 'border-red-500' : 'border-gray-200'
                        } focus:border-blue-600 focus:outline-none transition-colors`}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                  )}
                </div>

                {/* Service Dropdown */}
                {/* <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-900 mb-2">
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none z-10" />
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 ${errors.service ? 'border-red-500' : 'border-gray-200'
                        } focus:border-blue-600 focus:outline-none transition-colors appearance-none bg-white cursor-pointer`}
                    >
                      <option value="">Choose a service...</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.service && (
                    <p className="mt-1 text-sm text-red-500">{errors.service}</p>
                  )}
                </div> */}

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Select Service <span className="text-red-500">*</span>
                  </label>

                  <div className="relative service-dropdown">
                    <Building2 className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none z-10" />

                    {/* Custom Dropdown Button */}
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className={`w-full pl-12 pr-10 py-3 rounded-lg border-2 text-left ${errors.service ? "border-red-500" : "border-gray-200"
                        } focus:border-blue-600 focus:outline-none transition-colors bg-white cursor-pointer hover:border-gray-300`}
                    >
                      <span className={formData.service.length === 0 ? "text-gray-400" : "text-gray-900"}>
                        {formData.service.length === 0
                          ? "Select services..."
                          : `${formData.service.length} service${formData.service.length > 1 ? 's' : ''} selected`}
                      </span>
                    </button>

                    {/* Dropdown Arrow */}
                    <ChevronDown
                      className={`absolute right-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none transition-transform ${isDropdownOpen ? 'rotate-180' : ''
                        }`}
                    />

                    {/* Dropdown Menu with Checkboxes */}
                    {isDropdownOpen && (
                      <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                        {services.map((service, index) => {
                          const isSelected = formData.service.includes(service);
                          return (
                            <div
                              key={index}
                              onClick={() => toggleService(service)}
                              className="flex items-center px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                            >
                              {/* Checkbox */}
                              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mr-3 transition-all ${isSelected
                                ? 'bg-blue-600 border-blue-600'
                                : 'border-gray-300 bg-white'
                                }`}>
                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                              </div>

                              {/* Service Name */}
                              <span className={`text-sm ${isSelected ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                {service}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Selected Services Display */}
                  {formData.service.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {formData.service.map((service, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                        >
                          {service}
                          <button
                            type="button"
                            onClick={() => toggleService(service)}
                            className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {errors.service && (
                    <p className="mt-1 text-sm text-red-500">{errors.service}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Project Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className={`w-full px-4 py-3 rounded-lg border-2 ${errors.message ? 'border-red-500' : 'border-gray-200'
                      } focus:border-blue-600 focus:outline-none transition-colors resize-none`}
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                <div
                  id="recaptcha-contact"
                  className="g-recaptcha"
                  data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                ></div>


                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              MBW TECHIMPEX PRIVATE LIMITED
            </p>
            <p className="text-base text-gray-500">
              15 F, Valmiki St, Thirumurthy Nagar, Satyamurthy Nagar, T. Nagar, Chennai, Tamil Nadu 600017
            </p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://maps.google.com/maps?q=15+F+Valmiki+Street+Thirumurthy+Nagar+Satyamurthy+Nagar+T+Nagar+Chennai+Tamil+Nadu+600017&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MBW Techimpex Office Location - T. Nagar, Chennai"
              className="w-full"
            ></iframe>
          </div>

          {/* Address Card Below Map */}
          {/* <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Corporate Office</h3>
                <p className="text-gray-700 font-medium mb-1">MBW TECHIMPEX PRIVATE LIMITED</p>
                <p className="text-gray-600">
                  15 F, Valmiki Street, Thirumurthy Nagar,<br />
                  Satyamurthy Nagar, T. Nagar,<br />
                  Chennai, Tamil Nadu 600017
                </p>
                <a
                  href="https://maps.google.com/?q=15+F,+Valmiki+St,+Thirumurthy+Nagar,+T.+Nagar,+Chennai,+Tamil+Nadu+600017"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Get Directions
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div> */}

        </div>
      </section>

      {/* Call to Action Footer */}
      <section className="py-20 bg-gradient-to-br from-[#0d214f] to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Building2 className="w-16 h-16 mx-auto mb-6 text-blue-200" />

          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Partner with MBW Techimpex to Grow Your Business Digitally
          </h2>

          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Join 4800+ businesses worldwide who trust us for their digital transformation.
            Let's create something extraordinary together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* <Link to="/contact">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-lg font-medium transition-all shadow-lg hover:shadow-xl">
                Start a Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link> */}
            <Link to="/about">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-lg font-medium transition-all">
                Learn About Us
              </Button>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-blue-500">
            <p className="text-blue-100 text-sm">
              🏆 19+ Years of Excellence | 📱 4800+ Happy Clients | 🌍 18 Countries Worldwide
            </p>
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

      <Footer />
    </div>
  );
};

export default Contactpage;
