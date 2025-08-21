// src/components/Hero.js
import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Frontend Developer
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-amber-400">
            Crafting clean, elegant, and efficient user interfaces.
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
            I build responsive and accessible web applications with a focus on modern technologies and user-centric design.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a href="#projects" className="px-6 py-3 rounded-lg bg-amber-500 text-gray-900 font-bold hover:bg-amber-400 transition-all duration-300">
              View My Work
            </a>
            <a href="#contact" className="px-6 py-3 rounded-lg border-2 border-gray-600 text-white font-bold hover:bg-gray-800 hover:border-gray-800 transition-all duration-300">
              Get In Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}