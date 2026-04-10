import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Login from './pages/Doctor/Login';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AddDoctor from './pages/Admin/AddDoctor';
import AllAppointments from './pages/Admin/AllAppointments';
import DashBoard from './pages/Admin/Dashboard';
import DoctorsList from './pages/Admin/DoctorsList';
import { AdminContext } from './context/adminContext';

const App = () => {
  const { aToken } = useContext(AdminContext) || {};

  if (!aToken) {
    return (
      <>
        <Login />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className='bg-[#F8F9FD] min-h-screen'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <div className='flex-1 p-4'>
          <Routes>
            <Route path='/' element={<DashBoard />} />
            <Route path='/admin-dashboard' element={<DashBoard />} />
            <Route path='/all-appointments' element={<AllAppointments />} />
            <Route path='/add-doctors' element={<AddDoctor />} />
            <Route path='/doctor-list' element={<DoctorsList />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
