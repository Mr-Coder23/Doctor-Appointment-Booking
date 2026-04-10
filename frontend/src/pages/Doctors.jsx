import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Doctors = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const [filteredDoctors, setFilteredDoctors] = useState([]);

  // ✅ Fix: useEffect with clean dependency array
  useEffect(() => {
    if (speciality) {
      const filtered = doctors.filter(
        (doc) =>
          doc.speciality?.toLowerCase() === speciality.toLowerCase()
      );
      setFilteredDoctors(filtered);
    } else {
      setFilteredDoctors(doctors);
    }
  }, [speciality, doctors]); // ❗️No filteredDoctors here

  const specialities = [
    'General Physician',
    'Gynecologist',
    'Dermatologist',
    'Pediatrician',
    'Neurologist',
    'Gastroenterologist',
  ];

  return (
    <div className="px-6 py-10">
      <h1 className="text-2xl font-semibold text-blue-700 mb-6">
        Browse Through Our Specialists
      </h1>

      {/* 🔘 Filter Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10 text-sm">
        {specialities.map((spec, index) => (
          <button
            key={index}
            onClick={() =>
              speciality === spec
                ? navigate('/doctors')
                : navigate(`/doctors/${spec}`)
            }
            className={`w-full sm:w-auto pl-3 py-2 pr-16 border border-gray-400 rounded-full transition-all cursor-pointer ${
              speciality === spec
                ? 'bg-indigo-100 text-black font-medium'
                : 'bg-white'
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* 👨‍⚕️ Doctor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((item) => (
            <div
              key={item._id}
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="border border-blue-400 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition duration-300 shadow-md bg-white"
            >
              <img
                className="bg-blue-100 w-full h-40 object-cover"
                src={item.image}
                alt={item.name}
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-green-600 mb-1">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <p className="text-green-700">Available</p>
                </div>
                <p className="text-yellow-700 text-lg font-semibold">{item.name}</p>
                <p className="text-pink-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 italic">
            No doctors found for this speciality.
          </p>
        )}
      </div>
    </div>
  );
};

export default Doctors;
