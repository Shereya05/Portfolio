import React from 'react';
import { Brain, Code, Heart, Lightbulb } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI & Machine Learning",
      description: "Passionate about developing intelligent systems and exploring the frontiers of artificial intelligence"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Data Science",
      description: "Transforming raw data into meaningful insights through advanced analytics and visualization"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Technology for Good",
      description: "Committed to using technology to solve real-world problems and create positive social impact"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Continuous Learning",
      description: "Always eager to explore new technologies and expand knowledge in emerging fields"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Hello! I'm <span className="font-semibold text-purple-600">Shereya Baskaran</span>, 
              a passionate AI & Data Science enthusiast and aspiring software developer. I'm currently 
              pursuing my B.Tech in Artificial Intelligence & Data Science, where I've discovered my 
              love for transforming complex data into meaningful insights.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              My journey in technology is driven by a deep fascination with machine learning algorithms, 
              data analysis techniques, and the endless possibilities of artificial intelligence. I believe 
              in the power of technology to create positive change and solve real-world problems.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              When I'm not diving deep into datasets or coding new projects, I enjoy exploring emerging 
              technologies, contributing to open-source projects, and sharing knowledge with fellow 
              developers. I'm always excited to take on new challenges and build impactful solutions.
            </p>
          </div>

          <div className="grid gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 group"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg text-purple-600 group-hover:scale-110 transition-transform duration-300">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;