import React from 'react';
import { specialityData } from '../assets/assets';
import { Link } from 'react-router-dom';

const SpecialityMenu = () => {
  return (
    <div
      className="border border-green-500 bg-primary flex flex-col items-center gap-4 py-16 text-gray-800"
      id="speciality"
    >
      <h1 className="text-3xl font-bold">Find by Speciality</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Explore the doctor details according to your patient's needs.
      </p>

      <div className="flex sm:justify-center">
        <div className="flex flex-wrap justify-center gap-6">
          {specialityData?.length > 0 ? (
            specialityData.map((item, index) => (
              <Link
                to={`/doctors/${item.speciality}`}
                key={index}
                className="flex flex-col items-center gap-2 hover:text-blue-700 w-20 transition-all"
              >
                <img
                  src={item.image}
                  alt={item.speciality}
                  className="w-16 h-16 object-cover rounded-full border border-white shadow-sm"
                />
                <p className="text-sm text-center font-medium">{item.speciality}</p>
              </Link>
            ))
          ) : (
            <p className="text-gray-100 italic text-sm">
              No specialties available at the moment.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpecialityMenu;
