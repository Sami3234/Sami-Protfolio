const About = () => {
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Owner and Developer',
      company: 'Team4Stack and Freelance Projects',
      description:
        'Leading Team4Stack while building responsive interfaces, business websites, portfolios, and practical student projects.',
    },
    {
      year: '2025',
      title: 'MERN Stack Course',
      company: 'We Connect Software House, Vehari',
      description:
        'Completed hands-on training in React, Node.js, Express, MongoDB, APIs, and modern full-stack project structure.',
    },
    {
      year: '2023',
      title: 'Computer Course',
      company: 'Vocational Training Institute, Vehari',
      description:
        'Built strong basics in programming, operating systems, internet tools, and complete computer workflow.',
    },
  ]

  const education = [
    {
      year: '2024 - Present',
      degree: 'Bachelor of Software Engineering (BSSE)',
      institution: 'COMSATS University Islamabad, Vehari Campus',
      description:
        'Currently in 4th semester (Spring 2026), improving software engineering fundamentals, programming, algorithms, and project execution.',
    },
    {
      year: '2021 - 2022',
      degree: 'Intermediate in Computer Science',
      institution: 'Leads College, Vehari',
      description:
        'Completed intermediate studies with a computer science track and a strong base in mathematics and programming fundamentals.',
    },
  ]

  const strengths = [
    'Responsive design that stays clean on mobile screens',
    'Owner of Team4Stack with practical student and business projects',
    'Portfolio, landing page, and frontend development with React',
    'Online course support and guidance for learners',
    'Microsoft Office complete workflow including documents, sheets, and presentations',
    'Careful attention to spacing, readability, and section flow',
  ]

  const currentFocus = [
    {
      title: 'Current focus',
      text: 'Building cleaner mobile layouts, stronger React sections, and business-ready portfolio experiences.',
    },
    {
      title: 'Client work style',
      text: 'I prefer simple communication, practical delivery, and designs that stay readable on every screen size.',
    },
  ]

  const supportAreas = [
    'Portfolio websites and redesigns',
    'Landing pages for students and businesses',
    'React frontend sections with cleaner mobile flow',
    'Online course support and guidance through Team4Stack',
  ]

  return (
    <section id="about" className="section-shell">
      <div className="container-custom">
        <div className="section-heading reveal-in">
          <span className="section-kicker">About me</span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            A growing developer with practical work, business projects, and student support.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            I enjoy taking real ideas and turning them into clean, responsive, and
            useful experiences that also look better on mobile screens.
          </p>
        </div>

        <div className="grid gap-8 lg:items-stretch lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface-card-strong reveal-in flex h-full flex-col p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Working on strong fundamentals and practical results.
            </h3>
            <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
              My current work is centered around frontend quality, better visual
              hierarchy, practical MERN stack learning, and Team4Stack projects
              that serve both students and businesses.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="metric-card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Education
                </p>
                <p className="mt-2 text-xl font-bold">BSSE 4th semester</p>
              </div>
              <div className="metric-card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Location
                </p>
                <p className="mt-2 text-xl font-bold">Vehari, Punjab</p>
              </div>
              <div className="metric-card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Projects
                </p>
                <p className="mt-2 text-xl font-bold">25 plus completed</p>
              </div>
              <div className="metric-card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Team
                </p>
                <p className="mt-2 text-xl font-bold text-primary-700 dark:text-primary-300">
                  Owner of Team4Stack
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-[28px] border border-black/5 bg-white/65 p-5 dark:border-white/10 dark:bg-white/5">
              <h4 className="text-lg font-bold">What I bring</h4>
              <div className="mt-4 space-y-3">
                {strengths.map((strength) => (
                  <div key={strength} className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-primary-500" />
                    <p className="text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                      {strength}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {currentFocus.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[28px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-lg font-bold">Where I can help</h4>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                    Practical support for student work, client websites, and cleaner frontend delivery.
                  </p>
                </div>
                <span className="tag-chip">Fast updates</span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {supportAreas.map((area) => (
                  <div
                    key={area}
                    className="rounded-[20px] border border-black/5 bg-white/80 px-4 py-3 text-sm font-medium text-[var(--text-secondary)] dark:border-white/10 dark:bg-white/5"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:h-full lg:grid-rows-[1.15fr_0.85fr]">
            <div className="surface-card reveal-in flex h-full flex-col p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold">Experience</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
                  The work and learning path that shaped my current skill set.
                </p>
              </div>
              <div className="relative flex-1 space-y-6 pl-10">
                <div className="timeline-line" />
                {experiences.map((exp) => (
                  <div key={exp.title} className="relative">
                    <span className="absolute -left-10 top-2 h-8 w-8 rounded-full border border-primary-200 bg-primary-500/10" />
                    <span className="absolute -left-[31px] top-[13px] h-3 w-3 rounded-full bg-primary-500" />
                    <div className="rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="text-lg font-bold">{exp.title}</h4>
                        <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                          {exp.year}
                        </span>
                      </div>
                      <p className="mt-2 font-semibold text-secondary-700 dark:text-secondary-300">
                        {exp.company}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card reveal-in flex h-full flex-col p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold">Education</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
                  Academic progress with updated semester details.
                </p>
              </div>
              <div className="flex-1 space-y-5">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-[24px] border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <h4 className="text-lg font-bold">{edu.degree}</h4>
                      <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                        {edu.year}
                      </span>
                    </div>
                    <p className="mt-2 font-semibold text-secondary-700 dark:text-secondary-300">
                      {edu.institution}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
