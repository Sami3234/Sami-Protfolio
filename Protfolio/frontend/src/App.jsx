import { useState } from 'react'
import Navigation from './components/Navigation'
import Chat from './components/Chat'
import Portraits from './sections/Portraits'
import Projects, { ProjectDetails } from './sections/Projects'
import Skills from './sections/Skills'
import Services from './sections/Services'
import Contact from './sections/Contact'

export default function App() {
  const [selected, select] = useState(null)
  return <>
    <Navigation/>
    <main>
      <Portraits/>
      <Projects onOpen={select}/>
      <Skills onOpen={select}/>
      <Services onOpen={select}/>
      <Contact/>
    </main>
    <Chat className="chat"/>
    {selected && <ProjectDetails project={selected} onDismiss={() => select(null)}/>}
  </>
}
