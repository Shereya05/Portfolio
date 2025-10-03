import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Deepfake Detection",
      description: "Advanced AI system that detects deepfake media using computer vision techniques and deep learning models. Implements state-of-the-art algorithms for identifying manipulated videos and images.",
      technologies: ["Python", "TensorFlow", "Computer Vision", "Deep Learning"],
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "#",
      demo: "#",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "User Behavioral Analysis using ML",
      description: "Comprehensive machine learning project that clusters users and predicts behavioral patterns using Random Forest algorithms. Provides actionable insights for business decision-making.",
      technologies: ["Python", "Scikit-learn", "Random Forest", "Data Analytics"],
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "#",
      demo: "#",
      color: "from-blue-500 to-teal-500"
    },
    {
      title: "RAG Chatbot",
      description: "Intelligent Retrieval-Augmented Generation chatbot that combines information retrieval with natural language generation to provide accurate, context-aware responses.",
      technologies: ["Python", "NLP", "RAG", "LangChain"],
      image: "https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "#",
      demo: "#",
      color: "from-green-500 to-blue-500"
    },
    {
      title: "Hostel Maintenance Tracker",
      description: "Full-stack web application featuring separate dashboards for students and administrators. Streamlines complaint management and maintenance tracking in hostel facilities.",
      technologies: ["React", "Node.js", "MongoDB", "Full-Stack"],
      image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "#",
      demo: "#",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Village Complaint Tracker",
      description: "Mobile application designed to address village-level issues by connecting ward members, councilors, and chairmen. Facilitates efficient governance and community problem-solving.",
      technologies: ["React Native", "Firebase", "Mobile Dev", "Government Tech"],
      image: "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "#",
      demo: "#",
      color: "from-teal-500 to-purple-500"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover my portfolio of innovative projects spanning AI, machine learning, and full-stack development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-purple-200 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300`}></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      className="p-3 bg-white/90 rounded-full text-gray-800 hover:bg-white transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.demo}
                      className="p-3 bg-white/90 rounded-full text-gray-800 hover:bg-white transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;