import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/adminContext';

const Sidebar = () => {
  const { aToken } = useContext(AdminContext) || {};

  if (!aToken) return null;

  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-2 py-3.5 md:px-9 md:min-w-72 cursor-pointer ${
      isActive ? 'bg-[#F2F3FF] border-r-4 border-r-primary' : ''
    }`;

  return (
    <div className='min-w-[200px] p-4 bg-white shadow-lg'>
      <ul className='flex flex-col gap-4'>
        <NavLink className={navLinkStyle} to='/admin-dashboard'>
          <img src={assets.home_icon} alt='Dashboard' />
          <p>Dashboard</p>
        </NavLink>

        <NavLink className={navLinkStyle} to='/all-appointments'>
          <img src={assets.appointment_icon} alt='Appointments' />
          <p>Appointments</p>
        </NavLink>

        <NavLink className={navLinkStyle} to='/add-doctors'>
          <img src={assets.add_icon} alt='Add Doctor' />
          <p>Add Doctor</p>
        </NavLink>

        <NavLink className={navLinkStyle} to='/doctor-list'>
          <img src={assets.people_icon} alt='Doctor List' />
          <p>Doctor List</p>
        </NavLink>
      </ul>
    </div>
  );
};

export default Sidebar;
