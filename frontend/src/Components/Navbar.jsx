import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

export const Navbar = () => {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false)
  const [token, setTokenMenu] = useState(true)
  
  return (
    <div className='bg-orange-700 flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
        <img onClick={()=>navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt=""/>
        
        {/* Fixed navigation items */}
        <ul className='hidden md:flex items-center gap-6 font-medium'>
            <NavLink to="/">
                <li className='py-1'>Home</li>
                <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hiden'/>
            </NavLink>
            <NavLink to="/doctors">
                <li className='py-1'>All Doctors</li>
                <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hiden'/>
            </NavLink>
            <NavLink to="/about">
                <li className='py-1'>About</li>
                <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hiden'/>
            </NavLink>
            <NavLink to="/contact">
                <li className='py-1'>Contact</li>
                <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hiden'/>
            </NavLink>
        </ul>

        <div className="flex items-center gap-4">
            {
                token ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                    <img className='w-8 rounded-full' src={assets.profile_pic} alt="" />
                    <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                    <div className='absolute top-0 right-0 pt-14 text-base font-medium text-grey-600 z-20 hidden group-hover:block'>
                    <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                        <p onClick={()=>navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                        <p onClick={()=>navigate('my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                        <p onClick={()=>setTokenMenu(false)} className='hover:text-black cursor-pointer'>Logout</p>
                      </div>
                </div>
            </div>
                :<button
  onClick={() => navigate('/login')}
  className="bg-pink-1000  text-red px-10 py-15 rounded-full font-bold shadow-md transition duration-3000 active:scale-995"
>
  Create Account
</button>










            }
        
        </div>
    </div>
  )
}
