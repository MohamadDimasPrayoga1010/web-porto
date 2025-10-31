import { Briefcase, Calendar } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const ExperienceCard = ({ experience, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const renderDescription = () => {
    if (Array.isArray(experience.description)) {
      return (
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          {experience.description.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      );
    } else {
      return (
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          {experience.description}
        </p>
      );
    }
  };

  return (
    <div
      className={`group bg-white dark:bg-gray-800 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-l-4 border-blue-600 dark:border-blue-400 ${
        isVisible ? 'animate-slideUp' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {experience.position}
          </h3>
          <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mb-2">
            <Briefcase className="w-5 h-5 mr-2" />
            {experience.company}
          </div>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-400 mt-2 md:mt-0">
          <Calendar className="w-5 h-5 mr-2" />
          {experience.period}
        </div>
      </div>

      {/* Render description */}
      {renderDescription()}

      <div className="flex flex-wrap gap-2">
        {experience.skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExperienceCard;
