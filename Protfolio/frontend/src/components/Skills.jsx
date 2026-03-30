import { useState } from 'react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend')

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend',
      summary: 'Responsive interfaces, clean section flow, and polished mobile-first layouts.',
      color: 'from-primary-600 to-primary-400',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
        { name: 'HTML5 and CSS3', level: 95 },
        { name: 'Responsive Design', level: 92 },
        { name: 'UI structure and spacing', level: 88 },
      ],
    },
    {
      id: 'backend',
      name: 'Backend',
      summary: 'Server-side learning with APIs, routing, authentication, and logic.',
      color: 'from-secondary-600 to-secondary-400',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 84 },
        { name: 'REST APIs', level: 86 },
        { name: 'MongoDB', level: 82 },
        { name: 'JWT Authentication', level: 80 },
        { name: 'Java', level: 74 },
        { name: 'Python', level: 76 },
      ],
    },
    {
      id: 'tools',
      name: 'Tools',
      summary: 'Workflow tools, complete MS Office work, debugging, and delivery basics.',
      color: 'from-accent-800 to-accent-500',
      skills: [
        { name: 'Git and GitHub', level: 90 },
        { name: 'Postman', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'Firebase', level: 72 },
        { name: 'Debugging', level: 84 },
        { name: 'Microsoft Office', level: 100 },
        { name: 'Deployment basics', level: 70 },
      ],
    },
  ]

  const otherSkills = [
    'Responsive Design',
    'UI Planning',
    'Agile Workflow',
    'Testing Basics',
    'Performance Optimization',
    'SEO Basics',
    'Cross-browser Compatibility',
    'Mobile-first Layouts',
    'API Integration',
    'Database Design',
    'Authentication Flow',
    'Automation',
    'Online Course Support',
    'Microsoft Word, Excel, PowerPoint',
  ]

  const achievements = [
    {
      title: 'MERN Stack Development Course',
      issuer: 'We Connect Software House, Vehari',
      year: '2025',
      description: 'Practical work in React, Node.js, Express, MongoDB, and full project structure.',
      gradient: 'from-primary-600 to-primary-400',
    },
    {
      title: 'Computer Fundamentals Course',
      issuer: 'Vocational Training Institute, Vehari',
      year: '2023',
      description: 'Computer basics, operating systems, and programming foundations.',
      gradient: 'from-secondary-600 to-secondary-400',
    },
    {
      title: 'Bachelor of Software Engineering',
      issuer: 'COMSATS University Islamabad, Vehari Campus',
      year: '2024 - Present',
      description: 'Currently studying in 4th semester (Spring 2026).',
      gradient: 'from-accent-800 to-accent-500',
    },
    {
      title: 'Team4Stack Owner',
      issuer: 'Team4Stack',
      year: 'Current',
      description: 'Managing practical projects, student guidance, and online course support through Team4Stack.',
      gradient: 'from-primary-700 to-secondary-500',
    },
  ]

  const workflowPoints = [
    'Clean section spacing and mobile-friendly structure',
    'Fast updates for student, freelance, and business projects',
    'Complete Microsoft Office support for docs, sheets, and presentations',
    'Better readability, simpler UI flow, and practical delivery',
  ]

  const serviceAreas = [
    'Portfolio websites',
    'Landing pages',
    'Business websites',
    'Student projects',
  ]

  const currentCategory = skillCategories.find((category) => category.id === activeCategory)

  return (
    <section id="skills" className="section-shell">
      <div className="container-custom">
        <div className="section-heading reveal-in">
          <span className="section-kicker">Skills</span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Tools I use and the areas I am improving every semester.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            This section is balanced with more detail so the cards do not feel empty
            and the content stays easier to browse on smaller screens.
          </p>
        </div>

        <div className="reveal-in mb-8 flex flex-wrap gap-3">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'border border-black/10 bg-white/70 text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="surface-card-strong reveal-in p-6 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-black/5 pb-6 dark:border-white/10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold">{currentCategory?.name}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                {currentCategory?.summary}
              </p>
            </div>
            <span className="tag-chip">Updated for mobile readability</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {currentCategory?.skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="text-base font-bold sm:text-lg">{skill.name}</span>
                  <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-accent-100 dark:bg-accent-900/60">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${currentCategory.color}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:items-stretch lg:grid-cols-[1.05fr_0.95fr]">
          <div className="surface-card reveal-in flex h-full flex-col p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold">Other strengths</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
              Supporting skills that help me keep projects cleaner, more responsive,
              and easier to deliver for clients and students.
            </p>
            <div className="mt-5 flex flex-1 flex-wrap content-start gap-3">
              {otherSkills.map((skill) => (
                <span key={skill} className="tag-chip">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-base font-bold sm:text-lg">How I work</h4>
                  <div className="mt-3 space-y-3">
                    {workflowPoints.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-2.5 w-2.5 rounded-full bg-primary-500" />
                        <p className="text-sm leading-7 text-[var(--text-secondary)]">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold sm:text-lg">Project areas</h4>
                  <div className="mt-3 grid gap-3">
                    {serviceAreas.map((area) => (
                      <div
                        key={area}
                        className="rounded-[18px] border border-black/5 bg-white/80 px-4 py-3 text-sm font-semibold text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                      >
                        {area}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="surface-card reveal-in flex h-full flex-col p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold">Highlights</h3>
            <div className="mt-5 flex-1 space-y-4">
              {achievements.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-start gap-4">
                    <div className={`mt-1 h-11 w-11 flex-shrink-0 rounded-2xl bg-gradient-to-r ${cert.gradient}`} />
                    <div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="text-base font-bold sm:text-lg">{cert.title}</h4>
                        <span className="text-sm font-semibold text-[var(--text-secondary)]">
                          {cert.year}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-primary-700 dark:text-primary-300">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
