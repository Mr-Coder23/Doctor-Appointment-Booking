import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const MyAppointments = () => {
  const { doctors } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = () => {
      const stored = JSON.parse(localStorage.getItem('appointments')) || [];
      setAppointments(stored);
    };

    fetchAppointments();

    window.addEventListener('storage', fetchAppointments);
    return () => {
      window.removeEventListener('storage', fetchAppointments);
    };
  }, []);

  const handleCancel = (index) => {
    const updated = appointments.filter((_, i) => i !== index);
    localStorage.setItem('appointments', JSON.stringify(updated));
    setAppointments(updated);
  };

  const handlePayNow = (doctor, booking) => {
    navigate('/payment', {
      state: {
        doctorName: doctor.name,
        fees: doctor.fees,
        upi: doctor.upi || 'pay@upi',
        date: booking.date,
        time: booking.time,
      },
    });
  };

  return (
    <div className="px-6 py-10 min-h-screen bg-blue-50">
      <h1 className="text-2xl font-semibold text-blue-700 mb-6">
        My Appointments ({appointments.length})
      </h1>

      {appointments.length === 0 ? (
        <p className="text-gray-500 italic">
          You currently have no appointments booked.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appointments.map((booking, index) => {
            const doctor = doctors.find((doc) => doc._id === booking.docId);
            if (!doctor) return null;

            return (
              <div
                key={index}
                className="border rounded-lg shadow-sm p-4 flex gap-4 bg-white hover:shadow-md transition"
              >
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex flex-col justify-between text-sm flex-1">
                  <p className="text-lg font-semibold text-gray-800">{doctor.name}</p>
                  <p className="text-indigo-600">{doctor.speciality}</p>
                  <p className="text-gray-600">Date: {booking.date}</p>
                  <p className="text-gray-600">Time: {booking.time}</p>
                  <p className="text-gray-600">Fees: ₹{doctor.fees}</p>
                  <p className="text-gray-500 italic mb-2">{doctor.about}</p>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleCancel(index)}
                      className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handlePayNow(doctor, booking)}
                      className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                    >
                      Pay Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
