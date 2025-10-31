import React from 'react';
import { portfolioData } from '../../public/data/portofolioData';

const Footer = () => {
  const { profile } = portfolioData;

  return (
    <footer className="bg-white dark:bg-black py-8 px-6 border-t border-gray-200 dark:border-gray-700 transition-colors duration-500">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-600 dark:text-gray-400">
          © 2025 {profile.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;