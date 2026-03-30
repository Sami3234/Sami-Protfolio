import { useEffect, useState } from 'react'

const Header = ({ isDarkMode, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="container-custom">
        <div
          className={`nav-surface transition duration-300 ${
            isScrolled || isMobileMenuOpen
              ? 'border-black/5 bg-white/90 shadow-xl dark:border-slate-700/60 dark:bg-slate-950/92'
              : 'border-white/60 bg-white/72 dark:border-slate-700/50 dark:bg-slate-900/80'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => scrollToSection('#home')}
              className="text-left leading-none"
              aria-label="Go to home section"
            >
              <h1 className="font-display text-base font-bold sm:text-2xl">Sami Khan</h1>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                Team4Stack
              </p>
            </button>

            <nav className="hidden items-center gap-5 md:flex lg:gap-6">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm font-semibold text-[var(--text-secondary)] transition hover:text-primary-700 dark:hover:text-cyan-300"
                >
                  {item.name}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/75 text-[var(--text-primary)] transition hover:-translate-y-0.5 dark:border-slate-700/60 dark:bg-slate-800/90"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v2.25M12 18.75V21M5.64 5.64l1.59 1.59M16.77 16.77l1.59 1.59M3 12h2.25M18.75 12H21M5.64 18.36l1.59-1.59M16.77 7.23l1.59-1.59M15.75 12A3.75 3.75 0 1112 8.25 3.75 3.75 0 0115.75 12z" />
                  </svg>
                )}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen((current) => !current)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/75 text-[var(--text-primary)] transition hover:-translate-y-0.5 md:hidden dark:border-slate-700/60 dark:bg-slate-800/90"
                aria-label="Toggle mobile menu"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="mt-4 rounded-[24px] border border-white/60 bg-white/88 p-3 shadow-lg md:hidden dark:border-slate-700/60 dark:bg-slate-950/94">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold text-[var(--text-primary)] transition hover:bg-primary-50 dark:hover:bg-slate-900/90"
                >
                  <span>{item.name}</span>
                  <span className="text-primary-600">/</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
