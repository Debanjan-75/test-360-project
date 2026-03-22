import React from 'react';

const Contactus = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
            <h1 className="text-4xl font-black text-[#1a2332] mb-6">Contact Us</h1>
            <p className="text-gray-700 text-lg mb-4">
                If you have any questions, feedback, or need assistance, feel free to reach out to us!
            </p>
            <ul className="text-gray-700 text-lg space-y-2">
                <li><strong>Telegram:</strong> https://t.me/TEST_360</li>
                <li><strong>Email:</strong> archive.test360@gmail.com</li>
                <li><strong>Phone:</strong> +91 12345 67890</li>
                <li><strong>Address:</strong> 123 Test Street, Exam City, Country</li>
            </ul>
        </div>
    </div>
  );
};

export default Contactus;