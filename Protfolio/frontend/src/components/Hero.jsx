import { useEffect, useState } from 'react'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const texts = [
    'MERN stack developer',
    'owner of Team4Stack',
    'online course support',
    'BSSE 4th semester student',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 2800)

    return () => clearInterval(interval)
  }, [texts.length])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[540px] bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.16),transparent_40%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.16),transparent_36%),radial-gradient(circle_at_center,rgba(100,116,139,0.14),transparent_45%)]" />
      <div className="absolute right-0 top-24 -z-10 h-52 w-52 rounded-full bg-secondary-300/25 blur-3xl" />
      <div className="absolute left-0 top-44 -z-10 h-52 w-52 rounded-full bg-primary-300/25 blur-3xl" />

      <div className="section-shell">
        <div className="container-custom">
          <div className="grid items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
            <div className="reveal-in">
              <span className="section-kicker">Software engineer in progress</span>
              <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
                Building clean websites that feel
                <span className="gradient-text"> modern on every screen.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                I am Sami Khan, a BSSE student from Vehari, Pakistan, currently in
                the 4th semester as of Spring 2026. I am the owner of Team4Stack,
                have worked on 25 plus projects so far, and also support students
                with online courses and practical learning.
              </p>

              <div className="mt-6 flex min-h-[32px] items-center">
                <span className="rounded-full bg-white/65 px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm dark:bg-white/10 dark:text-primary-300">
                  Current focus: {texts[currentText]}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollToSection('#projects')} className="button-primary">
                  View projects
                </button>
                <button onClick={() => scrollToSection('#contact')} className="button-secondary">
                  Contact me
                </button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="metric-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    Projects
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-primary-700 dark:text-primary-300">
                    25+
                  </p>
                </div>
                <div className="metric-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    Team
                  </p>
                  <p className="mt-2 text-2xl font-extrabold">Team4Stack</p>
                </div>
                <div className="metric-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    Semester
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-secondary-600 dark:text-secondary-300">
                    4th
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Microsoft Office'].map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="reveal-in">
              <div className="surface-card-strong relative overflow-hidden p-5 sm:p-7">
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-secondary-300/20 blur-3xl dark:bg-secondary-500/10" />
                <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-primary-300/20 blur-3xl dark:bg-primary-500/12" />

                <div className="relative rounded-[26px] bg-[linear-gradient(160deg,rgba(255,255,255,0.85),rgba(255,255,255,0.58))] p-4 dark:border dark:border-slate-700/50 dark:bg-[linear-gradient(160deg,rgba(10,18,30,0.98),rgba(15,23,42,0.92))]">
                  <div className="overflow-hidden rounded-[24px]">
                    <img
                      src="/images/profile-sami.jpg"
                      alt="Sami Khan portrait"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      className="h-[320px] w-full object-cover object-top sm:h-[420px]"
                    />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl border border-primary-100 bg-primary-50/90 p-4 dark:border-cyan-900/40 dark:bg-cyan-950/20">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                        Role
                      </p>
                      <p className="mt-2 text-lg font-bold">Owner of Team4Stack</p>
                    </div>
                    <div className="rounded-3xl border border-secondary-100 bg-secondary-50/90 p-4 dark:border-orange-900/40 dark:bg-orange-950/20">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-700 dark:text-secondary-300">
                        Services
                      </p>
                      <p className="mt-2 text-lg font-bold">Freelance and online courses</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
