import React from 'react';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className="bg-gray-100 px-6 py-16 sm:px-12 md:px-20 bg-indigo-50 text-black-800 font-bold">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-700">About Our Hospital</h1>
        <p className="mt-4 text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
          We believe in providing accessible, affordable, and trusted healthcare services that meet the diverse needs of our community.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-3">Our Mission</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            To deliver high-quality, compassionate medical care with cutting-edge technology and a human touch.
            We aim to empower patients and improve outcomes with integrity and empathy at every step.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-3">Our Vision</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            To become a leading healthcare provider known for innovation, trust, and excellence.
            We envision a world where every patient is treated with dignity and receives care they deserve.
          </p>
        </div>
      </div>

      {/* Team / Logo Section */}
      <div className="mt-16 flex flex-col items-center">
        {assets?.logo && (
          <img src={assets.logo} alt="Hospital Logo" className="w-40 mb-4" />
        )}
        <p className="text-sm text-black-500 italic font-bold">
          Trusted by 10,000+ patients across regions. Your health, our priority.
        </p>
      </div>
    </div>
  );
};

export default About;
