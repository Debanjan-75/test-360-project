import React from 'react';

const Home = () => {
  return (
    <div className="flex flex-col items-center">
      <main className="max-w-5xl w-full justify-center p-8 grid grid-cols-1 md:grid-cols-1 gap-5 mt-12">
        {/* RRB Pharmacist Mock Test 2026 */}
        <div className="mt-12 max-w-4xl p-6 flex flex-col justify-center rounded-xl px-3 py-5 bg-black shadow-lg">
          <div className="relative group w-full overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="./src/images/Northern railway Hospital.jpg"
              alt="Northern Railway Hospital"
              className="relative mx-auto block w-full h-130 rounded-2xl shadow-2xl border border-white/50 transition-transform duration-500 ease-in-out group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
              <h1 className="text-white text-3xl md:text-5xl font-bold text-center px-4 drop-shadow-lg">
                <span className="text-orange-400">RRB <span className="text-green-400">Pharmacist</span></span> <br />
                <span className="text-yellow-400">Mock Test 2026</span>
              </h1>
              <p className="text-white text-lg mt-4">Prepare for your upcoming RRB Pharmacist exam with our latest mock tests</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  ); // Fixed: This closes the return (
}; // Fixed: This closes the const Home = () => {

export default Home; // Added: This allows App.jsx to see this file