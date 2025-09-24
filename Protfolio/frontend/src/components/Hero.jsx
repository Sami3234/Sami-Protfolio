import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const texts = ['MERN Stack Developer', 'Java Developer', 'Python Developer', 'Full Stack Developer']

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false)
      setTimeout(() => {
        setCurrentText((prev) => (prev + 1) % texts.length)
        setIsTyping(true)
      }, 500)
    }, 3000)

    return () => clearInterval(interval)
  }, [texts.length])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 animate-gradient"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-300 dark:bg-primary-600 rounded-full mix-blend-multiply filter blur-xl animate-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-secondary-300 dark:bg-secondary-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000 opacity-60"></div>
        <div className="absolute -bottom-8 left-40 w-96 h-96 bg-accent-300 dark:bg-accent-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-4000 opacity-60"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-1000 opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-3000 opacity-50"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary-400 dark:bg-primary-500 rounded-full animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Greeting */}
          <p className="text-xl text-primary-600 dark:text-primary-400 font-medium mb-6 animate-fade-in scroll-reveal">
            👋 Hi, I'm
          </p>

          {/* Name with Gradient Effect */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-display mb-8 animate-slide-up scroll-reveal">
            <span className="gradient-text animate-gradient">Sami Khan</span>
          </h1>

          {/* Typing Animation */}
          <div className="h-20 md:h-24 mb-10 flex items-center justify-center scroll-reveal">
            <span className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-700 dark:text-gray-300">
              I'm a{' '}
              <span className={`gradient-text-secondary font-bold ${
                isTyping ? 'typing-animation' : ''
              }`}>
                {texts[currentText]}
              </span>
            </span>
          </div>

          {/* Description */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay scroll-reveal">
            A passionate <span className="gradient-text font-semibold">MERN Stack</span>, <span className="gradient-text-secondary font-semibold">Java</span>, and <span className="gradient-text-accent font-semibold">Python Developer</span> from Pakistan 🇵🇰 who loves building 
            high-performance web apps, scalable systems, and automation tools.
          </p>

          {/* Tech Stack with Glassmorphism */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in-delay-2 scroll-reveal">
            {['React.js', 'Node.js', 'Java', 'Python', 'MongoDB', 'Express.js'].map((tech, index) => (
              <span 
                key={tech}
                className="glass-card px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:scale-105 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-delay-3 scroll-reveal">
            <button
              onClick={() => scrollToSection('#projects')}
              className="btn-primary text-lg px-10 py-4 text-lg font-semibold"
            >
              <span className="flex items-center gap-2">
                View My Work
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-glow text-lg px-10 py-4 text-lg font-semibold"
            >
              <span className="flex items-center gap-2">
                Get In Touch
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce scroll-reveal">
            <div className="glass-card p-3 rounded-full">
              <div className="w-6 h-10 border-2 border-primary-500 dark:border-primary-400 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-primary-500 dark:bg-primary-400 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
