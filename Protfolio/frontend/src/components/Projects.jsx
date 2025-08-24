import { useState } from 'react'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Complete MERN Stack Course & Projects',
      description: 'A comprehensive MERN Stack development repository containing complete course materials, practical projects, and hands-on exercises covering React, Node.js, Express, and MongoDB.',
      image: '/images/mern-stack-course.png',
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
      image: '/images/spice-garden-restaurant.png',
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
      image: '/images/ecommerce-project.png',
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
      image: '/images/todo-app.png',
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
      image: '/images/calculator-app.png',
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
      image: '/images/dice-game.png',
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
      image: '/images/guessing-game.png',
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
      image: '/images/findify-game.png',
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
      image: '/images/puzzle-game.png',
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
      image: '/images/number-guessing.png',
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
      image: '/images/api-project.png',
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
      image: '/images/drum-kit.png',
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
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here are some of the projects I've worked on. Each one represents a unique challenge and learning experience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                project.featured ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 hover:opacity-100 transition-opacity duration-300 flex gap-4">
                    <a
                      href={project.liveUrl}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-colors duration-200"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-colors duration-200"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                  >
                    View Live
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Interested in working together? Let's discuss your project!
          </p>
          <a
            href="#contact"
            className="btn-primary text-lg px-8 py-3"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
