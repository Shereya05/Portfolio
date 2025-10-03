import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8 relative">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl mb-6 hover:scale-105 transition-transform duration-300">
              <img
                src="/public/unnamed.png"
                alt="Shereya Baskaran"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Shereya Baskaran
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            AI & Data Science Enthusiast | Aspiring Software Developer
            <br />
            <span className="text-lg text-gray-500">
              Transforming data into insights and building technology for social good
            </span>
          </p>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com/Shereya05"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transform hover:scale-110 transition-all duration-300 shadow-lg"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/shereya-baskaran-67b379282/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transform hover:scale-110 transition-all duration-300 shadow-lg"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:shereyabaskaran138@gmail.com"
              className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transform hover:scale-110 transition-all duration-300 shadow-lg"
            >
              <Mail size={24} />
            </a>
          </div>

          <button
            onClick={handleScrollToAbout}
            className="animate-bounce p-2 text-purple-600 hover:text-purple-800 transition-colors duration-300"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;