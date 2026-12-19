const tau = Math.PI * 2

function disk(ctx, x, y, radius, color) {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, tau)
  ctx.fillStyle = color
  ctx.fill()
}

function shine(ctx, x, y, radius, color) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius)
  light.addColorStop(0, color)
  light.addColorStop(1, 'transparent')
  disk(ctx, x, y, radius, light)
}

function star(ctx, x, y, r) {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const angle = i * tau / 8
    const size = i % 2 ? r * .32 : r
    ctx.lineTo(x + Math.cos(angle) * size, y + Math.sin(angle) * size)
  }
  ctx.closePath()
  ctx.fillStyle = '#fffacc'
  ctx.fill()
}

export function drawGem(ctx, gem, t) {
  ctx.save()
  ctx.translate(gem.x, gem.y)
  shine(ctx, 0, 0, 46, '#ffb42588')
  star(ctx, -17, -11, 3.8 + 2 * Math.cos(t * 3))
  star(ctx, 16, 9, 3 + 1.8 * Math.sin(t * 3))
  star(ctx, 11, -15, 2.4)
  ctx.scale(1 + Math.sin(t * 4) * .06, 1 + Math.sin(t * 4) * .06)
  const corners = [[0,-14],[11,0],[0,14],[-11,0]]
  const colors = ['#ffdf53','#f87d18','#ffb82a','#fffaad']
  corners.forEach(([x,y], i) => {
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(...corners[(i+1)%4])
    ctx.lineTo(0,0)
    ctx.fillStyle = colors[i]
    ctx.fill()
  })
  ctx.beginPath()
  ctx.moveTo(0,-8)
  ctx.lineTo(5,0)
  ctx.lineTo(0,8)
  ctx.lineTo(-5,0)
  ctx.fillStyle = '#fff5b5'
  ctx.fill()
  ctx.restore()
}

export function drawSnake(ctx, segments, angle, time) {
  const head = segments[0]
  shine(ctx, head.x, head.y, 62, '#ff781444')
  // Taper the body and shade each scale from the same light source.
  for (let i = segments.length - 1; i > 0; i--) {
    const {x, y} = segments[i]
    const progress = 1 - i / segments.length
    const radius = 3.5 + 9 * Math.sqrt(progress)
    const shade = ctx.createLinearGradient(x, y - radius, x, y + radius)
    shade.addColorStop(0, '#ffc76d')
    shade.addColorStop(.32, '#ff9034')
    shade.addColorStop(.78, '#f95815')
    shade.addColorStop(1, '#ae3417')
    ctx.globalAlpha = .36 + .64 * Math.min(1, progress * 2)
    disk(ctx, x, y, radius + 1, '#642710')
    disk(ctx, x, y, radius, shade)
    disk(ctx, x - .16 * radius, y - .61 * radius, radius * .15, '#ffeca28c')
  }
  ctx.globalAlpha = 1
  ctx.save()
  ctx.translate(head.x, head.y)
  ctx.rotate(angle)
  const tongue = 22 + 4 * Math.sin(time * 7)
  ctx.lineCap = 'round'
  ctx.lineWidth = 2
  ctx.strokeStyle = '#ff684d'
  ctx.beginPath()
  ctx.moveTo(12, 0)
  ctx.lineTo(tongue, 0)
  ctx.lineTo(tongue + 4, -3)
  ctx.moveTo(tongue, 0)
  ctx.lineTo(tongue + 4, 3)
  ctx.stroke()
  const skin = ctx.createRadialGradient(5, -4, 2, 0, 0, 18)
  skin.addColorStop(0,'#ffbd57')
  skin.addColorStop(.72,'#ff812a')
  skin.addColorStop(1,'#e34411')
  ctx.beginPath()
  ctx.ellipse(0, 0, 18, 16.5, 0, 0, tau)
  ctx.fillStyle = skin
  ctx.fill()
  for (const side of [-1,1]) {
    disk(ctx, 11, side * 3, 1.25,'#9d3e19')
    disk(ctx, 2, side * 9, 6.25,'#fff6d5')
    disk(ctx, 3.5, side * 9, 4.3,'#141b22')
    disk(ctx, 4.6, side * 9 - 1.3, 1.4,'white')
  }
  ctx.restore()
}

export function drawBurst(ctx, burst) {
  const {x,y,age} = burst
  ctx.save()
  ctx.globalAlpha = Math.min(1, (1 - age) * 2)
  for (let i = 0; i < 10; i++) {
    const a = i * tau / 10
    const radius = 12 + (1 - (1 - age) ** 3) * (30 + 10 * (i % 3))
    star(ctx, x + radius * Math.cos(a), y + radius * Math.sin(a), 4 * (1 - age))
  }
  ctx.font = '700 20px Space, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffe588'
  ctx.fillText('+1', x, y > 64 ? y - 22 - age * 28 : y + 36 + age * 28)
  ctx.restore()
}
