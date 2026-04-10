import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-10 bg-pink-500">
      
      {/* Left Side */}
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl md:text-4xl font-bold leading-tight text-gray-800">
          Book Appointment <br /> With Trusted Doctors
        </h1>
        <div className="flex items-start gap-4">
          {assets?.group_profiles && (
            <img src={assets.group_profiles} alt="Group profiles" className="w-12 h-12" />
          )}
          <p className="text-gray-100 text-lg">
            Simply browse through our extensive list of trusted doctors <br />
            Schedule your appointment hassle-free.
          </p>
        </div>
        <a
          href="#speciality"
          className="inline-flex items-center bg-blue-700 text-white px-6 py-3 rounded-full text-base font-medium hover:bg-blue-800 transition"
        >
          Book Appointment
          {assets?.arrow_icon && (
            <img src={assets.arrow_icon} alt="Arrow" className="ml-2 w-4 h-4" />
          )}
        </a>
      </div>

      {/* Right Side */}
      <div className="mt-10 md:mt-0 md:w-1/2">
        {assets?.header_img ? (
          <img
            src={assets.header_img}
            alt="Doctor appointment"
            className="w-full max-w-md mx-auto"
          />
        ) : (
          <div className="text-white/70 italic text-sm">Image not available</div>
        )}
      </div>
    </div>
  );
};

export default Header;
