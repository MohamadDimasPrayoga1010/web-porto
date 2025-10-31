import React, { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import { portfolioData } from '/public/data/portofolioData';

const Projects = () => {
  const { projects } = portfolioData;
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

    const element = document.getElementById('project');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="project" className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
          My Project
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;