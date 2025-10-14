_iOSDevice = !!navigator.platform.match(/iPhone|iPod|iPad/)

//Canvas Setup
const canvas = document.createElement('canvas')
const c = _iOSDevice ? null : canvas.getContext('2d')

canvas.width = innerWidth
canvas.height = innerHeight

const mouse = {
  x: innerWidth / 2,
  y: innerHeight / 4,
}

const colors = ['#2185C5', '#7ECEFD', '#FFF6E5', '#FF7F66']

const gravity = 0.8
const friction = 0.99

// Objects
class Particle {
  constructor(x, y, radius, color, velocity) {
    this.x = x
    this.y = y
    this.radius = radius
    this.color = color
    this.velocity = velocity
    this.alpha = 1
    this.x1 =
      x +
      (Math.random() + 2) *
        Math.cos((Math.random() * (0.75 - 0.25) + 0.25) * Math.PI)
    this.y1 =
      y +
      (Math.random() + 2) *
        Math.sin((Math.random() * (0.75 - 0.25) + 0.25) * Math.PI)

    this.x2 =
      0 +
      (Math.random() + 2) *
        Math.cos((Math.random() * (0.75 - 0.25) + 0.25) * Math.PI)
    this.y2 =
      0 +
      (Math.random() + 2) *
        Math.sin((Math.random() * (0.75 - 0.25) + 0.25) * Math.PI)
  }

  draw() {
    c.save()
    c.globalAlpha = this.alpha
    c.beginPath()
    c.ellipse
      ? c.ellipse(
          this.x,
          this.y,
          Math.abs(this.x2 - this.x1) * 0.01,
          Math.abs(this.y2 - this.y1) * 0.02,
          (Math.PI / 10) * Math.random() * 10,
          0,
          2 * Math.PI
        )
      : ellipse(
          c,
          this.x,
          this.y,
          Math.abs(this.x2 - this.x1) * 0.01,
          Math.abs(this.y2 - this.y1) * 0.02,
          (Math.PI / 10) * Math.random() * 10,
          0,
          2 * Math.PI
        )
    c.fillStyle = this.color
    c.fill()
    c.closePath()
    c.restore()
  }

  update() {
    this.draw()
    this.velocity.x *= friction
    this.velocity.y *= friction
    this.velocity.y += gravity
    this.x += this.velocity.x
    this.y += this.velocity.y
    this.alpha -= 0.01
  }
}

// Implementation
let particles
function initAni() {
  particles = []
}

// Animation Loop
function animate() {
  requestAnimationFrame(animate)
  c.fillStyle = 'rgba(0,0,0,0.05)'
  c.clearRect(0, 0, canvas.width, canvas.height)

  particles.forEach((particle, i) => {
    if (particle.alpha > 0) {
      particle.update()
    } else {
      particles.splice(i, 1)
    }
  })
}

initAni()
_iOSDevice ? null : animate()

console.log(_iOSDevice)

function createFlare() {
  const particleCount = 200
  const angleIncrement = (Math.PI * 2) / particleCount
  const power = 30

  for (let i = 0; i < particleCount; i++) {
    particles.push(
      new Particle(mouse.x, mouse.y, 3, `hsl(${Math.random() * 255},50%,50%)`, {
        x: Math.cos(angleIncrement * i) * Math.random() * power,
        y: Math.sin((angleIncrement / 4) * i) * Math.random() * power - 45,
      })
    )
  }
}

// API Base //
const env = ['prod', 'dev']
const baseAPI = (env) => {
  switch (env) {
    case 'prod':
      return 'https://api.ally-sky.com'
    case 'dev':
      return 'https://api-dev.ally-sky.com'
    default:
      throw new Error('Invalid environment')
  }
}

const client = (env) => {
  switch (env) {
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

const fetchData = async (path, env, projectId = '', method = 'GET') => {
  const url =
    projectId !== ''
      ? `${baseAPI(env) + path}?projectId=${projectId}`
      : `${baseAPI(env) + path}`

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'client-id': client(env).id,
    'client-secret': client(env).secret,
  }

  let headers = defaultHeaders

  const options = { method, headers }
  if (method === 'POST') options.body = JSON.stringify({ projectId: projectId })

  try {
    const res = await fetch(url, options)
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    return await res.json()
  } catch (error) {
    window.close()
    // console.error('Error fetching data:', error)
  }
}

// Const
var myInterval
const fortune = document.getElementsByClassName('fortune')
const main = document.getElementsByTagName('main')
let project

// Function Start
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
function fortuneStickGen(fortuneSticks) {
  for (let i = 1; i < 28; i++) {
    const axisX = (Math.floor(Math.random() * (560 - 30 + 1)) + 30) / 18
    const axisY = (Math.floor(Math.random() * (10 - -50 + 1)) + -50) / 3
    const axisZ = (Math.floor(Math.random() * (20 - -20 + 1)) + -20) / 18
    const stick = document.createElement('div')
    stick.setAttribute('key', i)
    stick.style.transform = `
      rotateZ(${Math.floor(Math.random() * (10 - -10 + 1)) + -10}deg)
      translate3d(${axisX}dvw, ${axisY}dvw, ${axisZ}dvw)`
    stick.classList.add('fortune-stick')
    fortuneSticks.appendChild(stick)
  }
}

async function fetchNum() {
  const resBody = await fetchData(getLuckyDraw, env[0], project)
  console.log(resBody.data.response.value)
  return resBody.data.response.value
}

let stickShake

function shake() {
  if (!myInterval) return
  console.log('in')
  const stick = document.getElementsByClassName('fortune-stick')
  const fortuneContainer = document.getElementsByClassName('fortune-container')

  stickShake = () => {
    for (let i = 0; i < stick.length; i++) {
      let axisX = (Math.floor(Math.random() * (560 - 30 + 1)) + 30) / 18
      let newAxisX = (Math.floor(Math.random() * (560 - 30 + 1)) + 30) / 18
      let newAxisY = (Math.floor(Math.random() * (10 - -50 + 1)) + -50) / 3
      let newAxisZ = (Math.floor(Math.random() * (20 - -20 + 1)) + -20) / 18
      gsap.to(stick[i], {
        ease: 'expo.out',
        delay: 0.5,
        duration: 0.25,
        x: '5dvw',
        z: '0dvw',
        rotation: 0,
        onStart: () => {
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
        },
        onComplete: () => {
          gsap.fromTo(
            stick[i],
            {
              x: `${axisX}dvw`,
              z: '0dvw',
              rotation: 10,
            },
            {
              ease: 'expo.inOut',
              duration: 0.25,
              x: `${newAxisX}dvw`,
              z: '0dvw',
              rotationZ: -10,
              repeat: 5,
              yoyo: true,
              onComplete: () => {
                gsap.to(stick[i], {
                  ease: 'expo.out',
                  duration: 0.25,
                  x: `${newAxisX}dvw`,
                  y: `${newAxisY}dvw`,
                  z: `${newAxisZ}dvw`,
                  rotationZ: `${
                    Math.floor(Math.random() * (10 - -10 + 1)) + -10
                  }deg`,
                  onComplete: () => {},
                })
              },
            }
          )
        },
      })
    }
  }
  stickShake()
}

async function startRnd() {
  if (myInterval) {
    console.log('Clearing existing interval:', myInterval)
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
          let axisX = (Math.floor(Math.random() * (560 - 30 + 1)) + 30) / 18
          let newAxisX = (Math.floor(Math.random() * (560 - 30 + 1)) + 30) / 18
          let newAxisY = (Math.floor(Math.random() * (10 - -50 + 1)) + -50) / 3
          let newAxisZ = (Math.floor(Math.random() * (20 - -20 + 1)) + -20) / 18
          gsap.fromTo(
            stick[i],
            {
              x: `${axisX}dvw`,
              z: '0dvw',
              rotation: 10,
            },
            {
              ease: 'expo.inOut',
              duration: 0.25,
              x: `${newAxisX}dvw`,
              z: '0dvw',
              rotationZ: -10,
              repeat: 8,
              yoyo: true,
              onComplete: () => {
                gsap.to(stick[i], {
                  ease: 'expo.out',
                  duration: 0.25,
                  x: `${newAxisX}dvw`,
                  y: `${newAxisY}dvw`,
                  z: `${newAxisZ}dvw`,
                  rotationZ: `${
                    Math.floor(Math.random() * (10 - -10 + 1)) + -10
                  }deg`,
                  onComplete: () => {},
                })
              },
            }
          )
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
              console.log('Clearing interval with ID:', myInterval)
              _iOSDevice ? null : fortune[0].appendChild(canvas)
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
                        createFlare()
                        button[0].removeEventListener('click', handleClick)
                        button[0].style.opacity = '1'
                        button[0].textContent = 'เล่นใหม่'
                        button[0].style.pointerEvents = 'all'
                        button[0].addEventListener('click', () => {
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
                                  button[0].textContent = 'เริ่มเขย่า'
                                  clearInterval(myInterval)
                                  myInterval = null

                                  myInterval = setInterval(function () {
                                    shake()
                                  }, 5000)
                                  button[0].addEventListener(
                                    'click',
                                    handleClick
                                  )
                                },
                              })
                            },
                          })
                        })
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

let isRunning = false

async function handleClick() {
  if (isRunning) return

  const button = document.getElementsByClassName('button')

  isRunning = true

  button[0].removeEventListener('click', handleClick)
  console.log('Clearing interval with ID:', myInterval)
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
// Initialize everything
document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search)

  // Get parameters safely
  project = urlParams.get('project') || 'defaultLocation'
  const resBody = await fetchData(getProject, env[0])
  const projectname = resBody.data.find(
    (element) => element.project_id === parseInt(project)
  )

  const location = document.getElementsByClassName('location')
  location[0].textContent = projectname.project_title_en
  const button = document.getElementsByClassName('button')
  button[0].addEventListener('click', handleClick)

  init()
})
