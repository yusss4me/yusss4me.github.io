import React from "react";
import "../styles/style.css";
import foto from "../assets/img/profile.jpg";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

function Hero() {
  return (
    <section className=" flex items-center justify-center  px-6 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* SISI KIRI: TEKS (Typography Focus) */}
        <div className="text-left ">
          <motion.h1
            initial= {{width: 0}}
            animate= {{width: "100%"}}
            transition={{duration: 2, ease: "easeInOut"}}
            className="text-6xl md:text-8xl font-Oswald  text-white overflow-hidden border-r-4 border-blue-500 pr-2 mb-6">
            WELLCOME TO THE PAGE <br />
            
          </motion.h1>
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }} 
            className="font-Lato text-gray-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            Something is come, go hire me
          </motion.p>
          
        </div>

        {/* SISI KANAN: FOTO (Modern Visual) */}
        <div className="gap-8 relative flex flex-col items-center text-center justify-center lg:justify-end animate-hero" style={{ animationDelay: '0.2s' }}>
          {/* Efek Cahaya di belakang foto */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/30 blur-[80px] rounded-full" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl border overflow-hidden border-white/10 grayscale hover:grayscale-0 transition-all duration-500 transform hover:rotate-2">
            <img 
              src={foto} // Ganti dengan path foto kamu di src/assets/
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Badge Interaktif */}
          <Link to="/coming-soon">
          <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="flex gap-4 ">
            <button className="cursor-pointer px-8 py-3 bg-white  text-black font-bold rounded-full hover:scale-105 transition-transform" >
              Hire Me
            </button>
          </motion.div>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Hero;
