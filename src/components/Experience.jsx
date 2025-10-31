import React, { useEffect, useState } from 'react';
import ExperienceCard from './ExperienceCard';
import { portfolioData } from '../../public/data/portofolioData.js';

const Experience = () => {
  const { experiences } = portfolioData;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('pengalaman');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="pengalaman" className="min-h-screen py-20 px-6 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;