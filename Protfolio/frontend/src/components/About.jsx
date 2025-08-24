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
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 animate-fade-in">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-delay">
            A passionate developer from Pakistan who loves creating amazing digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image and Personal Info */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative group">
              <div 
                className="w-80 h-80 mx-auto relative cursor-pointer transform transition-all duration-500 hover:scale-110"
                onClick={() => setShowProfileModal(true)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full transform rotate-6 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-full transform -rotate-6 animate-pulse animation-delay-1000"></div>
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                  <img 
                    src="/images/profille-sami.jpg" 
                    alt="Sami Khan" 
                    className="w-full h-full object-cover rounded-full transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500"></div>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-sm font-medium text-gray-700">Click to enlarge</span>
              </div>
            </div>

            {/* Personal Info */}
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sami Khan</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I'm a dedicated full-stack developer with expertise in MERN stack, Java, and Python. 
                I love building scalable web applications, automation tools, and high-performance systems. 
                My passion lies in creating efficient, user-friendly solutions that solve real-world problems.
              </p>
              
                             <div className="grid grid-cols-2 gap-4 text-sm">
                 <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                   <p className="font-semibold text-gray-900">Experience</p>
                   <p className="text-blue-600 font-bold">1.5 Years</p>
                 </div>
                 <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                   <p className="font-semibold text-gray-900">Education</p>
                   <p className="text-purple-600 font-bold">BSSE 3rd Semester</p>
                 </div>
                 <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                   <p className="font-semibold text-gray-900">Location</p>
                   <p className="text-pink-600 font-bold">Vehari, Pakistan 🇵🇰</p>
                 </div>
                 <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                   <p className="font-semibold text-gray-900">Availability</p>
                   <p className="text-green-600 font-bold">Open to Work</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column - Experience and Education */}
          <div className="space-y-8">
            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">Experience</h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-gradient-to-b from-blue-400 to-purple-400 hover:border-gradient-to-b hover:from-blue-500 hover:to-purple-500 transition-all duration-300 group">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-x-2 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{exp.title}</h4>
                        <span className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">{exp.year}</span>
                      </div>
                      <p className="text-blue-600 font-medium mb-2">{exp.company}</p>
                      <p className="text-gray-600">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-gradient-to-b from-purple-400 to-pink-400 hover:border-gradient-to-b hover:from-purple-500 hover:to-pink-500 transition-all duration-300 group">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform -translate-x-2 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/20">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">{edu.degree}</h4>
                        <span className="text-sm bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">{edu.year}</span>
                      </div>
                      <p className="text-purple-600 font-medium mb-2">{edu.institution}</p>
                      <p className="text-gray-600">{edu.description}</p>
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
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="/images/profille-sami.jpg" 
              alt="Sami Khan" 
              className="w-full h-full object-contain"
            />
            <button 
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors duration-200"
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
