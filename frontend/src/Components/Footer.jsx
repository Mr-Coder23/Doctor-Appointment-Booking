import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-900 text-white px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & Intro */}
        <div>
          <img src={assets?.logo} alt="Logo" className="w-40 mb-4" />
          <p className="text-sm text-gray-300 leading-relaxed">
            Created by <span className="text-white font-semibold">Rudramadhab Rath</span> — Full Stack Developer (MERN). Building real-world solutions through clean code, great UX, and relentless iteration.
          </p>
        </div>

        {/* Company Navigation */}
        <div>
          <h3 className="font-bold mb-3">Company</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <button className="hover:underline" onClick={() => navigate('/')}>Home</button>
            </li>
            <li>
              <button className="hover:underline" onClick={() => navigate('/about')}>About Us</button>
            </li>
            <li>
              <button className="hover:underline" onClick={() => navigate('/contact')}>Contact Us</button>
            </li>
            <li>
              <button className="hover:underline" onClick={() => navigate('/privacy-policy')}>Privacy Policy</button>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-bold mb-3">Get In Touch</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              📞 <a href="tel:+917327989804" className="underline hover:text-white">+91 7327989804</a>
            </li>
            <li>
              📧 <a href="mailto:rathrudramadhab80@gmail.com" className="underline hover:text-white">rathrudramadhab80@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Rudramadhab HealthApp. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
