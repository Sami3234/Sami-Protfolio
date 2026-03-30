import { useState } from 'react'
import { FaArrowUpRightFromSquare, FaClock, FaFolderOpen, FaGithub } from 'react-icons/fa6'

const projectImages = {
  mernCourse:
    'https://images.unsplash.com/photo-1763568258498-768e67bf818e?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=70&w=1600',
  restaurant:
    'https://images.unsplash.com/photo-1747445666172-7f47b2776ae6?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=70&w=1600',
  ecommerce:
    'https://images.unsplash.com/photo-1746014600582-71c45cbe8299?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=70&w=1600',
  todo:
    '/images/todo-app-card.svg',
  calculator:
    '/images/calculator-app-card.svg',
  guessing:
    '/images/guessing-game-card.svg',
  findify:
    '/images/findify-game-card.svg',
  puzzle:
    'https://images.unsplash.com/photo-1764587492786-29c6e92d405d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=70&w=1600',
  javaGuessing:
    '/images/java-console-guess-card.svg',
  snake:
    '/images/snake-game-card.svg',
  drum:
    '/images/drum-kit-card.svg',
  dice:
    '/images/dicee-game-card.svg',
  cryptopilot:
    '/images/crypto-dashboard-card.svg',
  quiz:
    '/images/quiz-app-card.svg',
  rescue:
    '/images/rescue-system-card.svg',
  team4stack: '/images/T4S.jpg',
}

const ProjectCard = ({ project, index }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div
      className={`surface-card reveal-in overflow-hidden border-white/55 bg-white/58 shadow-[0_20px_50px_rgba(18,32,44,0.12)] backdrop-blur-2xl ${
        project.featured ? 'border-primary-200 shadow-xl dark:border-primary-800/40' : ''
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="flex h-full flex-col">
        <div className="relative h-56 overflow-hidden sm:h-60">
          {!imageLoaded && !imageFailed && <div className="project-skeleton" />}
          {!imageFailed ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
              className={`h-full w-full object-cover transition duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageFailed(true)
                setImageLoaded(true)
              }}
            />
          ) : (
            <div className="flex h-full w-full items-end bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.28),transparent_42%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.2),transparent_38%),linear-gradient(160deg,rgba(15,23,42,0.9),rgba(15,118,110,0.78))] p-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur">
                Preview image loading soon
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] dark:border-white/10 dark:bg-white/5">
              <FaClock className="text-secondary-500" />
              {project.status}
            </div>
            <h3 className="mt-4 text-xl font-bold">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-live flex-1"
              >
                <FaArrowUpRightFromSquare />
                Live demo
              </a>
            ) : (
              <span className="button-live flex-1 cursor-default opacity-70">
                <FaClock />
                Live demo soon
              </span>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-code flex-1"
            >
              <FaGithub />
              GitHub source
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Complete MERN Stack Course and Projects',
      description:
        'A broad learning repository covering React, Node.js, Express, MongoDB, and project-based practice from frontend to backend.',
      image: projectImages.mernCourse,
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3', 'JavaScript'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Course, portfolio, and full-stack practice',
      featured: true,
    },
    {
      id: 2,
      title: 'Spice Garden Restaurant Website',
      description:
        'A restaurant website with a visual menu layout, strong branding, and responsive frontend structure.',
      image: projectImages.restaurant,
      category: 'frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Bootstrap'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Restaurant branding and menu experience',
      featured: true,
    },
    {
      id: 3,
      title: 'DarazStore E-Commerce',
      description:
        'An e-commerce inspired project with product listing, cart flow, and user-focused shopping interface.',
      image: projectImages.ecommerce,
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Payment Integration'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Storefront, cart flow, and business UI',
      featured: true,
    },
    {
      id: 4,
      title: 'Todo Application',
      description:
        'A task manager with CRUD operations, local storage, and a cleaner productivity-focused layout.',
      image: projectImages.todo,
      category: 'frontend',
      technologies: ['React', 'JavaScript', 'CSS3', 'LocalStorage', 'CRUD Operations'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Task flow and personal productivity',
      featured: false,
    },
    {
      id: 5,
      title: 'Calculator App',
      description:
        'A calculator interface focused on accurate logic, clear buttons, and simple interaction.',
      image: projectImages.guessing,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation', 'Math Operations'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Utility app with clean button layout',
      featured: false,
    },
    {
      id: 6,
      title: 'Dicee Game',
      description:
        'A lightweight game using random number generation and interactive visual feedback.',
      image: projectImages.dice,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'DOM Manipulation', 'Random Generation'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Browser interaction and game feedback',
      featured: false,
    },
    {
      id: 7,
      title: 'Guessing Game',
      description:
        'A number guessing game with simple logic, hints, and score-based interaction.',
      image: projectImages.calculator,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Logic', 'User Input'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Gameplay and scoring concept',
      featured: false,
    },
    {
      id: 8,
      title: 'Findify Game',
      description:
        'A word finding game with timed interaction and browser-based gameplay logic.',
      image: projectImages.findify,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Game Development', 'Timer Logic'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Word game and timer logic',
      featured: false,
    },
    {
      id: 9,
      title: 'Puzzle Game',
      description:
        'A puzzle experience exploring browser interaction, game logic, and user focus.',
      image: projectImages.puzzle,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Drag and Drop', 'Game Logic'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Puzzle interaction and visual logic',
      featured: false,
    },
    {
      id: 10,
      title: 'Java Number Guessing Game',
      description:
        'A console-based Java game focused on flow control, validation, and core programming logic.',
      image: projectImages.javaGuessing,
      category: 'backend',
      technologies: ['Java', 'Console Application', 'User Input', 'Game Logic', 'OOP'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Console game and Java fundamentals',
      featured: false,
    },
    {
      id: 11,
      title: 'Drum Kit App',
      description:
        'A music interaction project using keyboard events, sound effects, and UI feedback.',
      image: projectImages.drum,
      category: 'frontend',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Audio API', 'Keyboard Events'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Keyboard, sound, and animation practice',
      featured: false,
    },
    {
      id: 12,
      title: 'Python Snake Game',
      description:
        'A classic Snake game built in Python to practice logic, movement, and game loops.',
      image: projectImages.snake,
      category: 'backend',
      technologies: ['Python', 'Pygame', 'Game Development', 'Object-Oriented Programming'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Python logic and gameplay loop',
      featured: false,
    },
    {
      id: 13,
      title: 'CryptoPilot',
      description:
        'A crypto-focused product concept for tracking market movement, portfolio insights, and a cleaner dashboard experience.',
      image: projectImages.cryptopilot,
      category: 'fullstack',
      technologies: ['React', 'API Integration', 'Dashboard UI', 'Charts', 'Responsive Design'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Finance dashboard and product thinking',
      featured: true,
    },
    {
      id: 14,
      title: 'Team4Stack LMS',
      description:
        'A learning management system concept for courses, student access, progress tracking, and training delivery through Team4Stack.',
      image: projectImages.team4stack,
      category: 'fullstack',
      technologies: ['MERN Stack', 'Authentication', 'Course Modules', 'Student Panels'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Team4Stack learning platform',
      featured: true,
    },
    {
      id: 15,
      title: 'Team4Stack Ads App',
      description:
        'An advertising-focused app concept for promotions, campaign management, and branded client visibility.',
      image: projectImages.team4stack,
      category: 'frontend',
      technologies: ['React', 'Landing Pages', 'Campaign UI', 'Responsive Design'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Team4Stack ads and promotion concept',
      featured: false,
    },
    {
      id: 16,
      title: 'Quiz App',
      description:
        'A quiz-based application for interactive learning, question flow, and quick score feedback.',
      image: projectImages.quiz,
      category: 'frontend',
      technologies: ['JavaScript', 'React', 'Quiz Logic', 'Interactive UI'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Interactive learning flow',
      featured: false,
    },
    {
      id: 17,
      title: 'Rescue Volunteer Management System',
      description:
        'A system concept for volunteer coordination, rescue records, and data organization across teams.',
      image: projectImages.rescue,
      category: 'fullstack',
      technologies: ['MERN Stack', 'Management System', 'Forms', 'Dashboard'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'Completed',
      badge: 'Management dashboard and team flow',
      featured: false,
    },
    {
      id: 18,
      title: 'Team4Stack Store',
      description:
        'A future e-commerce product under Team4Stack focused on product browsing, checkout flow, and business branding.',
      image: projectImages.team4stack,
      category: 'future',
      technologies: ['Future Project', 'Storefront', 'Payments', 'Brand UI'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'In planning',
      badge: 'Future Team4Stack commerce product',
      featured: false,
    },
    {
      id: 19,
      title: 'Team4Stack Team Option',
      description:
        'A future Team4Stack feature for team onboarding, collaboration access, and role-based working structure.',
      image: projectImages.team4stack,
      category: 'future',
      technologies: ['Future Project', 'Team Access', 'Roles', 'Collaboration'],
      liveUrl: null,
      githubUrl: 'https://github.com/Sami3234',
      status: 'In planning',
      badge: 'Future team onboarding concept',
      featured: false,
    },
  ]

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'future', name: 'Future' },
  ]

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="section-shell">
      <div className="container-custom">
        <div className="section-heading reveal-in">
          <span className="section-kicker">Projects</span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            25 plus projects completed with more Team4Stack builds in progress.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            This section now includes current work, Team4Stack products, and future
            ideas while keeping card space full, balanced, and cleaner on mobile.
          </p>
        </div>

        <div className="reveal-in mb-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white shadow-lg'
                  : 'border border-black/10 bg-white/70 text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="reveal-in mt-10">
          <div className="surface-card-strong p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">
                  Want a cleaner project section like this for your own site?
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                  I can help build responsive portfolio sections, landing pages,
                  business websites, and even online course related platforms
                  through Team4Stack.
                </p>
              </div>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="button-primary"
              >
                <FaFolderOpen />
                Start a conversation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
