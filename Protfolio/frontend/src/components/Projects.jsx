import { useState } from 'react'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Complete MERN Stack Course & Projects',
      description: 'A comprehensive MERN Stack development repository containing complete course materials, practical projects, and hands-on exercises covering React, Node.js, Express, and MongoDB.',
      image: '/images/project-api.jpg',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3', 'JavaScript'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: true
    },
    {
      id: 2,
      title: 'Spice Garden Restaurant Website',
      description: 'A modern restaurant website with menu display, online ordering system, and responsive design for Spice Garden Restaurant.',
      image: '/images/spici_gurden.png',
      category: 'frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Bootstrap'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 3,
      title: 'DarazStore E-Commerce',
      description: 'An e-commerce platform inspired by Daraz with product listings, shopping cart, and user authentication features.',
      image: '/images/e-comerace.png',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Payment Integration'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: true
    },
    {
      id: 4,
      title: 'Todo Application',
      description: 'A task management application with CRUD operations, local storage, and modern UI design for personal productivity.',
      image: '/images/project-management.jpg',
      category: 'frontend',
      technologies: ['React', 'JavaScript', 'CSS3', 'LocalStorage', 'CRUD Operations'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 5,
      title: 'Calculator App',
      description: 'A fully functional calculator application with advanced mathematical operations and modern UI design.',
      image: '/images/Calculator.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation', 'Math Operations'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 6,
      title: 'Dicee Game',
      description: 'An interactive dice rolling game with random number generation and animated dice displays.',
      image: '/images/Dice-game.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation', 'Random Generation'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 7,
      title: 'Guessing Game',
      description: 'A number guessing game with hints, score tracking, and interactive user interface.',
      image: '/images/guess number.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Logic', 'User Input'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 8,
      title: 'Findify Game',
      description: 'A word finding game with time-based challenges and interactive gameplay mechanics.',
      image: '/images/Findigy_game.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Development', 'Timer Logic'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 9,
      title: 'Puzzle Game',
      description: 'An interactive puzzle game with drag-and-drop functionality and multiple difficulty levels.',
      image: '/images/puzzle.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Drag & Drop', 'Game Logic'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 10,
      title: 'Java Number Guessing Game',
      description: 'A console-based number guessing game built with Java, featuring user input validation and score tracking.',
      image: '/images/Numer_gussing.png',
      category: 'backend',
      technologies: ['Java', 'Console Application', 'User Input', 'Game Logic', 'OOP'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 11,
      title: 'Java Bundle Projects',
      description: 'Collection of Java applications including management systems, utilities, and console-based applications.',
      image: '/images/project-api.jpg',
      category: 'backend',
      technologies: ['Java', 'Swing/AWT', 'JDBC', 'MySQL', 'OOP', 'Console Apps'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 12,
      title: 'Drum Kit App',
      description: 'An interactive drum kit application with keyboard controls, sound effects, and visual feedback for creating music.',
      image: '/images/drumkit.png',
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Audio API', 'Keyboard Events', 'DOM Manipulation'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    },
    {
      id: 13,
      title: 'Python Snake Game',
      description: 'A classic Snake game built with Python using Pygame, featuring score tracking and increasing difficulty.',
      image: '/images/snake-game.png',
      category: 'backend',
      technologies: ['Python', 'Pygame', 'Game Development', 'Object-Oriented Programming', 'Graphics'],
      liveUrl: '#',
      githubUrl: 'https://github.com/Sami3234',
      featured: false
    }
  ]

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'fullstack', name: 'Full Stack' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent-200 dark:bg-accent-800 rounded-full mix-blend-multiply filter blur-xl animate-float opacity-20"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary-200 dark:bg-primary-800 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000 opacity-20"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-5xl md:text-6xl font-bold font-display mb-6">
            <span className="gradient-text-secondary">My Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Here are some of the projects I've worked on. Each one represents a unique challenge and learning experience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 scroll-reveal">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-2xl'
                  : 'glass-card text-gray-700 dark:text-gray-300 hover:shadow-lg'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-reveal">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card group ${
                project.featured ? 'ring-2 ring-primary-500 shadow-2xl' : ''
              }`}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse-glow">
                    ⭐ Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
                  <div className="flex gap-3">
                    <a
                      href={project.liveUrl}
                      className="btn-primary px-6 py-2 text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="btn-glow px-6 py-2 text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="glass-card px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 hover:scale-105 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 btn-primary text-center py-3 px-4 text-sm font-semibold"
                  >
                    <span className="flex items-center justify-center gap-2">
                      View Live
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 btn-secondary text-center py-3 px-4 text-sm font-semibold"
                  >
                    <span className="flex items-center justify-center gap-2">
                      View Code
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20 scroll-reveal">
          <div className="glass-card p-12 rounded-3xl max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              <span className="gradient-text-accent">Ready to Work Together?</span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Interested in collaborating on your next project? Let's discuss how we can bring your ideas to life!
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="btn-glow text-lg px-10 py-4 font-semibold"
            >
              <span className="flex items-center gap-3">
                Get In Touch
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
