import React from 'react';
import { motion } from 'framer-motion';
import { FaUniversity, FaSchool, FaGraduationCap } from 'react-icons/fa';

export default function Education() {
  const edu = [
    {
      icon: <FaUniversity />,
      title: "B.E. in Computer Science Engineering & Data Science",
      place: "Sahyadri College Of Engineering And Management",
      year: "2022 – 2026",
      details: " Current CGPA: 9.2/10", //Relevant coursework: Data Structures, Web Development, DBMS, Operating Systems.
    },
    {
      icon: <FaSchool />,
      title: "12th Grade (Senior Secondary)",
      place: "St Agnes PU College",
      year: "2020 – 2022",
      details: "Stream: Science (PCMB) with a final percentage of 91%.",
    },
    {
      icon: <FaGraduationCap />,
      title: "10th Grade (Secondary)",
      place: "Sri Ramakrishna High School",
      year: "2019 – 2020",
      details: "Completed with a final percentage of 94%.",
    },
  ];

  // A subtle animation variant for each timeline item
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <section id="education" className="py-24 ">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-bold text-white mb-4">
          My Academic Journey
        </h2>
        <p className="text-lg text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          My academic background and qualifications.
        </p>
        
        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto">
          {/* The vertical line running through the timeline */}
          <div className="absolute left-4 top-0 w-0.5 h-full bg-gray-700"></div>

          {/* Mapping over education data */}
          {edu.map((item, index) => (
            <motion.div
              key={index}
              className="relative pl-12 mb-12"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }} // Trigger animation when 50% of the item is visible
            >
              {/* The circular marker on the timeline */}
              <div className="absolute left-0 top-1 w-8 h-8 bg-gray-800 rounded-full border-4 border-amber-400 flex items-center justify-center">
                <span className="text-amber-400">{item.icon}</span>
              </div>
              
              {/* Timeline content */}
              <p className="text-sm font-semibold text-amber-400 mb-1">{item.year}</p>
              <h3 className="font-bold text-xl text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 font-medium mb-3">{item.place}</p>
              <p className="text-gray-400 leading-relaxed">{item.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}