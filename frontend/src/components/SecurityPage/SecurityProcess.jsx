import React from 'react';
import { Search, Palette, Code2, Rocket, Shield } from 'lucide-react';
import { Button } from '../ui/button';

const processSteps = [
  {
    id: 1,
    number: '01',
    icon: Search,
    title: 'Initial Domain & Site Audit',
    description: 'Comprehensive security assessment of your website and domain infrastructure to identify vulnerabilities.'
  },
  {
    id: 2,
    number: '02',
    icon: Shield,
    title: 'SSL Installation & DNS Lockdown',
    description: 'Deploy SSL certificates and implement DNS security measures to protect against unauthorized access.'
  },
  {
    id: 3,
    number: '03',
    icon: Code2,
    title: 'Firewall & Malware Setup',
    description: 'Configure robust firewall rules and install malware detection systems for active threat prevention.'
  },
  {
    id: 4,
    number: '04',
    icon: Palette,
    title: 'Continuous Monitoring & Reports',
    description: 'Real-time monitoring with detailed security reports and instant alerts for any suspicious activity.'
  },
  {
    id: 5,
    number: '05',
    icon: Rocket,
    title: 'Domain Renewal & Long-Term Maintenance',
    description: 'Automated domain renewals and ongoing maintenance to ensure uninterrupted protection and compliance.'
  }
];

const SecurityProcess = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="security-process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Our Step-by-Step Security Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven methodology to protect your digital assets from threats and ensure continuous security
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop Only */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200"></div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={step.id}
                  className="relative"
                >
                  {/* Step Card */}
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 h-full">
                    {/* Number Badge */}
                    <div className="absolute -top-4 left-6 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                      <span className="text-white font-bold text-lg">{step.number}</span>
                    </div>

                    {/* Icon */}
                    <div className="mt-6 mb-4 w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center">
                      <IconComponent className="w-7 h-7 text-blue-600" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Desktop Only */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 -right-2 z-20">
                      <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
             onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            Start Your Production
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SecurityProcess;
