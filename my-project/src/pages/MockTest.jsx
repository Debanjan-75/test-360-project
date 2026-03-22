import React from 'react';
import {useNavigate } from 'react-router-dom';

const MockTest = () => {
  const navigate = useNavigate();

  const handleStartTest = () => {
    // 3. This matches the path="/mocktest" you set in App.jsx
    navigate('/mocktest');
  };


  return (
    <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-4xl font-black text-[#1a2332] mb-6">ESIC Paramedical (Pharmacist)</h1>
        <p className="text-gray-700 text-lg font-bold">
          Upcoming
        </p>
        <div className="flex gap-4">
      <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300" onClick={handleStartTest}>
        Start Mock Test
      </button>

      <button className="mt-8 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition duration-300">
        Details
      </button>
      </div>

      </div>
    </div>
  );
};

export default MockTest;