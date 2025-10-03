import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: 'Python', level: 50, color: 'from-blue-500 to-blue-600' },
    { name: 'Java', level: 75, color: 'from-orange-500 to-orange-600' },
    { name: 'SQL', level: 80, color: 'from-green-500 to-green-600' },
    { name: 'Machine Learning', level: 85, color: 'from-purple-500 to-purple-600' },
    { name: 'AI', level: 80, color: 'from-pink-500 to-pink-600' },
    { name: 'Data Analysis', level: 90, color: 'from-teal-500 to-teal-600' },
  ];

  const softSkills = [
    { name: 'Problem Solving', level: 95 },
    { name: 'Teamwork', level: 88 },
    { name: 'Communication', level: 85 },
    { name: 'Adaptability', level: 92 },
  ];

  const SkillBar = ({ skill, isAnimated = false }: { skill: any; isAnimated?: boolean }) => (
    <div className="mb-6 group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-700 font-medium">{skill.name}</span>
        <span className="text-gray-500 text-sm">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${skill.color || 'from-purple-500 to-pink-500'} transition-all duration-1000 ease-out ${
            isAnimated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A comprehensive overview of my technical abilities and soft skills that drive innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mr-3"></span>
              Technical Skills
            </h3>
            <div className="space-y-4">
              {technicalSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} isAnimated={true} />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="w-3 h-3 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full mr-3"></span>
              Soft Skills
            </h3>
            <div className="space-y-4">
              {softSkills.map((skill, index) => (
                <SkillBar 
                  key={index} 
                  skill={{...skill, color: 'from-teal-500 to-blue-500'}} 
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {['AI/ML', 'Data Science', 'Web Dev', 'Problem Solving'].map((badge, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
            >
              <div className="text-2xl mb-2 group-hover:animate-bounce">
                {index === 0 && '🤖'}
                {index === 1 && '📊'}
                {index === 2 && '💻'}
                {index === 3 && '🧩'}
              </div>
              <p className="font-semibold text-gray-700 group-hover:text-purple-600 transition-colors">
                {badge}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;