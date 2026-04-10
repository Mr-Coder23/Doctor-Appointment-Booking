import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 items-center justify-between flex-wrap lg:flex-nowrap">
      
      {/* -------- Left Side -------- */}
      <div className="flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 text-white">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold">
          <p>Book Appointment</p>
          <p className="mt-4 text-lg sm:text-xl md:text-2xl font-normal text-white/90">
            With 100+ Trusted Doctors
          </p>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-blue-800 active:scale-95 transition duration-300 ease-in-out"
        >
          Create Account
        </button>
      </div>

      {/* -------- Right Side -------- */}
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative">
        {assets?.appointment_img ? (
          <img
            className="w-full absolute bottom-0 right-0 max-w-md"
            src={assets.appointment_img}
            alt="Appointment"
          />
        ) : (
          <div className="text-sm text-white/70 italic">Image not available</div>
        )}
      </div>
    </div>
  );
};

export default Banner;
