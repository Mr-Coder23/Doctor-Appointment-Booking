import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const TopDoctors = () => {
  const navigate = useNavigate();
  const appContext = useContext(AppContext);
  const doctors = appContext?.doctors || [];

  return (
    <div className="bg-purple-500 py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-green-800 border rounded-lg flex flex-col items-center gap-4 text-gray-900 md:mx-12 px-6 py-10 shadow-lg">
        <h1 className="text-2xl font-bold text-yellow-500">Top Doctors</h1>
        <p className="sm:w-2/3 text-center text-sm font-medium text-green-200">
          Browse our list of highly experienced and trusted doctors to find your perfect match.
        </p>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-5">
          {doctors.slice(0, 10).map((item) => (
            <div
              key={item._id}
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="border border-blue-400 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-300 shadow-md bg-white"
            >
              <img
                className="w-full h-40 object-cover bg-blue-100"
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
          ))}
        </div>

        <button
          onClick={() => {
            navigate('/doctors');
            scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-red-100 text-blue-800 px-10 py-3 rounded-full mt-10 font-semibold hover:bg-red-200 transition"
        >
          More
        </button>
      </div>
    </div>
  );
};

export default TopDoctors;
