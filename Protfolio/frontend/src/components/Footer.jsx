import { FaGithub, FaTiktok, FaWhatsapp } from 'react-icons/fa6'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Sami3234',
      icon: FaGithub,
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/923405499734',
      icon: FaWhatsapp,
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@m.sami_daha',
      icon: FaTiktok,
    },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative mt-8 overflow-hidden bg-[#08111a] text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="container-custom px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-primary-300">
              SAMI KHAN
            </p>
            <h3 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Building Team4Stack and student projects with a stronger mobile experience.
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              Owner of Team4Stack, working on 25 plus projects, business websites,
              portfolio design, online course related solutions, and practical support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-secondary border-white/10 bg-white/5 text-white hover:bg-white/10"
                >
                  <social.icon />
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-bold">Quick links</h4>
            <div className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="w-fit text-left text-sm font-semibold text-white/70 transition hover:text-white sm:text-base"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-bold">Contact</h4>
            <div className="mt-5 space-y-3 text-sm text-white/70 sm:text-base">
              <p>Vehari, Punjab, Pakistan</p>
              <a href="mailto:kk34samikhan@gmail.com" className="block transition hover:text-white">
                kk34samikhan@gmail.com
              </a>
              <a href="tel:+923405499734" className="block transition hover:text-white">
                +92 340 5499734
              </a>
              <p>Owner of Team4Stack</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">
          <p>{currentYear} Sami Khan. Portfolio refreshed for better mobile responsiveness.</p>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('#home')}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-xl transition hover:-translate-y-1 hover:bg-primary-500 sm:bottom-6 sm:right-6"
        aria-label="Back to top"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 19V5m0 0l-6 6m6-6l6 6" />
        </svg>
      </button>
    </footer>
  )
}

export default Footer
