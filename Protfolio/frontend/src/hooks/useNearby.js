import { useEffect, useRef, useState } from 'react'

// Keep the section in the layout so hash navigation works before its media loads.
export default function useNearby() {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setReady(true)
      observer.disconnect()
    }, { rootMargin: '480px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, ready]
}
