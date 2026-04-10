import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-blue-50 px-6 py-10">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Privacy Policy</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-3xl mx-auto text-gray-800 text-sm leading-relaxed">
        <p className="mb-4">
          🗎 This application is intended solely for <strong>educational and learning purposes</strong>. It demonstrates web technologies through a simulated hospital appointment system.
        </p>

        <p className="mb-4">
          Any <strong>misuse, unauthorized access, or misrepresentation</strong> of content or identity may lead to strict consequences under applicable laws and digital safety regulations.
        </p>

        <p className="mb-4">
          The platform facilitates <strong>mock communication between patients and doctors</strong> regarding health symptoms, appointment scheduling, and session management. It does not provide actual medical advice, prescriptions, or diagnoses.
        </p>

        <p className="mb-4">
          All appointments and interactions are intended for <strong>ethical demonstration only</strong>. By using this application, you agree to respect its purpose and follow responsible usage guidelines.
        </p>

        <p className="text-gray-500 italic mt-6">
          Created and maintained by Rudramadhab Rath — Full Stack Developer (MERN)
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
