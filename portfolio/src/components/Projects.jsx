import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "Netflix Clone",
      tags: ["React", "Vite", "Bootstrap"],
      img: "/projects/netflix.png",
      demo: "#", // Add your live demo link here
      code: "https://github.com/yourusername/netflix-clone", // Add your repo link here
      desc: "A feature-rich clone with movie rows, hover previews, search functionality, and a fully responsive UI."
    },
    {
      title: "CET Manager",
      tags: ["HTML", "Tailwind", "MySQL", "Node.js"],
      img: "/projects/kcet1.png",
      demo: "#",
      code: "https://github.com/SameekshaMenda/CETManager",
      desc: "A web-based management system for KCET (Karnataka Common Entrance Test) seat availability."
    },
    {
      title: "Smart City Hub",
      tags: ["HTML", "Tailwind", "MongoDB", "Node.js"],
      img: "/projects/smartcity.png",
      demo: "#",
      code: "https://github.com/SameekshaMenda/SmartCityHub",
      desc: "A centralized, web-based complaint management system designed for urban areas."
    },
    {
      title: "Zero Trust Secure Platform",
      tags: ["HTML", "Tailwind", "Flask", "2FA"],
      img: "/projects/scannerSC.png",
      demo: "#",
      code: "https://github.com/SameekshaMenda/Zero-Trust-Secure-Platform",
      desc: "Features role-based login, 2FA with Google Authenticator, and secure session management."
    },
    {
      title: "MedAnalyse",
      tags: ["React", "Flask","LangChain", "FAISS"],
      img: "/projects/med.png",
      demo: "#",
      code: "https://github.com/SameekshaMenda/MedAnalyze",
      desc: "An intelligent medical report analyzer allowing users to upload PDFs and ask health-specific questions."
    },
    {
      title: "Walmart Sales Analytics",
      tags: ["MySQL", "Python","Pandas", "Power BI"],
      img: "/projects/power.png",
      demo: "#",
      code: "https://github.com/SameekshaMenda/Walmart-Sales-Analytics",
      desc: "An in-depth analysis and forecasting of retail sales data using business intelligence tools."
    },
  ];

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  // Animation variants for each project card
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="py-24 ">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-extrabold text-white mb-4">
          My Projects
        </h2>
        <p className="text-lg text-center text-zinc-600 mb-12 max-w-2xl mx-auto">
          A selection of projects that showcase my passion for front-end development and problem-solving.
        </p>

        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 "
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((p) => (
            <motion.article 
              key={p.title} 
              className="group border-2 bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              variants={cardVariants}
            >
              <div className="relative w-full h-56 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-extrabold text-xl text-black mb-2">{p.title}</h3>
                <p className="text-zinc-600 text-sm mb-4 flex-grow">{p.desc}</p>
                
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <span key={t} className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-4">
                  {/* <a href={p.demo} target="_blank" rel="noreferrer"
                     className="flex-1 text-center px-4 py-2 rounded-lg bg-amber-500 text-black font-bold text-sm hover:bg-amber-600 transition-colors duration-300 flex items-center justify-center gap-2">
                     <FaExternalLinkAlt /> Live Demo
                  </a> */}
                  {/* <a href={p.code} target="_blank" rel="noreferrer"
                     className="flex-1 text-center px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 font-bold text-sm hover:bg-zinc-100 hover:text-black transition-colors duration-300 flex items-center justify-center gap-2">
                     <FaGithub /> Code
                  </a> */}
                  <a href={p.code} target="_blank" rel="noreferrer"
                     className="flex-1 text-center px-4 py-2 rounded-lg border border-zinc-300 bg-amber-500 text-black font-bold text-sm hover:bg-amber-600 hover:text-black transition-colors duration-300 flex items-center justify-center gap-2">
                     <FaGithub /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div >
      </div>
    </section>
  );
}