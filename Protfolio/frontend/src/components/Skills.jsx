import { useState } from 'react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend')

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend Development',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'JavaScript', level: 95 },
        { name: 'TypeScript', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Redux', level: 80 }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 85 },
        { name: 'Python Flask', level: 75 },
        { name: 'REST APIs', level: 90 },
        { name: 'JWT Authentication', level: 85 },
        { name: 'MERN Stack', level: 90 },
        { name: 'API Development', level: 85 },
        { name: 'Java', level: 70 }
      ]
    },
    {
      id: 'database',
      name: 'Database & Tools',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'Firebase', level: 75 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'Postman', level: 85 },
        { name: 'Docker', level: 70 },
        { name: 'AWS', level: 65 },
        { name: 'Data Processing', level: 80 },
        { name: 'MS Office', level: 100 }
      ]
    }
  ]

  const otherSkills = [
    'Responsive Design', 'UI/UX Design', 'Agile/Scrum', 'Testing', 
    'Performance Optimization', 'SEO', 'Cross-browser Compatibility', 
    'Mobile Development', 'API Integration', 'Database Design', 
    'Server Management', 'Cloud Deployment', 'Authentication', 
    'Authorization', 'Data Processing', 'Automation', 'MS Office'
  ]

  const achievements = [
    {
      title: 'MERN Stack Development Course',
      issuer: 'We Connect Software House, Vehari',
      year: '2025',
      description: 'Comprehensive course covering React, Node.js, Express, MongoDB, and modern web development practices'
    },
    {
      title: 'Computer Fundamentals Course',
      issuer: 'Vocational Training Institute, Vehari',
      year: '2023',
      description: 'Computer basics and programming fundamentals course'
    },
    {
      title: 'Bachelor of Software Engineering',
      issuer: 'COMSATS University Islamabad, Vehari Campus',
      year: '2024 - Present',
      description: 'Currently pursuing BSSE degree, 3rd semester (Fall 2024)'
    },
    {
      title: 'Intermediate in Computer Science',
      issuer: 'Leads College, Vehari',
      year: '2021 - 2022',
      description: 'Completed with distinction in computer science and programming fundamentals'
    }
  ]

  const currentCategory = skillCategories.find(cat => cat.id === activeCategory)

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I've developed expertise in various technologies and frameworks through hands-on projects and continuous learning.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {currentCategory?.skills.map((skill, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-900">{skill.name}</span>
                <span className="text-sm text-blue-600 font-semibold">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out ${
                    activeCategory === currentCategory?.id ? 'animate-progress' : ''
                  }`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Other Skills & Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {otherSkills.map((skill, index) => (
              <div
                key={index}
                className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center hover:bg-blue-100 transition-colors duration-200"
              >
                <span className="text-sm font-medium text-blue-700">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Achievements & Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((cert, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {cert.title}
                </h4>
                <p className="text-blue-600 text-sm mb-1">{cert.issuer}</p>
                <p className="text-gray-600 text-sm mb-3">{cert.year}</p>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: var(--progress-width); }
        }
        
        .animate-progress {
          animation: progress 1s ease-out;
        }
      `}</style>
    </section>
  )
}

export default Skills
