import { useLayoutEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiMinus, FiPlus, FiX, FiGithub, FiChevronDown } from 'react-icons/fi'
import { archive, categories, featured, highlights } from '../data/projects'
import { github } from '../data/contact'
import useNearby from '../hooks/useNearby'
import '../styles/projects.css'

// Artwork positions stay fixed when the carousel is reordered.
const covers = [14, 13, 12]
// Tile order in the 4 x 4 cover sheet is independent of the archive sort order.
const tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 16, 17, 18, 19]

function Artwork({ project, ready = true, thumbnail = false }) {
  if (!ready) return <span aria-hidden="true" className="art-window"/>
  if (project.cover) {
    const name = project.cover + (thumbnail ? '-thumb' : '')
    return <span aria-hidden="true" className="art-window">
      <span className="art-tile custom-art" style={{ backgroundImage: 'url(./projects/' + name + '.webp)' }}/>
    </span>
  }
  const cover = covers.indexOf(project.id)
  const tile = tiles.indexOf(project.id)
  const position = cover >= 0
    ? cover * 50 + '% center'
    : (tile % 4) * 100 / 3 + '% ' + Math.floor(tile / 4) * 100 / 3 + '%'

  return <span aria-hidden="true" className="art-window">
    <span className={cover >= 0 ? 'art-tile feature-art' : 'art-tile collection-art'}
      style={{ backgroundPosition: position }}/>
  </span>
}

function Repository({ path, children, className }) {
  return <a className={className} href={github + '/' + path}
    target="_blank" rel="noopener noreferrer">
    <FiGithub aria-hidden="true"/>{children}<FiArrowUpRight aria-hidden="true"/>
  </a>
}

function LiveLink({ project, className }) {
  const label = project.liveLabel || 'Visit website'
  return <a href={project.liveUrl} className={className} target="_blank" rel="noopener noreferrer"
    aria-label={label + ' — ' + project.title}>
    {label} <FiArrowUpRight aria-hidden="true"/>
  </a>
}

function Highlights({ onOpen }) {
  const [panel, ready] = useNearby()
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const project = featured[index]
  const { type, accent, glow, intro } = highlights[index]
  const step = delta => setIndex(i => (i + delta + featured.length) % featured.length)

  function endSwipe(event) {
    if (!start.current) return
    const dx = event.clientX - start.current.x
    const dy = event.clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1)
  }

  return <div ref={panel} className="showcase" aria-label="Featured projects" role="region"
    aria-roledescription="carousel" style={{ '--accent': accent, '--glow': glow }}
    onKeyDown={event => {
      if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const strip = event.target.closest('.filmstrip')
      if (strip) strip.children[(index + delta + featured.length) % featured.length].focus()
      step(delta)
    }}>
    <div className="work-heading">
      <div><small>02 / Portfolio</small><h2>Selected work<span>.</span></h2></div>
      <div className="work-controls">
        <span className="counter">0{index + 1} <span>/ 0{featured.length}</span></span>
        <button className="round" aria-label="Previous featured project" onClick={() => step(-1)}><FiArrowLeft/></button>
        <button className="round" aria-label="Next featured project" onClick={() => step(1)}><FiArrowRight/></button>
      </div>
    </div>
    <div className="spotlight">
      <div className="spotlight-image" key={project.id}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId)
          start.current = { x: event.clientX, y: event.clientY }
        }}
        onPointerUp={endSwipe} onPointerCancel={() => { start.current = null }}>
        <Artwork project={project} ready={ready}/>
      </div>
      <div className="spotlight-copy">
        <div aria-live="polite" aria-atomic="true">
          <div key={project.id} className="feature-text">
            <div className="work-meta">{type} <i/> {project.category === 'live' ? 'Website' : project.technologies[0]}</div>
            <h3>{project.title}</h3>
            <p>{intro}</p>
          </div>
        </div>
        <div className="project-actions">
          {project.liveUrl && <LiveLink project={project} className="pill"/>}
          {project.repo && <Repository className={project.liveUrl ? undefined : 'pill'} path={project.repo}>
            {project.liveUrl ? 'GitHub' : 'View project'}
          </Repository>}
          <button className={project.repo || project.liveUrl ? 'details-link' : 'pill'} onClick={() => onOpen(project)} aria-haspopup="dialog">
            {project.preview ? 'Case study' : project.repo || project.liveUrl ? 'Details' : <>View project <FiArrowUpRight/></>}
          </button>
          {project.collection && <Repository path={project.collection}>{project.collection} repo</Repository>}
        </div>
      </div>
    </div>
    <div className="filmstrip">
      {featured.map((item, i) =>
        <button key={item.id} onClick={() => setIndex(i)} aria-pressed={i === index}>
          <Artwork project={item} ready={ready} thumbnail/>
          <span>{item.title}</span>
        </button>
      )}
    </div>
  </div>
}

function SitePreview({ project }) {
  const [mobile, setMobile] = useState(false)
  const [offset, setOffset] = useState(false)
  return <div className="site-preview">
    <div className="screen-toggle" role="group" aria-label="Screenshot size">
      {[false, true].map(isPhone =>
        <button key={String(isPhone)} aria-pressed={mobile === isPhone}
          onClick={() => { setMobile(isPhone); setOffset(false) }}>
          {isPhone ? 'Mobile' : 'Desktop'}
        </button>
      )}
    </div>
    <button className={'device ' + (mobile ? 'phone' : 'computer') + (offset ? ' shifted' : '')}
      aria-label={offset ? 'Show top of screenshot' : 'Show lower part of screenshot'}
      onClick={() => setOffset(!offset)}>
      <img src={'./previews/' + project.preview + (mobile ? '-mobile' : '') + '.webp'}
        alt={project.title + (mobile ? ' mobile' : ' desktop') + ' screenshot'}/>
    </button>
    <button className="pan-link" onClick={() => setOffset(!offset)}>
      {offset ? 'Back to top' : 'Scroll preview'} <FiChevronDown/>
    </button>
  </div>
}

export function ProjectDetails({ project, onDismiss }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return <dialog className="project-dialog" ref={dialog} aria-labelledby="project-name"
    onCancel={onDismiss} onClick={event => { if (event.target === event.currentTarget) onDismiss() }}>
    <div className="dismiss-holder">
      <button className="round dismiss" onClick={onDismiss} aria-label="Close project"><FiX/></button>
    </div>
    <div className={project.preview ? "detail-body case-study" : "detail-body"}>
      {project.preview ? <SitePreview project={project}/> : <Artwork project={project}/> }
      <div className="detail-copy">
        <div className="work-meta">{categories[project.category]} {project.status && <><i/> {project.status}</>}</div>
        <h3 id="project-name">{project.title}</h3>
        <p>{project.description}</p>
        {project.approach && <div className="approach"><strong>My approach</strong><p>{project.approach}</p></div>}
        <ul className="stack">{project.technologies.map(t => <li key={t}>{t}</li>)}</ul>
        {(project.liveUrl || project.repo || project.collection) && <div className="project-actions">
          {project.liveUrl && <LiveLink project={project}/>}
          {project.repo && <Repository path={project.repo}>{project.backendRepo ? 'Frontend' : 'View project on GitHub'}</Repository>}
          {project.backendRepo && <Repository path={project.backendRepo}>Backend</Repository>}
          {project.collection && <Repository path={project.collection}>{project.collection} repo</Repository>}
        </div>}
      </div>
    </div>
  </dialog>
}

function Archive({ onOpen }) {
  const [filter, setFilter] = useState('all')
  const [all, expand] = useState(false)
  const [top, ready] = useNearby()
  const [preview, setPreview] = useState(null)
  const filtered = archive.filter(p => filter === 'live' ? Boolean(p.liveUrl) : filter === 'all' || p.category === filter)
  const limit = 6
  return <div className="archive" ref={top}>
    <div className="archive-heading">
      <h3>Project archive <sup>{filtered.length}</sup></h3>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.entries(categories).map(([key, name]) =>
          <button key={key} aria-pressed={filter === key} onClick={() => {
            setFilter(key)
            expand(false)
          }}>{name}</button>
        )}
      </div>
    </div>
    <div className="project-grid">
      {filtered.slice(0, all ? undefined : limit).map(p =>
        <article className="work-card" key={p.id}>
          <button onClick={() => onOpen(p)} aria-haspopup="dialog"
            onPointerEnter={e => { if (e.pointerType === 'mouse') setPreview(p.preview) }}
            onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setPreview(p.preview) }}>
            <Artwork project={p} ready={ready}/>
            {p.preview && preview === p.preview && <span className="hover-capture" aria-hidden="true">
              <img alt="" decoding="async" src={'./previews/' + p.preview + '.webp'}/>
            </span>}
            <span className="card-label">{categories[p.category]} <i/> {p.technologies[0]}</span>
            <span className="card-title">{p.title}<FiArrowUpRight/></span>
          </button>
          {p.liveUrl && <LiveLink project={p} className="card-live"/>}
        </article>
      )}
    </div>
    {filtered.length > limit && <button className="talk archive-more" aria-expanded={all}
      onClick={() => {
        expand(!all)
        if (all) top.current.scrollIntoView()
      }}>
      {all ? 'Show less' : 'Show all ' + filtered.length + ' projects'}
      {all ? <FiMinus/> : <FiPlus/>}
    </button>}
  </div>
}

export default function Projects({ onOpen }) {
  return <section id="projects" className="wrap block">
    <Highlights onOpen={onOpen}/>
    <Archive onOpen={onOpen}/>
  </section>
}
