import React from 'react';

const aboutus = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-4xl font-black text-[#1a2332] mb-6">About TEST 360</h1>
        <img
          src="./src/images/logo.png"
          alt="TEST 360 Logo"
          className="w-14 h-20 object-cover flex-center rounded-2xl mb-6 shadow-lg border border-gray-200"
        />
        <div className="space-y-6 text-gray-700 text-lg">
          <p>
            <span className="font-bold">Welcome to TEST 360!</span> 
            We are a dedicated platform for pharmacy students preparing for competitive exams like RRB and AIIMS.
          </p>
          <p>
            Our mission is to provide exam specific high-quality mock tests to help you succeed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default aboutus;