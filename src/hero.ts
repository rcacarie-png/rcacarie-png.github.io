import * as THREE from 'three'

/**
 * Hero: the name is drawn by ~20k particles, then carried away by a "wind"
 * flow field as the visitor scrolls. Everything is computed in the vertex
 * shader (no simulation buffers), so it stays smooth on laptops.
 */

const vert = /* glsl */ `
uniform float uTime;
uniform float uAssemble;   // 0 -> scattered, 1 -> name formed
uniform float uScatter;    // scroll-driven: 0 -> name, 1 -> blown away
uniform vec2  uMouse;      // world space
uniform float uMouseForce;
uniform float uPixelRatio;
uniform float uSize;

attribute vec3 aTarget;
attribute vec4 aRand;

varying float vAlpha;
varying float vHue;

// cheap 3D noise (iq)
vec3 hash3(vec3 p){
  p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6)));
  return -1.0 + 2.0*fract(sin(p)*43758.5453123);
}
float noise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p);
  vec3 u = f*f*(3.0-2.0*f);
  return mix(mix(mix(dot(hash3(i+vec3(0,0,0)),f-vec3(0,0,0)), dot(hash3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),
                 mix(dot(hash3(i+vec3(0,1,0)),f-vec3(0,1,0)), dot(hash3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
             mix(mix(dot(hash3(i+vec3(0,0,1)),f-vec3(0,0,1)), dot(hash3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),
                 mix(dot(hash3(i+vec3(0,1,1)),f-vec3(0,1,1)), dot(hash3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);
}
vec3 flow(vec3 p, float t){
  // pseudo-curl: a gusting wind blowing mostly to the right
  float n1 = noise(p*0.55 + vec3(t*0.12, 0.0, 0.0));
  float n2 = noise(p*0.55 + vec3(0.0, t*0.10, 7.3));
  float n3 = noise(p*0.9  + vec3(3.1, 1.7, t*0.08));
  return vec3(1.6 + n1*1.4, n2*1.3, n3*0.9);
}

void main(){
  vec3 target = aTarget;
  float r = aRand.x;

  // idle shimmer when the name is formed
  vec3 idle = vec3(
    noise(target*2.2 + vec3(uTime*0.35, 0.0, r*10.0)),
    noise(target*2.2 + vec3(4.0, uTime*0.35, r*10.0)),
    noise(target*1.4 + vec3(uTime*0.2))
  ) * 0.035;

  // where the particle comes from on intro
  vec3 origin = vec3((aRand.y-0.5)*18.0 - 6.0, (aRand.z-0.5)*10.0, (aRand.w-0.5)*6.0);

  // staggered assembly: left particles land first (wind blowing in)
  float delay = clamp((target.x + 6.0) / 12.0, 0.0, 1.0) * 0.45 + r*0.15;
  float a = smoothstep(delay, delay + 0.4, uAssemble);
  vec3 pos = mix(origin, target, a);

  // wind on scroll
  float s = smoothstep(r*0.35, 0.65 + r*0.35, uScatter);
  vec3 w = flow(target + vec3(0.0, 0.0, r), uTime);
  pos += w * s * (3.5 + r*4.0);
  pos.y += sin(target.x*1.3 + uTime*0.6 + r*6.28) * s * 0.6;

  pos += idle * a;

  // mouse gust: push particles away along the wind
  vec2 d = pos.xy - uMouse;
  float dist = length(d);
  float m = exp(-dist*dist*2.2) * uMouseForce;
  pos.xy += normalize(d + 1e-4) * m * 0.55;
  pos.x  += m * 0.35;
  pos.z  += m * 0.6;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.6 + aRand.y*0.9) * uPixelRatio * (1.0/ -mv.z) * (1.0 + m*1.5);

  vAlpha = (0.45 + 0.55*a) * (1.0 - s*0.5) * (0.7 + aRand.w*0.3);
  vHue = clamp((target.x + 5.5)/11.0 + (aRand.z-0.5)*0.25 + s*0.2, 0.0, 1.0);
}
`

const frag = /* glsl */ `
precision highp float;
varying float vAlpha;
varying float vHue;
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if(d > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, d);
  vec3 col = vHue < 0.33 ? mix(uC1, uC2, vHue/0.33)
           : vHue < 0.66 ? mix(uC2, uC3, (vHue-0.33)/0.33)
           : mix(uC3, uC4, (vHue-0.66)/0.34);
  gl_FragColor = vec4(col, soft * vAlpha);
}
`

function sampleText(lines: string[], fontFamily: string, density: number) {
  const W = 1400
  const H = 620
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const ctx = cv.getContext('2d', { willReadFrequently: true })!
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const size = 250
  ctx.font = `400 ${size}px ${fontFamily}`
  // fit width
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  const scale = Math.min(1, (W * 0.94) / widest)
  ctx.font = `400 ${size * scale}px ${fontFamily}`
  const lh = size * scale * 0.98
  lines.forEach((l, i) => {
    ctx.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * lh)
  })
  const data = ctx.getImageData(0, 0, W, H).data
  const pts: number[] = []
  for (let y = 0; y < H; y += density) {
    for (let x = 0; x < W; x += density) {
      const jx = x + Math.random() * density
      const jy = y + Math.random() * density
      const i = (Math.floor(jy) * W + Math.floor(jx)) * 4
      if (data[i] > 140) {
        pts.push((jx / W - 0.5) * 11.5, -(jy / H - 0.5) * (11.5 * H) / W, (Math.random() - 0.5) * 0.25)
      }
    }
  }
  return pts
}

export async function initHero(canvas: HTMLCanvasElement, opts: { reducedMotion: boolean }) {
  const isMobile = window.matchMedia('(max-width: 760px)').matches
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })
  const dpr = Math.min(window.devicePixelRatio, 2)
  renderer.setPixelRatio(dpr)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 14)

  try {
    await document.fonts.load('400 100px "Instrument Serif"')
  } catch {}
  const lines = isMobile ? ['Robin', 'Cacarié'] : ['Robin Cacarié']
  const density = isMobile ? 4 : 2.6
  const pts = sampleText(lines, '"Instrument Serif", Georgia, serif', density)
  const count = pts.length / 3

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aTarget', new THREE.Float32BufferAttribute(pts, 3))
  const rand = new Float32Array(count * 4)
  for (let i = 0; i < rand.length; i++) rand[i] = Math.random()
  geo.setAttribute('aRand', new THREE.Float32BufferAttribute(rand, 4))
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100)

  const uniforms = {
    uTime: { value: 0 },
    uAssemble: { value: opts.reducedMotion ? 1 : 0 },
    uScatter: { value: 0 },
    uMouse: { value: new THREE.Vector2(99, 99) },
    uMouseForce: { value: 0 },
    uPixelRatio: { value: dpr },
    uSize: { value: isMobile ? 44 : 46 },
    uC1: { value: new THREE.Color('#ffd27a') },
    uC2: { value: new THREE.Color('#ffaf00') },
    uC3: { value: new THREE.Color('#ff7000') },
    uC4: { value: new THREE.Color('#e10500') },
  }
  const mat = new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geo, mat)
  points.position.y = isMobile ? 2.4 : 0.35
  scene.add(points)

  // ambient dust
  const dustN = isMobile ? 500 : 1400
  const dust = new Float32Array(dustN * 3)
  for (let i = 0; i < dustN; i++) {
    dust[i * 3] = (Math.random() - 0.5) * 30
    dust[i * 3 + 1] = (Math.random() - 0.5) * 16
    dust[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dust, 3))
  const dustMat = new THREE.PointsMaterial({ color: 0xffb36b, size: 0.025, transparent: true, opacity: 0.35, depthWrite: false })
  const dustPts = new THREE.Points(dustGeo, dustMat)
  scene.add(dustPts)

  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // keep the name inside the frame on narrow screens
    const fitW = isMobile ? 7.4 : 12.8
    const vFov = THREE.MathUtils.degToRad(camera.fov)
    const neededDist = fitW / 2 / (Math.tan(vFov / 2) * camera.aspect)
    camera.position.z = Math.max(12.5, neededDist)
    camera.updateProjectionMatrix()
    // on narrow screens, keep the name in the upper-middle band whatever the height
    if (isMobile) points.position.y = 2 * Math.tan(vFov / 2) * camera.position.z * 0.13
  }
  resize()
  window.addEventListener('resize', resize)

  const mouseTarget = new THREE.Vector2(99, 99)
  let forceTarget = 0
  const ndc = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
  const hit = new THREE.Vector3()
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    if (ray.ray.intersectPlane(plane, hit)) mouseTarget.set(hit.x, hit.y)
    forceTarget = 1
  })
  canvas.addEventListener('pointerleave', () => (forceTarget = 0))

  let scrollTarget = 0
  let visible = true
  const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
  io.observe(canvas)

  const clock = new THREE.Clock()
  const tick = () => {
    requestAnimationFrame(tick)
    if (!visible) return
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!opts.reducedMotion) uniforms.uTime.value += dt
    uniforms.uScatter.value += (scrollTarget - uniforms.uScatter.value) * 0.08
    uniforms.uMouse.value.lerp(mouseTarget, 0.12)
    uniforms.uMouseForce.value += (forceTarget - uniforms.uMouseForce.value) * 0.06
    forceTarget *= 0.985
    points.rotation.y = Math.sin(uniforms.uTime.value * 0.15) * 0.06 + (uniforms.uMouse.value.x > 50 ? 0 : uniforms.uMouse.value.x * 0.004)
    dustPts.rotation.y += dt * 0.01
    dustPts.position.x = ((uniforms.uTime.value * 0.25) % 6) - 3
    renderer.render(scene, camera)
  }
  tick()

  return {
    assemble(duration = 2.6) {
      if (opts.reducedMotion) return
      const start = performance.now()
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / (duration * 1000))
        uniforms.uAssemble.value = t
        if (t < 1) requestAnimationFrame(step)
      }
      step()
    },
    setScroll(p: number) {
      scrollTarget = opts.reducedMotion ? 0 : p
    },
    count,
  }
}
