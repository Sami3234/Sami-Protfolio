import { useState } from 'react'

const About = () => {
  const [showProfileModal, setShowProfileModal] = useState(false)
  
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Full Stack Developer',
      company: 'Freelance & Personal Projects',
      description: '1.5 years of experience building high-performance web applications using MERN stack, Java, and Python. Specializing in scalable systems, automation tools, and modern web technologies.'
    },
    {
      year: '2025',
      title: 'MERN Stack Course',
      company: 'We Connect Software House, Vehari',
      description: 'Completed comprehensive MERN Stack development course covering React, Node.js, Express, MongoDB, and modern web development practices.'
    },
    {
      year: '2023',
      title: 'Computer Course',
      company: 'Vocational Training Institute, Vehari',
      description: 'Completed computer fundamentals and programming basics course, building strong foundation in software development and computer science.'
    }
  ]

  const education = [
    {
      year: '2024 - Present',
      degree: 'Bachelor of Software Engineering (BSSE)',
      institution: 'COMSATS University Islamabad, Vehari Campus',
      description: 'Currently in 3rd semester (Fall 2024). Studying software engineering with focus on modern development practices, algorithms, and software architecture.'
    },
    {
      year: '2021 - 2022',
      degree: 'Intermediate in Computer Science',
      institution: 'Leads College, Vehari',
      description: 'Completed intermediate education with distinction in computer science, mathematics, and programming fundamentals. Built strong foundation for software development.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-300 dark:bg-primary-600 rounded-full mix-blend-multiply filter blur-xl animate-float opacity-30"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-secondary-300 dark:bg-secondary-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000 opacity-30"></div>
        <div className="absolute -bottom-8 left-40 w-96 h-96 bg-accent-300 dark:bg-accent-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-4000 opacity-30"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-5xl md:text-6xl font-bold font-display mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A passionate developer from Pakistan who loves creating amazing digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center scroll-reveal">
          {/* Left Column - Image and Personal Info */}
          <div className="space-y-10">
            {/* Profile Image */}
            <div className="relative group">
              <div 
                className="w-80 h-80 mx-auto relative cursor-pointer transform transition-all duration-500 hover:scale-110"
                onClick={() => setShowProfileModal(true)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 via-secondary-500 to-accent-500 rounded-full transform rotate-6 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-accent-600 rounded-full transform -rotate-6 animate-pulse animation-delay-1000"></div>
                <div className="absolute inset-2 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                  <img 
                    src="/images/profile-sami.jpg" 
                    alt="Sami Khan" 
                    className="w-full h-full object-cover rounded-full transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 via-secondary-500 to-accent-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500"></div>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 glass-card px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Click to enlarge</span>
              </div>
            </div>

            {/* Personal Info */}
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                <span className="gradient-text">Sami Khan</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                I'm a dedicated full-stack developer with expertise in MERN stack, Java, and Python. 
                I love building scalable web applications, automation tools, and high-performance systems. 
                My passion lies in creating efficient, user-friendly solutions that solve real-world problems.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-1">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Experience</p>
                  <p className="text-primary-600 dark:text-primary-400 font-bold text-lg">1.5 Years</p>
                </div>
                <div className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-1">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Education</p>
                  <p className="text-secondary-600 dark:text-secondary-400 font-bold text-lg">BSSE 3rd Semester</p>
                </div>
                <div className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-1">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Location</p>
                  <p className="text-accent-600 dark:text-accent-400 font-bold text-lg">Vehari, Pakistan 🇵🇰</p>
                </div>
                <div className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-1">
                  <p className="font-bold text-gray-900 dark:text-white mb-2">Availability</p>
                  <p className="text-green-600 dark:text-green-400 font-bold text-lg">Open to Work</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Experience and Education */}
          <div className="space-y-12">
            {/* Experience */}
            <div>
              <h3 className="text-3xl font-bold mb-8">
                <span className="gradient-text-secondary">Experience</span>
              </h3>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-8 group">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transform -translate-x-2 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:gradient-text transition-all duration-300">{exp.title}</h4>
                        <span className="text-sm gradient-text font-bold">{exp.year}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-400 font-semibold mb-3">{exp.company}</p>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-3xl font-bold mb-8">
                <span className="gradient-text-accent">Education</span>
              </h3>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-8 group">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full transform -translate-x-2 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:gradient-text-secondary transition-all duration-300">{edu.degree}</h4>
                        <span className="text-sm gradient-text-secondary font-bold">{edu.year}</span>
                      </div>
                      <p className="text-secondary-600 dark:text-secondary-400 font-semibold mb-3">{edu.institution}</p>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{edu.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Picture Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowProfileModal(false)}>
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl glass-card">
            <img 
              src="/images/profile-sami.jpg" 
              alt="Sami Khan" 
              className="w-full h-full object-contain"
            />
            <button 
              onClick={() => setShowProfileModal(false)}
              className="absolute top-6 right-6 glass-card text-white p-3 rounded-2xl hover:scale-110 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default About
