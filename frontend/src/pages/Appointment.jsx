import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import verified_icon from '../assets/verified_icon.svg';
import info_icon from '../assets/info_icon.svg';
import RelatedDoctors from '../Components/RelatedDoctors.jsx';

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);
  const navigate = useNavigate();

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(null);
  const [slotTime, setSlotTime] = useState('');
  const [showSlots, setShowSlots] = useState(false);

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  useEffect(() => {
    const doc = doctors.find(doc => doc._id === docId);
    setDocInfo(doc || null);
  }, [doctors, docId]);

  useEffect(() => {
    if (!docInfo) return;

    const generateSlots = () => {
      const allSlots = [];
      const now = new Date();
      const todayDayIndex = now.getDay(); // 0 = Sunday

      for (let offset = 0; offset < 7; offset++) {
        const dayDate = new Date();
        const daysAhead = (offset + (7 - todayDayIndex)) % 7;
        dayDate.setDate(now.getDate() + daysAhead);
        dayDate.setHours(10, 0, 0); // Start at 10:00 AM

        const endTime = new Date(dayDate);
        endTime.setHours(15, 0, 0); // End at 3:00 PM

        const timeSlots = [];
        while (dayDate < endTime) {
          timeSlots.push({
            datetime: new Date(dayDate),
            time: dayDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            day: daysOfWeek[dayDate.getDay()],
          });
          dayDate.setMinutes(dayDate.getMinutes() + 30);
        }

        allSlots.push(timeSlots);
      }

      setDocSlots(allSlots);
    };

    generateSlots();
  }, [docInfo]);

  const handleBookSlot = () => {
    if (slotIndex === null || slotTime === '') {
      alert('Please select a slot first.');
      return;
    }

    const selectedSlot = docSlots[slotIndex].find(s => s.time === slotTime);

    const appointment = {
      docId: docInfo._id,
      date: selectedSlot.datetime.toDateString(),
      time: selectedSlot.time,
    };

    const existing = JSON.parse(localStorage.getItem('appointments')) || [];
    const updated = [...existing, appointment];
    localStorage.setItem('appointments', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));

    alert(`Appointment confirmed on ${appointment.date} at ${appointment.time}`);
    navigate('/my-appointments');
  };

  if (!docInfo) {
    return (
      <div className="text-center p-10 text-gray-600 font-semibold">
        Loading doctor information...
      </div>
    );
  }

  return (
    <div className="bg-gray-300">
      {/* Doctor Info */}
      <div className="bg-primary flex flex-col sm:flex-row gap-4 p-4">
        <img className="w-full sm:max-w-72 rounded-lg" src={docInfo.image} alt={docInfo.name} />
        <div className="flex-1 border border-gray-200 rounded-lg p-6 bg-white">
          <p className="flex items-center gap-2 text-2xl font-medium text-black">
            {docInfo.name}
            <img className="w-5" src={verified_icon} alt="Verified" />
          </p>
          <div className="text-sm mt-1 text-green-800">
            <p>
              {docInfo.degree} - {docInfo.speciality}
              <button className="ml-2 px-2 py-0.5 border rounded-full text-xs">
                {docInfo.experience}
              </button>
            </p>
          </div>
          <p className="flex items-center gap-1 text-sm font-medium text-blue-800 mt-3">
            About <img src={info_icon} alt="Info" className="w-4 h-4" />
          </p>
          <p className="text-sm text-gray-600 max-w-[700px] mt-1">{docInfo.about}</p>
          <p className="text-green-600 font-medium mt-4">
            Appointment Fee: {currencySymbol}
            {docInfo.fees}
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className="mt-6 mx-2 sm:mx-4">
        <button
          onClick={() => setShowSlots(prev => !prev)}
          className="w-full text-left border border-pink-400 bg-gray-300 text-black text-lg font-bold px-4 py-2 rounded hover:bg-gray-400 transition"
        >
          Booking Slots {showSlots ? '▲' : '▼'}
        </button>

        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            showSlots ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-gradient-to-r from-teal-100 to-blue-100 p-4 mt-2 flex gap-4 overflow-x-auto rounded-xl shadow-inner">
            {docSlots.map((daySlots, index) => {
              const firstSlot = daySlots[0];
              if (!firstSlot) return null;

              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-3 min-w-[140px] min-h-[220px] flex flex-col justify-between"
                >
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-700">{firstSlot.day}</p>
                    <p className="text-xs text-gray-500">{firstSlot.datetime.toDateString()}</p>
                  </div>

                  <div className="flex gap-2 flex-wrap justify-center mt-2">
                    {daySlots.map((slot, i) => (
                      <button
                        key={i}
                        className={`px-3 py-1 rounded-full text-sm transition outline-none focus:outline-none ${
                          slotIndex === index && slotTime === slot.time
                            ? 'bg-teal-600 text-white shadow-md scale-[1.05]'
                            : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                        }`}
                        onClick={() => {
                          setSlotIndex(index);
                          setSlotTime(slot.time);
                        }}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Confirm Button */}
        {showSlots && (
          <div className="mt-4 text-center">
            <button
              onClick={handleBookSlot}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Confirm Appointment
            </button>
          </div>
        )}
      </div>

      {/* Related Doctors */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  );
};

export default Appointment;
