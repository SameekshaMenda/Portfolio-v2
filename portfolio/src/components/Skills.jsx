// src/components/Skills.js
import React from 'react';
import { motion } from 'framer-motion';
import {
    FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaReact,
    FaBootstrap, FaPython, FaGit, FaJava, FaFigma,
} from "react-icons/fa";
import { SiCplusplus, SiTailwindcss } from "react-icons/si";

// Ensure the paths to your local icons are correct from the public folder
import CIcon from "/icons/c icon.png";
import postman from "/icons/postman.png";
import vscode from "/icons/vscode.png";
import mysql from "/icons/mysql.png";
import mongodb from "/icons/mongodb.png";

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
        { name: "Java", icon: <FaJava className="text-red-500" /> },
        { name: "Python", icon: <FaPython className="text-blue-400" /> },
        { name: "C", icon: <img src={CIcon} alt="C language icon" className="h-12 w-12 object-contain" /> },
        { name: "C++", icon: <SiCplusplus className="text-blue-600" /> },
      ],
    },
    {
      title: "Libraries & Frameworks",
      skills: [
        { name: "React", icon: <FaReact className="text-cyan-400" /> },
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> },
      ],
    },
    {
      title: "Databases & Tools",
      skills: [
        { name: "MySQL", icon: <img src={mysql} alt="MySQL icon" className="h-12 w-12 object-contain" /> },
        { name: "MongoDB", icon: <img src={mongodb} alt="MongoDB icon" className="h-12 w-12 object-contain" /> },
        { name: "Git", icon: <FaGit className="text-red-600" /> },
        { name: "VS Code", icon: <img src={vscode} alt="VS Code icon" className="h-12 w-12 object-contain" /> },
        { name: "Postman", icon: <img src={postman} alt="Postman icon" className="h-12 w-12 object-contain" /> },
        { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
      ],
    },
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const skillVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 ">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-center font-extrabold text-white mb-4">
          My Technical Toolbox
        </h2>
        <p className="text-lg text-center text-zinc-600 mb-12 max-w-2xl mx-auto">
          The languages, frameworks, and tools I use to bring ideas to life.
        </p>
        
        <div className="space-y-16">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-2xl font-bold text-grey-40 mb-8 text-center">
                {category.title}
              </h3>
              <motion.div 
                className="flex flex-wrap justify-center gap-6 md:gap-8"
                variants={gridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {category.skills.map((skill) => (
                  <motion.div 
                    key={skill.name}
                    className="flex flex-col items-center justify-center w-32 h-32 bg-white p-4 rounded-2xl shadow-lg border border-transparent transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-amber-300"
                    variants={skillVariants}
                    title={skill.name}
                  >
                    <div className="text-5xl mb-3 flex items-center justify-center h-14">
                      {skill.icon}
                    </div>
                    <span className="font-semibold text-gray-800 text-sm text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}