import React, { useEffect, useState } from 'react';
import { portfolioData } from '../../public/data/portofolioData.js';

const Hero = () => {
  const { profile } = portfolioData;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto text-center">
        <div className="animate-fadeIn">
          <div className="mb-8 inline-block animate-scaleIn">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <img
                src={profile.image}
                alt={profile.name}
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-2xl mx-auto"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-slideUp">
            Halo, I'am {profile.name}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-8 font-semibold animate-slideUp" style={{animationDelay: '0.2s'}}>
            {profile.title}
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 animate-slideUp" style={{animationDelay: '0.4s'}}>
            Building smart, seamless, and engaging digital solutions
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-slideUp" style={{animationDelay: '0.6s'}}>
            <button
              onClick={() => scrollToSection('project')}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
             View Projects
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="px-8 py-3 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-full font-semibold hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-all duration-300"
            >
              About Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;