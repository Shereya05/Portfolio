import React from 'react';
import { GraduationCap, Award, Star } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "V.S.B. Engineering College",
      duration: "2022 - 2026",
      status: "Currently Pursuing",
      description: "Comprehensive program covering machine learning, deep learning, data analytics, and AI applications"
    },
    {
      degree: "Higher Secondary (12th Grade)",
      institution: "SBM Jay Tech International School (CBSE)",
      duration: "2020 - 2022",
      status: "80%",
      description: "Completed higher secondary education with focus on Science stream"
    },
    {
      degree: "Secondary School (10th Grade)",
      institution: "SBM Jay Tech International School (CBSE)",
      duration: "2018 - 2020",
      status: "81%",
      description: "Completed secondary education with strong academic performance"
    }
  ];

  const certifications = [
    {
      title: "NPTEL Google Cloud Computing",
      provider: "NPTEL",
      level: "Elite",
      icon: <Award className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Fortinet Networking Certification",
      provider: "Fortinet",
      level: "Certified",
      icon: <Star className="w-6 h-6" />,
      color: "from-red-500 to-red-600"
    }
  ];

  const achievements = [
    "Elite certification in Google Cloud Computing",
    "Active participation in AI/ML workshops and seminars",
    "Contributing to open-source projects",
    "Continuous learning in emerging technologies"
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            My academic journey and professional certifications in technology and data science
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <GraduationCap className="w-8 h-8 text-purple-600 mr-3" />
                Education
              </h3>
              
              {education.map((edu, index) => (
                <div key={index} className="relative pl-8 pb-8">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-purple-600 rounded-full"></div>
                  <div className="absolute left-2 top-4 w-0.5 h-full bg-purple-200"></div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-xl font-semibold text-gray-800">
                        {edu.degree}
                      </h4>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {edu.status}
                      </span>
                    </div>
                    <p className="text-purple-600 font-medium mb-2">{edu.institution}</p>
                    <p className="text-gray-600 text-sm mb-3">{edu.duration}</p>
                    <p className="text-gray-700">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Award className="w-8 h-8 text-blue-600 mr-3" />
                Certifications
              </h3>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="group bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 hover:from-purple-50 hover:to-pink-50 transition-all duration-300 border border-gray-200 hover:border-purple-300"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 bg-gradient-to-r ${cert.color} text-white rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                        {cert.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 group-hover:text-purple-700 transition-colors duration-300">
                          {cert.title}
                        </h4>
                        <p className="text-gray-600 text-sm">{cert.provider}</p>
                        <span className="inline-block mt-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                          {cert.level}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Star className="w-8 h-8 text-yellow-500 mr-3" />
                Achievements
              </h3>
              
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gradient-to-r hover:from-yellow-50 hover:to-orange-50 transition-all duration-300 group"
                  >
                    <div className="w-2 h-2 bg-yellow-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                    <p className="text-gray-700 group-hover:text-gray-800">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;