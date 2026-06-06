import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { CheckCircle, X } from "lucide-react";
import { useEffect } from "react";   // recaptcha 
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useToast } from '../hooks/use-toast';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { toast } = useToast();
  const [recaptchaWidgetId, setRecaptchaWidgetId] = useState(null); // ✅ Store widget ID
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value) => {
    setFormData(prev => ({ ...prev, service: value }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Get reCAPTCHA token
    let token = "";
    try {
      if (window.grecaptcha && window.grecaptcha.getResponse) {
        token = window.grecaptcha.getResponse(recaptchaWidgetId);
      }
    } catch (error) {
      console.warn("reCAPTCHA not ready or failed to load");
    }

    if (!token) {
      setErrorMessage("⚠️ Please confirm reCAPTCHA verification.");
      setShowErrorModal(true);
      return;
    }

    // 2️⃣ Validate form fields
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.message) {
      setErrorMessage("⚠️ Please fill all required fields.");
      setShowErrorModal(true);
      return;
    }

    try {
      const response = await fetch("/api/send-service-request-home", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token, // ✅ send token to backend
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true); // SUCCESS POPUP
        // ✅ Correct reset
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });

        // Reset captcha
        window.grecaptcha.reset(recaptchaWidgetId);
      } else {
        setErrorMessage(result.message || "❌ Failed to send. Try again!");
        setShowErrorModal(true);
      }

    } catch (error) {
      setErrorMessage("⚠️ Server Error: " + error.message);
      setShowErrorModal(true);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const container = document.getElementById("recaptcha-home-contact");
      if (window.grecaptcha && window.grecaptcha.render && container && container.innerHTML === "") {
        try {
          const widgetId = window.grecaptcha.render("recaptcha-home-contact");
          setRecaptchaWidgetId(widgetId);
          clearInterval(interval);
        } catch (e) {
          console.warn("reCAPTCHA render skipped:", e);
          clearInterval(interval);
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);



  return (
    <section id="contact_home" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Let's Build Something Great Together
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to elevate your online presence? Let's discuss your project today.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-700 font-semibold">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-0 transition-all"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 font-semibold">
                      Email Address <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-0 transition-all"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-semibold">
                      Phone Number <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-0 transition-all"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Service */}
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-gray-700 font-semibold">
                    Service Interested In <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.service} onValueChange={handleServiceChange}>
                    <SelectTrigger className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-0 transition-all">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-development">Website Development</SelectItem>
                      <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                      <SelectItem value="seo">Search Engine Optimization</SelectItem>
                      <SelectItem value="social-media">Social Media Marketing</SelectItem>
                      <SelectItem value="mobile-app">Mobile App Development</SelectItem>
                      <SelectItem value="domain-hosting">Domain & Hosting</SelectItem>
                      <SelectItem value="security">Website Security</SelectItem>
                      <SelectItem value="business-email">Business Email</SelectItem>
                      <SelectItem value="other">Other Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700 font-semibold">
                    Project Details <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-0 transition-all resize-none"
                    placeholder="Tell us about your project requirements..."
                    required
                  />
                </div>

                <div className="relative">
                  <div
                    id="recaptcha-home-contact"
                    className="g-recaptcha"
                    data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
                  ></div>
                </div>

                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-md hover:shadow-xl transition-all"
                >
                  Send Enquiry
                </Button>
              </form>
            </div>

          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Our Office</h3>
                  <p className="text-gray-600 leading-relaxed">
                    MBW Techimpex Pvt Ltd<br />
                    15 F, Valmiki Street,<br />
                    Chennai - 600 017<br />
                    Tamil Nadu ,India.
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                  <p className="text-gray-600">

                    +91 44 4260 5227
                    <br />
                    +91 98408 86487
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                  <p className="text-gray-600">
                    contact@mbwit.net
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
              <h3 className="font-bold mb-4 text-lg">Business Hours</h3>
              <div className="space-y-2 text-blue-50">
                <p className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-medium">9:30 AM - 6:30 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-medium">9:30 AM - 1:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-medium">See you on Monday</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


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

    </section>
  );
};

export default Contact;