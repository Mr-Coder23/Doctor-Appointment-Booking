import React from 'react';
import { assets } from '../assets/assets';

export const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-blue-600">
        <span className="text-blue-700 font-bold">CONTACT US</span>
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm px-6">
        <img
          className="w-full md:max-w-[360px] rounded shadow-lg"
          src={assets?.contact_image}
          alt="Contact"
        />

        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semibold text-lg text-gray-700">Our OFFICE</p>
          <p className="text-gray-500">
            AT/PO : GADASILA DHENKANAL <br />
            DHENKANAL, ODISHA - 759025, INDIA
          </p>
          <p className="text-gray-500">
            TELEPHONE : 7327989804 <br />
            EMAIL :{' '}
            <a
              href="mailto:rathrudramadhab80@gmail.com"
              className="underline text-blue-600 hover:text-blue-800"
            >
              rathrudramadhab80@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
