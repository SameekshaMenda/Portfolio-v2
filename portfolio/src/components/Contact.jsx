import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Contact() {
  // A simple animation for the container to fade in
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        staggerChildren: 0.2 // This will make children animate one by one
      } 
    },
  };

  // Animation for child elements to fade in
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="contact" className="py-24">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 
          className="text-4xl text-center font-extrabold text-white mb-4"
          variants={itemVariants}
        >
          Get in Touch
        </motion.h2>
        <motion.p 
          className="text-lg text-center text-zinc-600 mb-12 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          I'm currently open to new opportunities and collaborations. Feel free to send me a message or connect with me on social media.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Form */}
          <motion.div 
            className="bg-white p-8 rounded-2xl shadow-lg"
            variants={itemVariants}
          >
            {/* Note about form submission */}
            <p className="text-center text-sm text-zinc-500 mb-6">
              To make this form work, you can use a service like{' '}
              <a href="https://formspree.io/" target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold underline">
                Formspree
              </a>.
            </p>
            <form 
              action="YOUR_FORMSPREE_ENDPOINT" // Replace with your Formspree endpoint
              method="POST"
              className="space-y-5"
            >
              <div>
                <label htmlFor="name" className="font-semibold text-zinc-700 block mb-1">Your Name</label>
                <input 
                  id="name" 
                  name="name" 
                  placeholder="John Doe" 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-shadow" 
                />
              </div>
              <div>
                <label htmlFor="email" className="font-semibold text-zinc-700 block mb-1">Your Email</label>
                <input 
                  id="email" 
                  name="email" 
                  placeholder="john.doe@example.com" 
                  type="email" 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-shadow" 
                />
              </div>
              <div>
                <label htmlFor="message" className="font-semibold text-zinc-700 block mb-1">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  placeholder="Your message here..." 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-shadow"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full px-6 py-3 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-600 hover:scale-105 transform transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Right Column: Contact Info & Socials */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-black mb-4">Contact Information</h3>
              <div className="flex items-center space-x-4 text-lg">
                <FaEnvelope className="text-amber-500 text-2xl" />
                <a href="mailto:you@example.com" className="text-zinc-700 hover:text-amber-600 transition-colors">
                  menda.sameekshaa@gmail.com
                </a>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-black mb-4">Find Me On</h3>
              <div className="flex space-x-5">
                <a href="https://github.com/SameekshaMenda" target="_blank" rel="noreferrer" className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl text-zinc-600 hover:text-white hover:bg-black transition-all duration-300 transform hover:scale-110">
                  <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/sameeksha-menda-9a863426a/" target="_blank" rel="noreferrer" className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl text-zinc-600 hover:text-white hover:bg-blue-700 transition-all duration-300 transform hover:scale-110">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}