import { useState } from 'react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend')

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend Development',
      icon: '🎨',
      color: 'from-pink-500 to-rose-500',
      skills: [
        { name: 'React.js', level: 90, icon: '⚛️' },
        { name: 'Next.js', level: 85, icon: '▲' },
        { name: 'JavaScript', level: 95, icon: '🟨' },
        { name: 'TypeScript', level: 80, icon: '🔷' },
        { name: 'Tailwind CSS', level: 90, icon: '🎨' },
        { name: 'Bootstrap', level: 85, icon: '🎯' },
        { name: 'HTML5 & CSS3', level: 95, icon: '🌐' },
        { name: 'Redux', level: 80, icon: '🔄' }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Development',
      icon: '⚙️',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Node.js', level: 90, icon: '🟢' },
        { name: 'Express.js', level: 85, icon: '🚀' },
        { name: 'Python Flask', level: 75, icon: '🐍' },
        { name: 'REST APIs', level: 90, icon: '🔌' },
        { name: 'JWT Authentication', level: 85, icon: '🔐' },
        { name: 'MERN Stack', level: 90, icon: '📚' },
        { name: 'API Development', level: 85, icon: '🛠️' },
        { name: 'Java', level: 70, icon: '☕' }
      ]
    },
    {
      id: 'database',
      name: 'Database & Tools',
      icon: '🗄️',
      color: 'from-purple-500 to-indigo-500',
      skills: [
        { name: 'MongoDB', level: 85, icon: '🍃' },
        { name: 'MySQL', level: 80, icon: '🐬' },
        { name: 'Firebase', level: 75, icon: '🔥' },
        { name: 'Git/GitHub', level: 90, icon: '📝' },
        { name: 'Postman', level: 85, icon: '📮' },
        { name: 'Docker', level: 70, icon: '🐳' },
        { name: 'AWS', level: 65, icon: '☁️' },
        { name: 'Data Processing', level: 80, icon: '📊' },
        { name: 'MS Office', level: 100, icon: '📄' }
      ]
    }
  ]

  const otherSkills = [
    { name: 'Responsive Design', icon: '📱' },
    { name: 'UI/UX Design', icon: '🎨' },
    { name: 'Agile/Scrum', icon: '🏃' },
    { name: 'Testing', icon: '🧪' },
    { name: 'Performance Optimization', icon: '⚡' },
    { name: 'SEO', icon: '🔍' },
    { name: 'Cross-browser Compatibility', icon: '🌐' },
    { name: 'Mobile Development', icon: '📲' },
    { name: 'API Integration', icon: '🔗' },
    { name: 'Database Design', icon: '🗃️' },
    { name: 'Server Management', icon: '🖥️' },
    { name: 'Cloud Deployment', icon: '☁️' },
    { name: 'Authentication', icon: '🔑' },
    { name: 'Authorization', icon: '🛡️' },
    { name: 'Data Processing', icon: '📈' },
    { name: 'Automation', icon: '🤖' }
  ]

  const achievements = [
    {
      title: 'MERN Stack Development Course',
      issuer: 'We Connect Software House, Vehari',
      year: '2025',
      description: 'Comprehensive course covering React, Node.js, Express, MongoDB, and modern web development practices',
      icon: '🎓',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Computer Fundamentals Course',
      issuer: 'Vocational Training Institute, Vehari',
      year: '2023',
      description: 'Computer basics and programming fundamentals course',
      icon: '💻',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Bachelor of Software Engineering',
      issuer: 'COMSATS University Islamabad, Vehari Campus',
      year: '2024 - Present',
      description: 'Currently pursuing BSSE degree, 3rd semester (Fall 2024)',
      icon: '🎓',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Intermediate in Computer Science',
      issuer: 'Leads College, Vehari',
      year: '2021 - 2022',
      description: 'Completed with distinction in computer science and programming fundamentals',
      icon: '📚',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  const currentCategory = skillCategories.find(cat => cat.id === activeCategory)

  return (
    <section id="skills" className="section-padding bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-200 dark:bg-primary-800 rounded-full mix-blend-multiply filter blur-xl animate-float opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary-200 dark:bg-secondary-800 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000 opacity-20"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-5xl md:text-6xl font-bold font-display mb-6">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I've developed expertise in various technologies and frameworks through hands-on projects and continuous learning.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 scroll-reveal">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-2xl`
                  : 'glass-card text-gray-700 dark:text-gray-300 hover:shadow-lg'
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">{category.icon}</span>
                {category.name}
              </span>
              {activeCategory === category.id && (
                <div className="absolute -inset-1 bg-gradient-to-r from-white/20 to-transparent rounded-2xl"></div>
              )}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 scroll-reveal">
          {currentCategory?.skills.map((skill, index) => (
            <div 
              key={index} 
              className="skill-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-bold text-gray-900 dark:text-white text-lg">{skill.name}</span>
                </div>
                <span className="text-sm font-bold gradient-text">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 bg-gradient-to-r ${currentCategory.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Skills */}
        <div className="mb-20 scroll-reveal">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text-secondary">Other Skills & Technologies</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {otherSkills.map((skill, index) => (
              <div
                key={index}
                className="glass-card p-4 text-center hover:scale-105 transition-all duration-300 group cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="scroll-reveal">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text-accent">Achievements & Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((cert, index) => (
              <div 
                key={index} 
                className="glass-card p-8 hover:scale-105 transition-all duration-500 group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${cert.gradient} flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:gradient-text transition-all duration-300">
                      {cert.title}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm mb-1">
                      {cert.issuer}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                      {cert.year}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
