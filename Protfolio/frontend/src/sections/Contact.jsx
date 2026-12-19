import { lazy, Suspense } from 'react'
import { FiArrowUpRight, FiArrowUp } from 'react-icons/fi'
import { FaGithub, FaWhatsapp, FaTiktok } from 'react-icons/fa6'
import { email, phone, phoneUrl, whatsapp, github, tiktok } from '../data/contact'
import useNearby from '../hooks/useNearby'

// Keep contact links usable if an older tab requests a game chunk after a deploy.
const CursorSnake = lazy(() => import('../game/CursorSnake').catch(() => ({
  default: function GameUnavailable() {
    return <div><p>The game couldn't load.</p>
      <button className="talk" onClick={() => window.location.reload()}>Reload page</button>
    </div>
  },
})))

const socials = [
  ['GitHub', <FaGithub/>, github],
  ['WhatsApp', <FaWhatsapp/>, whatsapp],
  ['TikTok', <FaTiktok/>, tiktok],
]

export default function Contact() {
  const [contact, gameReady] = useNearby()
  return <section id="contact" ref={contact} className="wrap block">
    <div className="contact-row">
      <div className="contact-info">
        <small>05 / Contact</small><h2>Let’s talk<span>.</span></h2>
        <a href={'mailto:'+email}>{email} <FiArrowUpRight/></a>
        <a href={phoneUrl}>{phone}</a>
      </div>
      <div className="game-slot">
        {gameReady && <Suspense fallback={null}><CursorSnake/></Suspense>}
      </div>
    </div>
    <footer>{socials.map(([name,icon,url])=><a key={name} href={url} aria-label={name}>{icon}</a>)}<a href="#home">Back to top <FiArrowUp/></a></footer>
  </section>
}
