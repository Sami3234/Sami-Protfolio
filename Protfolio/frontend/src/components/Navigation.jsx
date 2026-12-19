import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import Chat from './Chat'

const links = [
  ['Home','home'],['About','about'],['Work','projects'],['Skills','skills'],['Services','services'],['Contact','contact']
]

export default function Navigation(){
  const header = useRef(null)
  const [open,toggle] = useState(false)
  const [active,select] = useState('home')
  const [scrolled,setScrolled] = useState(false)
  useEffect(()=>{
    const sections = links.map(([,id]) => document.getElementById(id))
    let offsets, length
    const track = () => {
      const y = scrollY
      const index = offsets.findLastIndex(top => top < y + innerHeight * .42)
      setScrolled(y > 32)
      select(y >= length - 2 ? 'contact' : links[Math.max(0,index)][1])
      header.current.style.setProperty('--page', length > 0 ? y / length : 0)
    }
    const measure = () => {
      offsets = sections.map(section => section.getBoundingClientRect().top + scrollY)
      length = document.documentElement.scrollHeight - innerHeight
      track()
    }
    measure()
    window.addEventListener('scroll',track,{passive:true})
    window.addEventListener('resize',measure)
    const resize = new ResizeObserver(measure)
    sections.forEach(section => resize.observe(section))
    resize.observe(document.body)
    return ()=>{
      resize.disconnect()
      window.removeEventListener('resize',measure)
      window.removeEventListener('scroll',track)
    }
  },[])
  return <header ref={header} className={scrolled ? "scrolled" : ""} onKeyDown={e=>e.key==='Escape' && toggle(false)}>
    <div className="wrap bar" onClick={e=>e.target.closest('a') && toggle(false)}>
      <a className="logo" href="#home" aria-label="Sami Khan home"><img src="./favicon.svg" alt=""/></a>
      <nav className={open?'open':''}>{links.map(([name,id])=><a key={name} aria-current={id===active?'location':undefined} href={'#'+id}>{name}</a>)}</nav>
      <a className="talk" href="#contact">Hire me <FiArrowUpRight/></a>
      <Chat className="mobile-chat"/>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<FiX/>:<FiMenu/>}</button>
    </div>
  </header>
}
