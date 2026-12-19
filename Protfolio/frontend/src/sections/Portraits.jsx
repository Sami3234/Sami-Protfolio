import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiMapPin, FiDownload, FiPlay, FiPause } from 'react-icons/fi'

const clamp = n => Math.min(1, Math.max(0, n))

function Role() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    function update() {
      clearInterval(timer)
      if (!motion.matches && !paused && !document.hidden) {
        timer = setInterval(() => setIndex(i => (i + 1) % 3), 3200)
      } else if (motion.matches) setIndex(0)
    }
    update()
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [paused])
  return <small className="roles">
    <span key={index}>{['MERN Stack Developer', 'Flutter Expert', 'Team4Stack Founder'][index]}</span>
    <button aria-label={paused ? 'Resume rotating titles' : 'Pause rotating titles'} onClick={() => setPaused(!paused)}>
      {paused ? <FiPlay/> : <FiPause/>}
    </button>
  </small>
}

export default function Portraits() {
  const story = useRef(null)

  useEffect(() => {
    const el = story.current
    const home = el.querySelector('#home')
    const about = el.querySelector('#about')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = true

    function paint() {
      frame = 0
      if (motion.matches || !visible) return
      const top = about.getBoundingClientRect().top
      const h = home.offsetHeight
      // Follow the actual boundary between the two sections, even after a resize.
      const t = clamp(1 - top / h)
      const progress = t * t * (3 - 2 * t)
      el.style.setProperty('--leave', progress)
      el.style.setProperty('--arrive', clamp((progress - .16) / .68))
      el.style.setProperty('--exit', clamp(-top / h))
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(paint)
    }

    function follow(event) {
      if (!visible || motion.matches || event.pointerType !== 'mouse') return
      el.style.setProperty('--px', (event.clientX / innerWidth - .5) * 12 + 'px')
      el.style.setProperty('--py', (event.clientY / innerHeight - .5) * 8 + 'px')
    }

    const resize = new ResizeObserver(schedule)
    resize.observe(home)
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    }, { rootMargin: '150px' })
    view.observe(el)
    window.addEventListener('scroll', schedule, {passive:true})
    window.addEventListener('pointermove', follow)
    motion.addEventListener('change', schedule)
    paint()
    return () => {
      resize.disconnect()
      view.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('pointermove', follow)
      motion.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="portraits" ref={story}>
    <section id="home">
      <div className="backdrop" aria-hidden="true">
      <picture>
        <source media="(max-width:760px)" srcSet="./portraits/hero-small.webp"/>
        <img className="portrait opening" alt="" src="./portraits/hero.webp" fetchPriority="high"/>
      </picture>
      <div className="specks">{Array.from({length:18},(_,i)=>
        <i key={i} style={{left:(i*37%98)+'%',bottom:(i*13%82)+'%',animationDelay:-(i*.74)+'s'}}/>)}</div>
      </div>
      <div className="intro">
        <Role/>
        <h1>Sami Khan<span>.</span></h1>
        <p>I run Team4Stack and build web and mobile apps for businesses and students in Pakistan.</p>
        <div className="hero-links">
          <a className="pill" href="#projects">Selected work <FiArrowUpRight/></a>
          <a className="download" href="./Sami-Khan-CV.pdf" download>Download CV <FiDownload/></a>
        </div>
      </div>
      <div className="footnote">
        <a href="#about"><FiArrowDown/> Scroll to explore</a>
        <span><FiMapPin/> Vehari, Pakistan</span>
      </div>
    </section>
    <section id="about">
      <div className="backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width:760px)" srcSet="./portraits/about-small.webp"/>
          <img className="portrait smiling" alt="" src="./portraits/about.webp" decoding="async" loading="lazy" fetchPriority="low"/>
        </picture>
      </div>
      <div className="profile">
        <small>01 / About me</small>
        <h2>Behind the code<span>.</span></h2>
        <p>Since 2023, I’ve worked on 25+ projects, from restaurant menus to learning platforms. At Team4Stack, I help students build their own apps.</p>
        <p>I’m in my <strong>6th semester</strong> of Software Engineering at COMSATS University Islamabad, Vehari Campus.</p>
        <a className="text-link" href="#skills">Skills & education <FiArrowDown/></a>
      </div>
    </section>
  </div>
}
