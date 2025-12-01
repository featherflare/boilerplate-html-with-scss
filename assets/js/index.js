const isIOS = /\b(iPad|iPhone|iPod)\b/i.test(navigator.userAgent)

const canvas = document.createElement('canvas')
const ctx = isIOS ? null : canvas.getContext('2d', { alpha: true })

function resizeCanvas() {
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  canvas.width = Math.floor(innerWidth * dpr)
  canvas.height = Math.floor(innerHeight * dpr)
  canvas.style.width = innerWidth + 'px'
  canvas.style.height = innerHeight + 'px'
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
resizeCanvas()
window.addEventListener('resize', resizeCanvas)

const mouse = { x: innerWidth / 2, y: innerHeight / 4 }
const gravity = 0.8
const friction = 0.99

class Particle {
  constructor(x, y, radius, color, velocity) {
    this.x = x
    this.y = y
    this.radius = radius
    this.color = color
    this.velocity = velocity
    this.alpha = 1
    const ang = (Math.random() * 0.5 + 0.25) * Math.PI
    const r1 = Math.random() + 2
    const r2 = Math.random() + 2
    this.rx = r1 * 0.6
    this.ry = r2 * 1.1
    this.rot = Math.random() * Math.PI
  }
  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = this.alpha
    ctx.fillStyle = this.color
    ctx.beginPath()
    if (typeof ctx.ellipse === 'function') {
      ctx.ellipse(this.x, this.y, this.rx, this.ry, this.rot, 0, Math.PI * 2)
    } else {
      ctx.arc(this.x, this.y, Math.max(this.rx, this.ry), 0, Math.PI * 2)
    }
    ctx.fill()
    ctx.restore()
  }
  update(ctx) {
    this.draw(ctx)
    this.velocity.x *= friction
    this.velocity.y = this.velocity.y * friction + gravity
    this.x += this.velocity.x
    this.y += this.velocity.y
    this.alpha -= 0.01
  }
}

let particles = []
function initAni() {
  particles = []
}

let animating = false
function animate() {
  if (!ctx) return
  if (!animating) {
    animating = true
    requestAnimationFrame(loop)
  }
}
function loop() {
  if (!ctx) return
  ctx.fillStyle = 'rgba(0,0,0,0.05)'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]
    if (p.alpha > 0) p.update(ctx)
    else particles.splice(i, 1)
  }
  requestAnimationFrame(loop)
}

function createFlare() {
  const particleCount = 200
  const angleStep = (Math.PI * 2) / particleCount
  const basePower = 30
  for (let i = 0; i < particleCount; i++) {
    const angle = angleStep * i
    const power = basePower * (0.5 + Math.random())
    particles.push(
      new Particle(mouse.x, mouse.y, 3, `hsl(${Math.random() * 360},60%,55%)`, {
        x: Math.cos(angle) * power,
        y: Math.sin(angle) * power - 45,
      })
    )
  }
}

const env = ['prod', 'dev']
const baseAPI = (e) => {
  switch (e) {
    case 'prod':
      return 'https://api.ally-sky.com'
    case 'dev':
      return 'https://api-dev.ally-sky.com'
    default:
      throw new Error('Invalid environment')
  }
}
const client = (e) => {
  switch (e) {
    case 'prod':
      return {
        id: 'LRYDOCJ3H0B2OT2E',
        secret:
          '8EPeyxA0TWTgG1wa3LinhcW49WSqGpgyaFr57NjF2NOTJFxrPNAsMVHioDvKsYST',
      }
    case 'dev':
      return {
        id: 'UJ5OSQLFXR4D246P',
        secret:
          'SNRSjnAqvlyNk0O7GcBpmJunTHfLu007I8smjxLUtUnRPrqc98NqAjK3WlPHxZuF',
      }
    default:
      throw new Error('Invalid environment')
  }
}

const getLuckyDraw = '/ext/ke/run_lucky'
const getProject = '/ext/ke/project_list'

async function fetchJSON(url, options = {}, { timeoutMs = 10000 } = {}) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`)
    return await res.json()
  } finally {
    clearTimeout(t)
  }
}

const fetchData = async (path, e, projectId = '', method = 'GET') => {
  const url =
    projectId !== ''
      ? `${baseAPI(e) + path}?projectId=${encodeURIComponent(projectId)}`
      : `${baseAPI(e) + path}`
  const headers = {
    'Content-Type': 'application/json',
    'client-id': client(e).id,
    'client-secret': client(e).secret,
  }
  const options = { method, headers }
  if (method === 'POST') options.body = JSON.stringify({ projectId })
  try {
    return await fetchJSON(url, options)
  } catch (error) {
    throw error
  }
}

let myInterval
const fortune = document.getElementsByClassName('fortune')
const main = document.getElementsByTagName('main')
let project

const init = () => {
  template()
}

function template() {
  const fortuneContainer = document.createElement('div')
  const fortuneBox = document.createElement('div')
  const fortuneSticks = document.createElement('div')
  fortuneContainer.classList.add('fortune-container')
  fortuneBox.classList.add('fortune-box')
  fortuneSticks.classList.add('fortune-sticks')
  fortuneStickGen(fortuneSticks)
  fortuneContainer.appendChild(fortuneBox)
  fortuneContainer.appendChild(fortuneSticks)
  fortune[0].appendChild(fortuneContainer)
  clearInterval(myInterval)
  myInterval = setInterval(function () {
    shake()
  }, 5000)
}

function rand(min, max) {
  return Math.random() * (max - min) + min
}
function randomAxisX() {
  return (Math.floor(Math.random() * (560 - 100 + 1)) + 10) / 19 + 3.5
}
function randomAxisY() {
  return (Math.floor(Math.random() * (10 - -50 + 1)) + -50) / 3
}
function randomAxisZ() {
  return (Math.floor(Math.random() * (20 - -20 + 1)) + -20) / 18
}
function randomRotate() {
  return Math.floor(Math.random() * (10 - -10 + 1)) + -10
}
function animateStickMotion(stick, opts = {}) {
  const { repeat = 5, delay = 0, duration = 0.25, ease = 'expo.inOut' } = opts
  const axisX = randomAxisX()
  const newAxisX = randomAxisX()
  const newAxisY = randomAxisY()
  const newAxisZ = randomAxisZ()
  const rot = randomRotate()
  gsap.fromTo(
    stick,
    { x: `${axisX}dvw`, z: '0dvw', rotation: 10 },
    {
      ease,
      delay,
      duration,
      x: `${newAxisX}dvw`,
      z: '0dvw',
      rotationZ: -10,
      repeat,
      yoyo: true,
      onComplete: () => {
        gsap.to(stick, {
          ease: 'expo.out',
          duration: 0.25,
          x: `${newAxisX}dvw`,
          y: `${newAxisY}dvw`,
          z: `${newAxisZ}dvw`,
          rotationZ: `${rot}deg`,
        })
      },
    }
  )
}

function fortuneStickGen(fortuneSticks) {
  for (let i = 1; i < 28; i++) {
    const axisX = randomAxisX()
    const axisY = randomAxisY()
    const axisZ = randomAxisZ()
    const rotZ = randomRotate()
    const stick = document.createElement('div')
    stick.setAttribute('key', i)
    stick.style.transform = `
      rotateZ(${rotZ}deg)
      translate3d(${axisX}dvw, ${axisY}dvw, ${axisZ}dvw)`
    stick.classList.add('fortune-stick')
    fortuneSticks.appendChild(stick)
  }
}

async function fetchNum() {
  const resBody = await fetchData(getLuckyDraw, env[0], project)
  return resBody.data.response.value
}

let stickShake

function shake() {
  if (!myInterval) return
  const sticks = document.getElementsByClassName('fortune-stick')
  const fortuneContainer = document.getElementsByClassName('fortune-container')
  stickShake = () => {
    for (let i = 0; i < sticks.length; i++) {
      gsap.to(fortuneContainer, {
        ease: 'expo.out',
        duration: 0.1,
        rotation: -10,
        onComplete: () => {
          gsap.to(fortuneContainer, {
            duration: 0.25,
            ease: 'expo.inOut',
            rotation: 10,
            repeat: 5,
            yoyo: true,
            onComplete: () => {
              gsap.to(fortuneContainer, {
                ease: 'expo.in',
                duration: 0.1,
                rotation: 0,
              })
            },
          })
        },
      })
      animateStickMotion(sticks[i], { repeat: 5, delay: 0.5 })
    }
  }
  stickShake()
}

async function startRnd() {
  if (myInterval) {
    clearInterval(myInterval)
    myInterval = null
  }
  const button = document.getElementsByClassName('button')
  const stick = document.getElementsByClassName('fortune-stick')
  const fortuneContainer = document.getElementsByClassName('fortune-container')
  button[0].style.opacity = '0'
  button[0].style.pointerEvents = 'none'
  gsap.to(fortuneContainer, {
    ease: 'expo.out',
    duration: 0.1,
    rotation: -10,
    onStart: () => {
      const stickShakeClick = () => {
        for (let i = 0; i < stick.length; i++) {
          animateStickMotion(stick[i], { repeat: 8, delay: i * 0.01 })
        }
      }
      stickShakeClick()
    },
    onComplete: () => {
      gsap.to(fortuneContainer, {
        duration: 0.25,
        ease: 'expo.inOut',
        rotation: 10,
        repeat: 8,
        yoyo: true,
        onComplete: () => {
          gsap.to(fortuneContainer, {
            ease: 'expo.in',
            duration: 0.1,
            rotation: 0,
            onComplete: async () => {
              if (!isIOS && !canvas.isConnected) fortune[0].appendChild(canvas)
              const button = document.getElementsByClassName('button')
              clearInterval(myInterval)
              myInterval = null
              button[0].style.opacity = '0'
              const rewardNumberBG = document.createElement('div')
              const ray = document.createElement('div')
              const rewardNumberBox = document.createElement('div')
              const rewardNumberNum = document.createElement('div')
              const rewardNumberText = document.createElement('div')
              rewardNumberBG.classList = 'rewardNumberBG'
              ray.classList = 'ray'
              rewardNumberBox.classList = 'rewardNumberBox'
              rewardNumberNum.classList = 'rewardNumberNum'
              rewardNumberText.classList = 'rewardNumberText prompt-bold'
              rewardNumberText.innerText = 'เลขโชคดี\nของคุณ'
              let luckyNum = await fetchNum()
              rewardNumberNum.innerHTML = luckyNum
              rewardNumberBox.appendChild(rewardNumberText)
              rewardNumberBox.appendChild(rewardNumberNum)
              rewardNumberBG.appendChild(ray)
              rewardNumberBG.appendChild(rewardNumberBox)
              const fortuneResult = document.createElement('div')
              fortuneResult.classList.add('fortune-result')
              fortuneResult.setAttribute('attr-result', luckyNum)
              fortune[0].appendChild(fortuneResult)
              fortune[0].appendChild(rewardNumberBG)
              gsap.to(fortuneResult, {
                y: '0',
                duration: 0.5,
                ease: 'expo.out',
                onComplete: () => {
                  gsap.fromTo(
                    rewardNumberBG,
                    { opacity: 0, scale: 0 },
                    {
                      opacity: 1,
                      scale: 1,
                      duration: 0.5,
                      ease: 'expo.out',
                      onComplete: () => {
                        initAni()
                        if (!isIOS) animate()
                        createFlare()
                        const restart = () => {
                          const button =
                            document.getElementsByClassName('button')
                          button[0].style.pointerEvents = 'none'
                          gsap.to(rewardNumberBG, {
                            opacity: 0,
                            scale: 0,
                            duration: 0.5,
                            ease: 'expo.out',
                            onComplete: () => {
                              gsap.to(fortuneResult, {
                                y: '100%',
                                duration: 0.5,
                                ease: 'expo.out',
                                onComplete: () => {
                                  button[0].style.pointerEvents = 'all'
                                  setButtonState('เริ่มเขย่า', handleClick)
                                  clearInterval(myInterval)
                                  myInterval = null
                                  myInterval = setInterval(function () {
                                    shake()
                                  }, 5000)
                                },
                              })
                            },
                          })
                        }
                        setButtonState('เล่นใหม่', restart)
                      },
                    }
                  )
                },
              })
            },
          })
        },
      })
    },
  })
}

function setButtonState(text, onClick) {
  const btn = document.getElementsByClassName('button')[0]
  const clone = btn.cloneNode(true)
  btn.parentNode.replaceChild(clone, btn)
  clone.textContent = text
  clone.style.opacity = '1'
  clone.style.pointerEvents = 'all'
  clone.addEventListener('click', onClick)
}

let isRunning = false
async function handleClick() {
  if (isRunning) return
  const button = document.getElementsByClassName('button')
  isRunning = true
  button[0].removeEventListener('click', handleClick)
  clearInterval(myInterval)
  myInterval = null
  gsap.globalTimeline.clear()
  await startRnd()
  isRunning = false
}

document.addEventListener(
  'touchmove',
  (event) => event.scale !== 1 && event.preventDefault(),
  { passive: false }
)

document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search)
  project = urlParams.get('project') || 'defaultLocation'
  const resBody = await fetchData(getProject, env[0])
  const projectname = resBody.data.find(
    (element) => element.project_id === parseInt(project)
  )
  const location = document.getElementsByClassName('location')
  if (location[0]) location[0].textContent = projectname?.project_title_en ?? ''
  const button = document.getElementsByClassName('button')
  if (button[0]) button[0].addEventListener('click', handleClick)
  init()
})
