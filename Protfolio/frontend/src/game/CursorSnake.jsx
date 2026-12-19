import { useEffect, useRef, useState } from 'react'
import { FiMousePointer, FiPause, FiPlay, FiRotateCcw } from 'react-icons/fi'
import { TbDeviceGamepad2 } from 'react-icons/tb'
import { drawBurst, drawGem, drawSnake } from './snakeArt'
import './arcade.css'

const width = 480
const initialCount = 29
const keys = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1] }
const clamp = (n, limit) => Math.max(18, Math.min(n, limit - 18))

function createGame(canvas, onScore, onPause) {
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let height, snake, gem, aim, burst, score, angle, cursor
  let visible = false, paused = false, time = 0, frame = 0, last = 0

  function rest(i) {
    const k = i / (snake.length - 1)
    return {
      x: 303 - 252 * k + 8 * Math.sin(time * 1.4 - k * 5),
      y: height * .5 + 42 * Math.sin(k * Math.PI * 2.3 + .45 + .38 * Math.sin(time * 1.6)),
    }
  }

  function reset() {
    time = score = 0
    onScore(0)
    aim = burst = cursor = null
    snake = Array(initialCount)
    for (let i = 0; i < initialCount; i++) snake[i] = rest(i)
    angle = -.42
    gem = { x:400, y:height * .36 }
    pause(false)
  }

  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const scale = canvas.clientWidth / width
    if (!scale) return
    const oldHeight = height
    height = canvas.clientHeight / scale
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
    ctx.setTransform(scale * ratio, 0, 0, scale * ratio, 0, 0)
    if (!snake) reset()
    else {
      for (const p of [...snake, gem, aim, cursor, burst]) {
        if (p) p.y *= height / oldHeight
      }
      paint()
    }
  }

  function collect() {
    onScore(++score)
    if (!reduced.matches) burst = { ...gem, age:0 }
    if (snake.length < 44) snake.push({...snake.at(-1)})
    // Keep the next gem away from the head and the current destination.
    for (let i = 0; i < 24; i++) {
      gem = { x:36 + Math.random() * (width - 72), y:36 + Math.random() * (height - 72) }
      if (Math.hypot(gem.x - aim.x, gem.y - aim.y) > 110 &&
          snake.every(p => Math.hypot(gem.x - p.x, gem.y - p.y) > 42)) break
    }
  }

  function advance(dt) {
    if (!reduced.matches) time += dt
    if (burst) {
      burst.age += dt * 1.65
      if (burst.age >= 1) burst = null
    }
    const head = snake[0]
    if (!aim) {
      const blend = reduced.matches ? 1 : 1 - Math.exp(-dt * 4)
      snake.forEach((p,i) => {
        const goal = rest(i)
        p.x += (goal.x - p.x) * blend
        p.y += (goal.y - p.y) * blend
      })
      const look = Math.atan2(gem.y - head.y, gem.x - head.x) - angle
      angle += Math.atan2(Math.sin(look), Math.cos(look)) * blend
      return
    }
    const dx = aim.x - head.x, dy = aim.y - head.y
    const distance = Math.hypot(dx,dy)
    if (distance > .05) {
      const step = Math.min(1, dt * 15, dt * 610 / distance)
      angle = Math.atan2(dy,dx)
      head.x += dx * step
      head.y += dy * step
      for (let i = 1; i < snake.length; i++) {
        const p = snake[i], prev = snake[i-1]
        const x = prev.x - p.x, y = prev.y - p.y
        const gap = Math.hypot(x,y)
        if (gap > 10) {
          p.x = prev.x - 10 * x / gap
          p.y = prev.y - 10 * y / gap
        }
      }
    }
    if (Math.hypot(head.x - gem.x, head.y - gem.y) < 26) collect()
  }

  function paint() {
    ctx.clearRect(0,0,width,height)
    drawGem(ctx,gem,time)
    drawSnake(ctx,snake,angle,time)
    if (burst) drawBurst(ctx,burst)
    if (cursor && !paused) {
      ctx.beginPath()
      ctx.arc(cursor.x,cursor.y,7,0,2*Math.PI)
      ctx.lineWidth = 1.4
      ctx.strokeStyle = '#fff9de'
      ctx.stroke()
    }
  }

  function tick(now) {
    frame = 0
    const elapsed = Math.min(.05, (now - last) / 1000)
    last = now
    // Substeps keep the tail continuous even when frames arrive late.
    for (let left = elapsed; left > 0; left -= .012) advance(Math.min(.012,left))
    paint()
    const moving = aim && Math.hypot(aim.x - snake[0].x, aim.y - snake[0].y) > .05
    if (!reduced.matches || moving || burst) schedule()
  }

  function schedule() {
    if (visible && !paused && !frame && snake) frame = requestAnimationFrame(tick)
  }

  function sync() {
    cancelAnimationFrame(frame)
    frame = 0
    last = performance.now()
    schedule()
  }

  function pause(value = !paused) {
    paused = value
    onPause(value)
    if (snake) paint()
    sync()
  }

  function point(event) {
    if (paused) return
    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) * width / rect.width
    const y = (event.clientY - rect.top) * height / rect.height
    cursor = event.pointerType === 'mouse' ? { x,y } : null
    aim = { x:clamp(x,width), y:clamp(y,height) }
    schedule()
  }

  function leave(event) {
    if (event.pointerType === 'touch') return
    aim = cursor = null
    schedule()
  }

  function keydown(event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      if (!event.repeat) pause()
      return
    }
    if (!Object.hasOwn(keys, event.key) || paused) return
    event.preventDefault()
    const [dx,dy] = keys[event.key]
    const p = aim || snake[0]
    cursor = null
    aim = { x:clamp(p.x + dx * 26,width), y:clamp(p.y + dy * 26,height) }
    schedule()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  const size = new ResizeObserver(resize)
  resize()
  size.observe(canvas)
  observer.observe(canvas)
  reduced.addEventListener('change',sync)
  return {
    pause, reset, point, leave, keydown,
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      size.disconnect()
      reduced.removeEventListener('change',sync)
    },
  }
}

export default function CursorSnake() {
  const canvas = useRef(null)
  const game = useRef(null)
  const [score,setScore] = useState(0)
  const [paused,setPaused] = useState(false)
  useEffect(() => {
    game.current = createGame(canvas.current,setScore,setPaused)
    return () => game.current.dispose()
  }, [])
  return <div className={'arcade' + (paused ? ' paused' : '')} role="group" aria-label="Cursor Snake">
    <div className="arcade-bar">
      <div className="arcade-title"><TbDeviceGamepad2/>Cursor Snake</div>
      <span className="arcade-score">Score</span>
      <output aria-label="Score">{String(score).padStart(3,'0')}</output>
      <button aria-label={paused ? 'Resume game' : 'Pause game'} onClick={() => game.current.pause()}>
        {paused ? <FiPlay/> : <FiPause/>}
      </button>
      <button aria-label="Restart game" onClick={() => game.current.reset()}><FiRotateCcw/></button>
    </div>
    <div className="arcade-field">
      <canvas ref={canvas} tabIndex={0} aria-label="Collect the gems. Use arrow keys to steer and space to pause."
        onPointerMove={e => game.current.point(e)}
        onPointerDown={e => paused ? game.current.pause(false) : game.current.point(e)}
        onPointerLeave={e => game.current.leave(e)}
        onKeyDown={e => game.current.keydown(e)}/>
    </div>
    <div className="arcade-hint"><FiMousePointer/>
      <span className="mouse-hint">Move your cursor to collect gems</span>
      <span className="touch-hint">Tap a gem to guide the snake</span>
    </div>
  </div>
}
