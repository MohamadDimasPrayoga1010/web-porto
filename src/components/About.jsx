import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../public/data/portofolioData.js';



const About = () => {
  const { profile } = portfolioData;
  const [isVisible, setIsVisible] = useState(false);

  const logos = [
  { src: "/logos/react.png", alt: "React" },
  { src: "/logos/javascript.png", alt: "JavaScript" },
  { src: "/logos/typescript.png", alt: "TypeScript" },
  { src: "/logos/tailwind.png", alt: "Tailwind CSS" },
];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`flex justify-center order-2 md:order-1 ${isVisible ? 'animate-slideLeft' : 'opacity-0'}`}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl transition-colors duration-500">
                <img
                  src={profile.image}
                  alt="Profile"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-2xl object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
          <div className={`space-y-6 order-1 md:order-2 ${isVisible ? 'animate-slideRight' : 'opacity-0'}`}>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {profile.name}
            </h3>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold">
              {profile.title}
            </p>
            <p className="text-gray-700 text-justify dark:text-gray-300 leading-relaxed text-lg">
              {profile.description}
            </p>
            <div className="flex space-x-4 pt-4">
              <a 
                href={profile.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:scale-110 text-gray-700 dark:text-gray-300"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href={profile.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:scale-110 text-gray-700 dark:text-gray-300"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href={`mailto:${profile.email}`}
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 hover:scale-110 text-gray-700 dark:text-gray-300"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default About;