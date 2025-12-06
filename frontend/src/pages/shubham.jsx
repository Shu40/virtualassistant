// Shubham.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import shubhamImg from '../assets/shubham.jpeg'; // apna profile/animated image yaha daal do

export default function Shubham() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#020617] via-[#051029] to-[#001022] flex flex-col items-center justify-center p-6 text-white font-mono">
      
      <div className="flex flex-col items-center gap-6 bg-[rgba(0,0,0,0.4)] border border-[rgba(0,255,200,0.1)] rounded-2xl p-8 shadow-2xl backdrop-blur-md">
        <img src={shubhamImg} alt="Shubham" className="w-40 h-40 rounded-full border-2 border-[#00ffc2] shadow-lg animate-pulse"/>
        
        <h1 className="text-3xl text-[#00ffc2] font-bold">Hi! I'm Shubham</h1>
        <p className="text-center text-[#9fffdc] text-lg max-w-md">
          I'm a Cybersecurity Enthusiast, MERN Stack Developer, and Ethical Hacker.
          I love building hacker-style UIs, AI assistants, and exploring cool tech projects.
        </p>
        
        <div className="flex gap-4 mt-4">
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-gradient-to-r from-[#00ffa3] to-[#00d7ff] text-black font-semibold rounded-lg hover:scale-105 transition-transform shadow-md"
          >
            Back to Home
          </button>
          <a 
            href="https://github.com/your-github" target="_blank" rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-black font-semibold rounded-lg hover:scale-105 transition-transform shadow-md"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* subtle neon animation in background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full animate-slide bg-[linear-gradient(90deg,transparent,rgba(0,255,200,0.06),transparent)]"></div>
      </div>

      <style>{`
        @keyframes slide { from { transform: translateX(-100%);} to { transform: translateX(100%);} }
        .animate-slide { animation: slide 8s linear infinite; }
      `}</style>
    </div>
  );
}
