import { useState } from 'react'
import { FiGithub, FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import { githubUser, github } from '../data/contact'

export default function GithubActivity() {
  const [repos, setRepos] = useState(null)
  const [pending, setPending] = useState(false)
  async function load() {
    setPending(true)
    try {
      const response = await fetch('https://api.github.com/users/' + githubUser + '/repos?sort=pushed&per_page=4', {
        signal: AbortSignal.timeout(6000),
      })
      if (!response.ok) throw new Error('GitHub unavailable')
      setRepos(await response.json())
    } catch {
      setRepos([])
    } finally {
      setPending(false)
    }
  }
  return <div className="activity">
    <div>
      <a href={github} target="_blank" rel="noopener noreferrer"><FiGithub/> GitHub <FiArrowUpRight/></a>
      {!repos?.length && <button onClick={load} disabled={pending}>
        {pending ? 'Loading…' : repos ? 'Try again' : 'Recent activity'} <FiArrowRight/>
      </button>}
    </div>
    <div aria-live="polite">
      {repos?.length === 0 && <p>Recent updates are unavailable. Visit my GitHub profile to see my repositories.</p>}
      {repos?.map(repo => <a key={repo.id} href={github + '/' + encodeURIComponent(repo.name)} target="_blank" rel="noopener noreferrer">
        {repo.name}<time dateTime={repo.pushed_at}>{new Date(repo.pushed_at).toLocaleDateString('en-GB')}</time>
      </a>)}
    </div>
  </div>
}
