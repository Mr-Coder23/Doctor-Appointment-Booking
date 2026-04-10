import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import { AdminContext } from '../../context/adminContext';
import axios from 'axios';
import {toast} from 'react-toastify'

const Login = () => {
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setAToken, backendUrl } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!backendUrl) {
      console.error("Backend URL not defined in AdminContext");
      alert("Backend URL not found. Check your context.");
      return;
    }

    try {
      const url = state === 'Admin'
        ? `${backendUrl}/api/admin/login`
        : `${backendUrl}/api/doctor/login`;

      const { data } = await axios.post(url, { email, password });

      if (data.success) {
        localStorage.setItem('aToken',data.token)
        setAToken(data.token); // Save token to context
        console.log("Token saved:", data.token);
        alert("Login successful");
      } else {
       toast.error(data.message)
      }
    } catch (error) {
      console.error("Login error:", error.response?.data?.message || error.message);
      alert("Login failed. Check credentials or server.");
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg bg-gray-300 text-black font-bold">
        <p className="text-3xl font-bold m-auto">
          <span className="text-primary">{state} Login</span>
        </p>
        <div className="w-full">
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="border rounded w-full p-2 mt-1"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="border rounded w-full p-2 mt-1"
            type="password"
            required
          />
        </div>

        <button className="bg-green-500 text-black w-full py-2 rounded-md text-base font-bold">
          Login
        </button>

        {state === 'Admin' ? (
          <p>
            Doctor Login?
            <span
              className="text-primary underline cursor-pointer"
              onClick={() => setState('Doctor')}
            >
              {' '}
              Click Here
            </span>
          </p>
        ) : (
          <p>
            Admin Login?
            <span
              className="text-primary underline cursor-pointer"
              onClick={() => setState('Admin')}
            >
              {' '}
              Click Here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
