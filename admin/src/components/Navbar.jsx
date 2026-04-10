import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/adminContext';

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const navigate = useNavigate();

  const logout = () => {
    if (aToken && setAToken) {
      setAToken('');
      localStorage.removeItem('aToken');
    }
    navigate('/');
  };

  return (
    <div className='flex justify-between items-center px-4 py-3 sm:px-10 border-b bg-green-400'>
      <div className='flex items-center gap-2 text-xs'>
        <img
          className='w-36 sm:w-40 cursor-pointer'
          src={assets.admin_logo}
          alt="Admin Logo"
        />
        <p className="border px-3 py-1 rounded-full border-gray-900 text-white font-bold bg-hover hover:bg-gray-400 cursor-pointer">
          {aToken ? 'Admin' : 'Doctor'}
        </p>
      </div>
      <button
        onClick={logout}
        className='bg-primary text-white text-sm px-10 py-2 rounded-full bg-hover hover:bg-gray-400 cursor-pointer'
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
