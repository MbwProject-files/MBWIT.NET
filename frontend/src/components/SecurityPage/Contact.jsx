import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useEffect } from "react";   // recaptcha 

// ✅ Use icons directly — no Icons. namespace
import { Mail, Phone, MapPin, Send, CheckCircle, X } from 'lucide-react';

// ✅ Toast import
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [recaptchaWidgetId, setRecaptchaWidgetId] = useState(null); // ✅ Store widget ID

  // ✅ handleChange stays the same
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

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
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.message) newErrors.message = "Message is required.";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-security-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: token, // ✅ send token
        }),
      });

      const result = await response.json();

      if (result.success) {
        // ✅ Show success popup
        setShowSuccessModal(true);

        // Reset fields
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        // Reset Google reCAPTCHA
        window.grecaptcha.reset(recaptchaWidgetId);
      } else {
        // ❌ Show error popup
        setErrorMessage(result.message || "❌ Failed to send message.");
        setShowErrorModal(true);
      }
    } catch (err) {
      // ❌ Show error popup
      setErrorMessage("⚠️ Server Error — Please try again later.");
      setShowErrorModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };


  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && window.grecaptcha.render) {
        const widgetId = window.grecaptcha.render("recaptcha-security");
        setRecaptchaWidgetId(widgetId);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-4xl font-bold text-center text-blue-800 mb-12">
          Get a Quote for Security Services
        </h2>

        <div className="max-w-3xl mx-auto">



          {/* ✅ Contact Info */}
          {/* ✅ FORM (Floating Label + Modern UI) */}
          <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl p-8 lg:p-12 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-800 mb-8 text-center">
              Request Security Service Assistance
            </h3>

            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2 animate-fadeIn">
                <CheckCircle className="w-5 h-5" />
                Thank you! We'll contact you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-4 border ${errors.name ? "border-red-500" : "border-blue-200"} rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition`}
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
                            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Full Name *
                </label>
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-4 border ${errors.email ? "border-red-500" : "border-blue-200"} rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition`}
                />
                <label className="absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-gray-500 pointer-events-none transition-all
                            peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-0 peer-valid:text-xs">
                  Email Address *
                </label>
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-4 border border-blue-200 rounded-xl bg-white/90 focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-4 border ${errors.message ? "border-red-500" : "border-blue-200"} rounded-xl bg-white/90 peer focus:ring-4 focus:ring-blue-300 focus:border-blue-600 transition resize-none`}
                />
                <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 pointer-events-none transition-all
                            peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-700 peer-valid:top-1 peer-valid:text-xs">
                  Requirement Message *
                </label>
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              <div
                id="recaptcha-security"
                className="g-recaptcha"
                data-sitekey="6LeswQcsAAAAAGMBghdtw172cNPT5ZYTrerGoKlZ"
              ></div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition-transform hover:scale-[1.03] flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Sending..." : <> <Send className="w-5 h-5" /> Send Message </>}
              </button>

            </form>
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


      </div>
    </section>
  );
};

export default Contact;
