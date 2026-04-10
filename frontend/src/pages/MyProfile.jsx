import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const MyProfile = () => {
  const { assets } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);

  const [userData, setUserData] = useState({
    name: 'Rudramadhab Rath',
    image: assets?.profile_pic,
    email: 'rathrudramadhab80@gmail.com',
    phone: '+91 7327989804',
    gender: 'Male',
    dob: '2004-10-10',
    address: {
      line1: 'At/Po: Gadasila Dhenkanal',
      line2: 'Pin : 759025',
      line3: 'Odisha, India',
    },
  });

  const handleInputChange = (field, value) => {
    setUserData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddressChange = (lineKey, value) => {
    setUserData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [lineKey]: value,
      },
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="bg-white shadow-lg p-8 rounded-xl max-w-md w-full text-sm text-gray-700">
        <div className="text-center">
          <img
            src={userData.image}
            alt={userData.name}
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-blue-600"
          />

          {isEdit ? (
            <input
              type="text"
              value={userData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="border px-2 py-1 rounded text-center mb-1 w-full font-semibold text-blue-700"
            />
          ) : (
            <h2 className="text-lg font-semibold text-blue-700">{userData.name}</h2>
          )}
        </div>

        <div className="mt-6 space-y-2">
          {isEdit ? (
            <>
              <input
                type="email"
                value={userData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Email"
              />
              <input
                type="text"
                value={userData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Phone"
              />
              <input
                type="text"
                value={userData.gender}
                onChange={(e) => handleInputChange('gender', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Gender"
              />
              <input
                type="date"
                value={userData.dob}
                onChange={(e) => handleInputChange('dob', e.target.value)}
                className="border px-2 py-1 rounded w-full"
              />
              <input
                type="text"
                value={userData.address.line1}
                onChange={(e) => handleAddressChange('line1', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Address Line 1"
              />
              <input
                type="text"
                value={userData.address.line2}
                onChange={(e) => handleAddressChange('line2', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Address Line 2"
              />
              <input
                type="text"
                value={userData.address.line3}
                onChange={(e) => handleAddressChange('line3', e.target.value)}
                className="border px-2 py-1 rounded w-full"
                placeholder="Address Line 3"
              />
            </>
          ) : (
            <>
              <p><span className="font-medium">Email:</span> {userData.email}</p>
              <p><span className="font-medium">Phone:</span> {userData.phone}</p>
              <p><span className="font-medium">Gender:</span> {userData.gender}</p>
              <p><span className="font-medium">Date of Birth:</span> {userData.dob}</p>
              <p>
                <span className="font-medium">Address:</span><br />
                {userData.address.line1}<br />
                {userData.address.line2}<br />
                {userData.address.line3}
              </p>
            </>
          )}
        </div>

        {/* 🔘 Moved Edit Button to Bottom */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsEdit((prev) => !prev)}
            className="text-xs text-blue-500 underline hover:text-blue-700"
          >
            {isEdit ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
