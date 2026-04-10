import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <div className="p-10 text-center text-gray-500">Invalid payment info.</div>;

  const { doctorName, fees, date, time } = state;

  const apps = [
    {
  name: 'PhonePe',
  logo: 'https://cdn.simpleicons.org/phonepe/5F259F',
  link: 'https://play.google.com/store/apps/details?id=com.phonepe.app',
},
{
  name: 'Google Pay',
  logo: 'https://cdn.simpleicons.org/googlepay/4285F4',
  link: 'https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user',
},
{
  name: 'Paytm',
  logo: 'https://cdn.simpleicons.org/paytm/002770',
  link: 'https://play.google.com/store/apps/details?id=net.one97.paytm',
}

  ];

  return (
    <div className="bg-primary min-h-screen bg-gradient-to-br from-blue-100 to-teal-100 flex flex-col items-center justify-center px-6">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-blue-700 mb-4">Confirm Payment</h2>
        <p className="text-gray-700 mb-1">Doctor: <strong>{doctorName}</strong></p>
        <p className="text-gray-700 mb-1">Date: {date}</p>
        <p className="text-gray-700 mb-1">Time: {time}</p>
        <p className="text-green-600 font-medium text-lg mt-2 mb-4">
          Amount: ₹{fees}
        </p>

        <p className="text-sm text-gray-600 mb-2">Choose Payment Method:</p>

        <div className="flex gap-4 justify-center mb-6 flex-wrap">
          {apps.map((app) => (
            <a
              key={app.name}
              href={app.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-gray-50 hover:bg-teal-100 transition"
            >
              <img src={app.logo} alt={app.name} className="w-6 h-6" />
              <span className="font-medium text-sm text-gray-800">{app.name}</span>
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-400 text-center">This will open the selected app or its download page.</p>
      </div>
    </div>
  );
};

export default Payment;
