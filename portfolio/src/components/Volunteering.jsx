import React from 'react';
import { motion } from 'framer-motion';

export default function Volunteering() {
  const experiences = [
    // { src: "/volunteer/vol1.png", caption: "Hackathon — Winner" },
    { src: "/volunteer/gdg.jpg", caption: "Community Day" },
    { src: "/volunteer/synergia.jpg", caption: "Synergia Volunteer" },
    { src: "/volunteer/nitk.jpg", caption: "Postman Program At NITK" },
    { src: "/volunteer/internship.jpg", caption: "Internship Program" },
    //  { src: "/volunteer/bis.jpg", caption: "BIS Talk" },
    // { src: "/volunteer/images/vol7.png", caption: "Code Night" },
    { src: "/volunteer/incture.jpg", caption: "Incture Training" },
  ];

  // Animation for the main container to stagger children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Stagger animation of each child
      },
    },
  };

  // Animation for each card
  const cardVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="volunteering" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-extrabold text-white mb-4">
          Community & Volunteering
        </h2>
        <p className="text-lg text-center text-zinc-600 mb-12 max-w-2xl mx-auto">
          Beyond the code, I'm passionate about learning, sharing knowledge, and competing in hackathons.
        </p>
        
        <div className="relative">
          <motion.div 
            // The 'scrollbar-hide' class will now work after adding the CSS
            className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {experiences.map((item, index) => (
              <motion.div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex-shrink-0 w-80"
                variants={cardVariants}
              >
                {/* Image container */}
                <div className="w-full h-56 overflow-hidden">
                  <img 
                    src={item.src} 
                    alt={item.caption} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                </div>
                
                {/* Caption container */}
                <div className="p-5 bg-white">
                  <p className="text-center font-bold text-zinc-800 truncate">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}