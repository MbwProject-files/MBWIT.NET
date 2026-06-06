import React from 'react';
import * as Icons from 'lucide-react';

const securityServices = [
  {
    id: 1,
    icon: 'Lock',
    title: 'SSL Certificates & HTTPS Security',
    description: 'Encrypt every connection with trusted SSL layers.'
  },
  {
    id: 2,
    icon: 'ShieldCheck',
    title: 'Domain Privacy Protection',
    description: 'Keep your WHOIS data private and secure.'
  },
  {
    id: 3,
    icon: 'Radar',
    title: 'DNS Monitoring & Management',
    description: 'Ensure your domain’s integrity with continuous DNS surveillance.'
  },
  {
    id: 4,
    icon: 'ShieldAlert',
    title: 'Malware & Firewall Protection',
    description: 'Block threats before they reach your site.'
  },
  {
    id: 5,
    icon: 'RefreshCw',
    title: 'Domain Renewal & Maintenance',
    description: 'We manage renewals, nameservers, and compliance.'
  },
{
  id: 6,
  icon: 'KeyRound',
  title: 'Two-Factor Authentication (2FA)',
  description: 'Add an extra security layer for logins and admin access.'
}
];

const WhatWeSecure = () => {
  return (
    <section id="what-we-secure" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Comprehensive Website & Domain Protection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From SSL certificates to DNS protection — we've got your digital assets covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {securityServices.map((service) => {
            const IconComponent = Icons[service.icon];
            return (
              <div
                key={service.id}
                className="group bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="flex flex-col space-y-4">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition-colors shadow-lg group-hover:shadow-xl">
                    {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeSecure;
