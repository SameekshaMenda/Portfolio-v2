// src/components/Navbar.js
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { id: 1, name: 'Skills', href: '#skills' },
    { id: 2, name: 'Projects', href: '#projects' },
    { id: 3, name: 'Volunteering', href: '#volunteering' },
    { id: 4, name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/80 shadow-lg backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center h-20">
        <a href="#home" className="text-2xl font-bold text-amber-400">
          Sameeksha.dev
        </a>
        <nav className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a key={link.id} href={link.href} className="text-gray-300 hover:text-amber-400 transition-colors duration-300 font-medium">
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}