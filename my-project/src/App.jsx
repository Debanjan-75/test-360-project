// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Aboutus from './pages/Aboutus.jsx';
import Blog from './pages/Blog.jsx';
import MockTest from './pages/MockTest.jsx';
import Contactus from './pages/Contactus.jsx';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col items-center font-sans">
        
        {/* HEADER - Stays on all pages */}
        <header className="w-full bg-linear-to-r from-green-400 to-green-700 py-10 px-5 text-white">
          <h1 className="text-5xl font-black">TEST <span className="text-yellow-400">360</span></h1>
          <p className="text-lg mt-2">Cut the Noise. Crack the Exam.</p>
        </header>

        {/* NAVIGATION BAR - Stays on all pages */}
        <nav className="w-full bg-green-800 py-4 flex justify-center space-x-8 text-white">
          <Link to="/" className="hover:text-orange-400">Home</Link>
          <Link to="/about" className="hover:text-orange-400">About Us</Link>
          <Link to="/mocktest" className="hover:text-orange-400">Mock Test</Link>
          <Link to="/blog" className="hover:text-orange-400">Blog</Link>
          <Link to="/contact" className="hover:text-orange-400">Contact Us</Link>
        </nav>

        {/* PAGE CONTENT - This changes based on the URL */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/mocktest" element={<MockTest />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contactus />} />
        </Routes>

        {/* FOOTER - Stays on all pages */}
        <footer className="w-full bg-black py-10 text-center text-white mt-auto">
          <p>&copy; 2026 TEST 360. All rights reserved.</p>
        </footer>

      </div>
    </Router>
  );
}

export default App;