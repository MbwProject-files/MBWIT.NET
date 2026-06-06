import React from 'react';
import { CheckCircle, Clock, Shield, Users, Bell, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';

const WhyChooseUs = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    {
      icon: Clock,
      text: '20+ years of expertise in digital security'
    },
    {
      icon: Shield,
      text: 'End-to-end website and domain management'
    },
    {
      icon: Bell,
      text: 'Continuous threat detection and rapid response.'
    },
    {
      icon: TrendingUp,
      text: 'Real-time alerts and uptime tracking'
    },
    {
      icon: Users,
      text: 'Dedicated security specialists'
    },
    {
      icon: CheckCircle,
      text: 'Industry-certified protection standards'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             <img
  src="/img/security/mbw_security.webp"
  alt="Security Team"
  className="w-full h-auto object-cover"
/>
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/10 to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl shadow-2xl p-6 animate-float hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">4800+</div>
                  <div className="text-sm text-gray-600">Protected Sites</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Why Choose MBW for Website and Domain Security?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                With over two decades of experience in digital security, we provide comprehensive protection that goes beyond basic SSL certificates. Our team of certified specialists monitors, protects, and maintains your digital assets around the clock with precision and care.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700 font-medium leading-relaxed">
                      {benefit.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              {/* <Button
                 onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Request a Security Audit
              </Button> */}
              <Button
                onClick={() => scrollToSection('security-process')}
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-lg transition-all"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
