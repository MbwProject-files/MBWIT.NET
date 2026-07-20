import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CompanyHighlights = () => {
  const highlights = [
    "2 decade company",
    "4500 + successful projects",
    "18 + countries served",
    "Pioneer in E-commerce application & digital Marketing"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-4">
              {/* <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Empowering Businesses <br /> with Digital Excellence
              </h2> */}
              <p className="text-xl text-blue-600 font-semibold">
                Your Trusted Technology Partner
              </p>
            </div>

            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-lg text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - YouTube Video */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white bg-black group h-full min-h-[300px] flex items-center justify-center pointer-events-none">
            <iframe
              className="absolute inset-0 w-full h-full scale-[1.35]"
              src="https://www.youtube.com/embed/6fadYUDVjnU?autoplay=1&mute=1&loop=1&playlist=6fadYUDVjnU&controls=0&modestbranding=1&rel=0&iv_load_policy=3"
              title="Company Overview Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHighlights;
