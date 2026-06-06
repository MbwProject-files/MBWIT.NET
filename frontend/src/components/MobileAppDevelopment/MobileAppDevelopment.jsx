import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import {
  Smartphone,
  Apple,
  Zap,
  Users,
  TrendingUp,
  MessageSquare,
  ShoppingCart,
  Heart,
  Settings,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import Contact from '../Contact';
import { Button } from '../ui/button';
import { Toaster } from '../ui/sonner';
import { CheckCircle, X } from "lucide-react";
import { toast } from "sonner";
import { useEffect } from "react";   // recaptcha 

const MobileAppDevelopment = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Get reCAPTCHA token
    const token = window.grecaptcha.getResponse();
    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // Basic validation
    if (!formData.name || !formData.phone || !formData.email) {
      setErrorMessage("⚠️ Please fill in all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-business-growth-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token,   // ✅ Send token
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);

        setFormData({
          name: "",
          phone: "",
          email: "",
          businessName: "",
          message: "",
        });

        // Reset captcha
        window.grecaptcha.reset();

      } else {
        setErrorMessage(result.message || "❌ Sending Failed. Please try again.");
        setShowErrorModal(true);
      }

    } catch (error) {
      setErrorMessage("⚠️ Server Error: " + error.message);
      setShowErrorModal(true);
    }
  };

  const platforms = [
    {
      name: "Android",
      description: "Fully-featured apps optimized for devices across Android OS.",
      icon: Smartphone,
      color: "bg-green-50 text-green-600"
    },
    {
      name: "iOS (Apple)",
      description: "High-quality mobile apps built for the Apple ecosystem.",
      icon: Apple,
      color: "bg-gray-50 text-gray-700"
    },
    {
      name: "Native Development",
      description: "Best performance and security with native codebases.",
      icon: Zap,
      color: "bg-blue-50 text-blue-600"
    },
    {
      name: "Flutter",
      description: "Multi-platform apps developed faster with a single codebase.",
      icon: Zap,
      color: "bg-purple-50 text-purple-600"
    }
  ];

  const benefits = [
    {
      title: "Enhances customer engagement & brand presence",
      icon: Users
    },
    {
      title: "Streamlines internal operations & workflows",
      icon: TrendingUp
    },
    {
      title: "Enables real-time communication and updates",
      icon: MessageSquare
    },
    {
      title: "Increases sales through accessible digital touchpoints",
      icon: ShoppingCart
    },
    {
      title: "Creates long-term loyalty & user convenience",
      icon: Heart
    },
    {
      title: "Improves Business Efficiency with Automation",
      icon: Settings
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Requirement & Strategy",
      description: "Understand goals, users, and features."
    },
    {
      number: "02",
      title: "UI/UX Explore  & Design",
      description: "Create functional and visually consistent screens."
    },
    {
      number: "03",
      title: "Development & Testing",
      description: "Build and test across devices and environments."
    },
    {
      number: "04",
      title: "Launch & Support",
      description: "Deploy to Play Store / App Store with ongoing maintenance."
    }
  ];

  const testimonials = [
    {
      name: "Ramesh",
      role: "CEO",
      text: "The mobile app improved our customer engagement significantly."
    },
    {
      name: "Meena",
      role: "Project Manager",
      text: "Smooth development process and professional communication."
    },
    {
      name: "Senthil",
      role: "Operations Head",
      text: "Our internal workflows became faster after implementing the app."
    }
  ];

  const faqs = [
    {
      question: "How long does mobile app development take?",
      answer: "Depends on features. Typically 3–10 weeks."
    },
    {
      question: "Do you also publish the app to Play Store / App Store?",
      answer: "Yes, we handle submission and launch."
    },
    {
      question: "Can you integrate payment gateways / APIs?",
      answer: "Yes, we support custom third-party and internal integrations."
    },
    {
      question: "Will the app be scalable for future updates?",
      answer: "Yes, we develop with scalable architecture and modular code."
    },
    {
      question: "Do you provide UI/UX design for the app?",
      answer: "Yes. We design user-friendly and visually consistent interfaces tailored to your brand."
    },
    {
      question: "Can I track the development progress?",
      answer: "Yes. We share regular updates, demos, and progress reports throughout the development process."
    },
    {
      question: "Will the app work on all devices and screen sizes?",
      answer: "Yes. We ensure compatibility across various screen resolutions, device models, and operating system versions."
    }

  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        window.grecaptcha.render("recaptcha-mobile");
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src=""
            alt="Mobile App Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Build Powerful Mobile Apps for Your Business
              </h1>
              <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
                We develop high-performance mobile applications that help you connect with customers,
                improve operations, and scale digitally. Our apps are secure, responsive, and built to
                deliver an excellent user experience.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={scrollToContact}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl"
                >
                  Check Enquiry
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => navigate('/portfolio')}
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-lg transition-all"
                >
                  View Portfolio
                </Button>
              </div>
            </div>

            {/* Right Side - Decorative Element */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <Smartphone className="w-64 h-64 text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              We Build Apps for All Major Platforms
            </h2>
            <p className="text-xl text-gray-600">
              Choose the right technology stack for your business goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 ${platform.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <platform.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {platform.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {platform.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Mobile Apps Matter */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Your Business Needs a Mobile App
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-xl hover:bg-blue-50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                  <benefit.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {benefit.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How We Build Your App
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-blue-200 transform -translate-y-1/2"></div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    {/* Step Number */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0 shadow-lg">
                      <span className="text-2xl font-bold text-white">{step.number}</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center lg:text-left">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-center lg:text-left">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-6">
                  <svg className="w-12 h-12 text-blue-600 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  {openFaqIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>

                {openFaqIndex === index && (
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Start Building Your Mobile App
            </h2>
            <p className="text-blue-100 text-lg">
              Share your project details — we will get back to you shortly.
            </p>
          </div>

          <div>
            <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
                Grow Your Business
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div className="relative">
                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                  />
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                    Name *
                  </label>
                </div>

                {/* Phone + Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                    />
                    <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                      Phone *
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                    />
                    <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                      Email *
                    </label>
                  </div>
                </div>

                {/* Business Name */}
                <div className="relative">
                  <input
                    name="businessName"
                    type="text"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                  />
                  <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 transition-all pointer-events-none
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-focus:-translate-y-1/2 peer-valid:top-0 peer-valid:text-xs">
                    Business Name
                  </label>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition resize-none"
                  />
                  <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 pointer-events-none transition-all
              peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs">
                    Requirement Message
                  </label>
                </div>

                <div className="relative">
                  <div
                    id="recaptcha-mobile"
                    className="g-recaptcha"
                    data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                  ></div>
                </div>

                <button
                  type="submit"
                  className="px-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03]"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>


          </div>
        </div>
      </section>

      {/* Popup */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-blue-700 mb-2">Inquiry Sent Successfully!</h2>
            <p className="text-gray-600 mb-6">Our business team will contact you shortly.</p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition"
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
      <Toaster />
    </div>
  );
};

export default MobileAppDevelopment;
