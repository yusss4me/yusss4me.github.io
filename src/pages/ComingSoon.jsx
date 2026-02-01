import React from 'react'
import { Link } from 'react-router-dom'
import "../styles/style.css";

function ComingSoon() {
  return (
    <div className="relative min-h-screen bg-[#5e6f92] flex items-center justify-center">
      
      {/* Tombol Back di Pojok Kiri Atas */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-white/80 hover:text-white transition-all group"
      >
        <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
        <span className="text-sm font-Lato tracking-widest uppercase">Back</span>
      </Link>

      {/* Konten Utama */}
      <div className="text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-Oswald text-white tracking-tighter italic">
          COMING SOON!!!
        </h1>
        
      </div>

    </div>
  )
}

export default ComingSoon