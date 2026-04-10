import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Page Components
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import MyProfile from './pages/MyProfile';
import MyAppointments from './pages/MyAppointments';
import Appointment from './pages/Appointment';
import Payment from './pages/Payment'; // ✅ Added this import

// Layout Components
import { Navbar } from './Components/Navbar';
import Footer from './Components/Footer';
import PrivacyPolicy from './pages/PrivaccyPolicy';
import DoctorSession from './pages/DoctorSession';



// Styles
import './index.css';

const App = () => {
  return (
    <div className="bg-[#f6f8fb] text-gray-900 mx-4 sm:mx-[10%] min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
          <Route path="/appointment/:docId" element={<Appointment />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
          <Route path="/payment" element={<Payment />} /> {/* ✅ Fixed route */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/doctor-session" element={<DoctorSession />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
