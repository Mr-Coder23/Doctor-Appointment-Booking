import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const DoctorSession = () => {
  const { state } = useLocation();
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [notes, setNotes] = useState('');

  const patient = state?.patient || {
    name: 'Ananya Das',
    age: 29,
    gender: 'Female',
    contact: '+91 9876543210',
    symptoms: 'Fever, Headache, Fatigue',
  };

  const sessionKey = `notes_${patient.name.replace(/\s/g, '')}`;

  useEffect(() => {
    const saved = localStorage.getItem(sessionKey);
    if (saved) setNotes(saved);
  }, [sessionKey]);

  const handleSaveNotes = () => {
    localStorage.setItem(sessionKey, notes);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Virtual Consultation</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Video Call Panel */}
        <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col justify-between">
          <div className="rounded overflow-hidden h-64 bg-black">
            {sessionActive ? (
              <iframe
                src="https://meet.jit.si/RudramadhabHealthSession"
                allow="camera; microphone; fullscreen; display-capture"
                style={{ width: '100%', height: '100%', border: 'none' }}
                title="Jitsi Live Session"
              ></iframe>
            ) : (
              <div className="text-white flex items-center justify-center h-full">
                <p>📹 Waiting to start...</p>
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-4 justify-center">
            {!sessionComplete ? (
              <>
                <button
                  onClick={() => setSessionActive(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Start Session
                </button>
                <button
                  onClick={() => setSessionActive(false)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  End Session
                </button>
                <button
                  onClick={() => setSessionComplete(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Mark as Complete
                </button>
              </>
            ) : (
              <p className="text-green-700 font-semibold">✅ Consultation Completed</p>
            )}
          </div>
        </div>

        {/* Patient Info */}
        <div className="bg-white rounded-lg shadow-lg p-4">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">Patient Details</h2>
          <ul className="text-sm text-gray-600 space-y-1">
            <li><strong>Name:</strong> {patient.name}</li>
            <li><strong>Age:</strong> {patient.age}</li>
            <li><strong>Gender:</strong> {patient.gender}</li>
            <li><strong>Contact:</strong> <a href={`tel:${patient.contact}`} className="underline">{patient.contact}</a></li>
            <li><strong>Symptoms:</strong> {patient.symptoms}</li>
          </ul>
        </div>
      </div>

      {/* Consultation Notes */}
      <div className="mt-6">
        <label className="block text-sm font-medium mb-1 text-gray-700">
          Consultation Notes
        </label>
        <textarea
          rows="4"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={handleSaveNotes}
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Add any prescription, follow-up details, or health notes..."
        />
        <p className="text-xs text-gray-400 mt-1">Notes auto-saved for this session.</p>
      </div>
    </div>
  );
};

export default DoctorSession;
