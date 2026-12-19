import GithubActivity from '../components/GithubActivity'
import { projectById } from '../data/projects'
import { createElement } from 'react'
import { FiArrowUpRight, FiFileText, FiGlobe, FiMonitor, FiTool } from 'react-icons/fi'
import {
  SiBootstrap, SiDart, SiFlutter, SiExpress, SiFirebase, SiGithub, SiHtml5, SiJavascript,
  SiJsonwebtokens, SiMysql, SiNodedotjs, SiOpenjdk, SiPostman, SiPython,
  SiReact, SiTailwindcss,
} from 'react-icons/si'
import '../styles/skills.css'

const toolkit = [
  {
    title: 'Flutter & mobile', example: 20,
    skills: [
      ['Flutter', SiFlutter, '#50c6fa'],
      ['Dart', SiDart, '#63b3ff'],
      ['Mobile UI', FiMonitor, '#81e4cc'],
    ],
  },
  {
    title: 'Frontend', example: 21,
    skills: [
      ['React', SiReact, '#61dafb'],
      ['JavaScript', SiJavascript, '#f7df1e'],
      ['HTML & CSS', SiHtml5, '#ff683b'],
      ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
      ['Bootstrap', SiBootstrap, '#b18aff'],
      ['Responsive UI', FiMonitor, '#81e4cc'],
    ],
  },
  {
    title: 'Backend', example: 3,
    skills: [
      ['Node.js', SiNodedotjs, '#87cf60'],
      ['Express', SiExpress, '#f4f1e9'],
      ['REST APIs', FiGlobe, '#75bbff'],
      ['JWT', SiJsonwebtokens, '#fa73ae'],
      ['Java', SiOpenjdk, '#ff935b'],
      ['Python', SiPython, '#ffd451'],
    ],
  },
  {
    title: 'Tools & data', example: 13,
    skills: [
      ['Git & GitHub', SiGithub, '#f4f1e9'],
      ['Postman', SiPostman, '#ff8058'],
      ['MySQL', SiMysql, '#67b9e8'],
      ['Firebase', SiFirebase, '#ffba32'],
      ['MS Office', FiFileText, '#94ddbb'],
      ['Debug & deploy', FiTool, '#b398fa'],
    ],
  },
]

const milestones = [
  ['2021 - 22', 'Computer science', 'I studied Intermediate in Computer Science at Leads College.'],
  ['2023', 'First projects', 'I started building projects and took a computer course at the Vocational Training Institute.'],
  ['2024', 'Software engineering', 'I joined the BS Software Engineering program at COMSATS University Islamabad, Vehari Campus.'],
  ['2025', 'MERN training', 'I trained at We Connect Software House and worked with MongoDB, Express, React and Node.js.'],
  ['Today', 'Web & mobile', 'I run Team4Stack, build Flutter apps and manage StylesNest alongside my sixth semester.'],
]

function Journey() {
  return <div className="journey" id="journey">
    <small>Experience & education</small>
    <h2>My journey<span>.</span></h2>
    <ol className="education">
      {milestones.map(([year, title, text]) =>
        <li key={year}><span>{year}</span><div><strong>{title}</strong>{text}</div></li>
      )}
    </ol>
  </div>
}

export default function Skills({ onOpen }) {
  return <section id="skills" className="wrap block toolkit" aria-labelledby="skills-title">
    <div className="studio">
      <img
        src="./portraits/studio.webp"
        alt="AI portrait of Sami Khan in a dark shirt and glasses"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div className="skill-copy">
      <small>03 / Skills</small>
      <h2 id="skills-title">My toolkit<span>.</span></h2>
      {toolkit.map(({ title, skills, example }) =>
        <div className="discipline" key={title}>
          <div className="skill-heading">
            <h3>{title}</h3>
            <button aria-label={'View ' + title + ' example'} aria-haspopup="dialog"
              onClick={() => onOpen(projectById.get(example))}>View work <FiArrowUpRight/></button>
          </div>
          <ul className="technologies">
            {skills.map(([label, Icon, color]) =>
              <li key={label}>{createElement(Icon, { 'aria-hidden': true, color })}{label}</li>
            )}
          </ul>
        </div>
      )}
      <GithubActivity/>
      <Journey/>
    </div>
  </section>
}
