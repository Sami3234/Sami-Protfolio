import { createElement, useState } from 'react'
import { FiArrowUpRight, FiCode, FiSmartphone, FiShoppingBag, FiChevronDown } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'
import { whatsapp } from '../data/contact'
import { projectById } from '../data/projects'

const services = [
  { title: 'Web development', Icon: FiCode, id: 22,
    text: 'I build responsive websites and MERN apps, from a public landing page to a dashboard your team can manage.' },
  { title: 'Mobile apps', Icon: FiSmartphone, id: 20,
    text: 'I build Flutter apps for Android and iOS, with account sign-in, API integration and data storage.' },
  { title: 'E-commerce', Icon: FiShoppingBag, id: 21,
    text: 'I build storefronts with product search, category filters, checkout and order management.' },
]

export default function Services({ onOpen }) {
  const [active, setActive] = useState(0)
  return <section className="wrap block chapter services" id="services">
    <div>
      <small>04 / Services</small>
      <h2>What I build<span>.</span></h2>
      <p>Tell me who your project is for and what they need to do. We can start with one feature.</p>
      <a className="pill" href="#contact">Hire me <FiArrowUpRight/></a>
    </div>
    <div>
      {services.map(({title, Icon, text, id}, i) => {
        const open = active === i
        const example = projectById.get(id)
        const message = 'Hi Sami, I would like to discuss a project with you (' + title + ').'
        return <article className="service" key={id}>
          <h3><button aria-expanded={open} aria-controls={'offer-' + id} onClick={() => setActive(open ? -1 : i)}>
            {createElement(Icon, { 'aria-hidden': true })}{title}<FiChevronDown aria-hidden="true"/>
          </button></h3>
          <div hidden={!open} id={'offer-' + id}>
            <p>{text}</p>
            <div className="service-actions">
              <button onClick={() => onOpen(example)} aria-haspopup="dialog">View {example.title} <FiArrowUpRight/></button>
              <a href={whatsapp + '?text=' + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp/> Discuss on WhatsApp
              </a>
            </div>
          </div>
        </article>
      })}
    </div>
  </section>
}
