import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * A polished silver serving cloche on a porcelain plate.
 * Scroll (or a click) lifts it; underneath, a small stack of coloured blocks:
 * the "dish" of the day. Pointer moves tilt the whole set gently.
 */
export async function initCloche(canvas: HTMLCanvasElement, opts: { reducedMotion: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  // a soft studio sky: pale blue dome, warm floor, two big softboxes
  const envScene = new THREE.Scene()
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(20, 64, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP;
        void main(){
          float h = vP.y;
          vec3 top = vec3(0.86,0.91,0.98);
          vec3 hor = vec3(0.38,0.47,0.62);
          vec3 flo = vec3(0.16,0.15,0.15);
          vec3 c = h > 0.0 ? mix(hor, top, smoothstep(0.0, 0.55, h)) : mix(hor, flo, smoothstep(0.0, 0.12, -h));
          c *= 1.0 - 0.35 * smoothstep(0.2, 1.0, abs(vP.x) * (1.0 - abs(h)));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  )
  envScene.add(sky)
  const box = (w: number, h: number, pos: [number, number, number], k: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }))
    m.position.set(...pos)
    m.lookAt(0, 0, 0)
    envScene.add(m)
  }
  box(12, 5, [-8, 10, 8], 3.2)
  box(4, 12, [13, 3, 2], 2.4)
  box(3, 9, [-12, 2, -6], 1.6)
  scene.environment = pmrem.fromScene(envScene, 0.04).texture

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  camera.position.set(0, 3.1, 10.5)
  camera.lookAt(0, 0.55, 0)

  const rig = new THREE.Group()
  scene.add(rig)

  // ---------------------------------------------------------------- plate
  const porcelain = new THREE.MeshPhysicalMaterial({ color: 0xf6f3ec, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 })
  const platePts: THREE.Vector2[] = []
  ;[
    [0, 0.0], [1.35, 0.0], [1.42, 0.02], [1.5, 0.07], [1.9, 0.16], [2.25, 0.22], [2.32, 0.24], [2.33, 0.2], [2.2, 0.13], [1.55, 0.03], [0, 0.03],
  ].forEach(([x, y]) => platePts.push(new THREE.Vector2(x, y)))
  const plate = new THREE.Mesh(new THREE.LatheGeometry(platePts, 96), porcelain)
  rig.add(plate)

  // soft contact shadow
  const shadowTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const grd = g.createRadialGradient(128, 128, 10, 128, 128, 128)
    grd.addColorStop(0, 'rgba(20,24,40,0.42)')
    grd.addColorStop(0.55, 'rgba(20,24,40,0.14)')
    grd.addColorStop(1, 'rgba(20,24,40,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  })()
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.01
  rig.add(shadow)

  // ---------------------------------------------------------------- the dish: three rounded blocks
  const dish = new THREE.Group()
  const blockColors = [0xe2462f, 0xf2c14e, 0x7fa8d9]
  const sizes: [number, number, number, number, number][] = [
    // w, h, d, y, rotY
    [0.95, 0.42, 0.95, 0.24, 0.25],
    [0.72, 0.38, 0.72, 0.64, -0.35],
    [0.5, 0.34, 0.5, 1.0, 0.6],
  ]
  sizes.forEach(([w, h, d, y, r], i) => {
    const m = new THREE.Mesh(
      new RoundedBoxGeometry(w, h, d, 6, 0.12),
      new THREE.MeshPhysicalMaterial({ color: blockColors[i], roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    )
    m.position.y = y
    m.rotation.y = r
    dish.add(m)
  })
  rig.add(dish)

  // ---------------------------------------------------------------- cloche
  const silver = new THREE.MeshPhysicalMaterial({ color: 0xf2f4f8, metalness: 1, roughness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.05 })
  const clochePts: THREE.Vector2[] = []
  const R = 1.95
  const H = 1.75
  for (let i = 0; i <= 48; i++) {
    const t = i / 48
    const a = (t * Math.PI) / 2
    // superellipse dome, a bit fuller than a hemisphere
    const x = R * Math.pow(Math.cos(a), 0.78)
    const y = H * Math.pow(Math.sin(a), 0.92)
    clochePts.push(new THREE.Vector2(Math.max(x, 0.0001), y))
  }
  clochePts.reverse()
  const domeGeo = new THREE.LatheGeometry(clochePts, 128)
  const cloche = new THREE.Group()
  const dome = new THREE.Mesh(domeGeo, silver)
  dome.material.side = THREE.DoubleSide
  cloche.add(dome)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.05, 16, 128), silver)
  rim.rotation.x = Math.PI / 2
  cloche.add(rim)
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.16, 32), silver)
  stem.position.y = H + 0.06
  cloche.add(stem)
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 48, 32), silver)
  knob.scale.set(1, 0.75, 1)
  knob.position.y = H + 0.23
  cloche.add(knob)
  cloche.position.y = 0.06
  rig.add(cloche)

  // a little key light for a crisp highlight on the dome
  const key = new THREE.DirectionalLight(0xffffff, 1.2)
  key.position.set(-3, 6, 4)
  scene.add(key)

  // ---------------------------------------------------------------- sizing
  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // keep the set a constant share of the smaller side
    const narrow = w / h < 0.9
    camera.position.set(0, narrow ? 3.0 : 3.3, narrow ? 21 : 11.2)
    camera.lookAt(0, narrow ? 1.7 : 1.55, 0)
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize', resize)

  // ---------------------------------------------------------------- interaction
  const pointer = new THREE.Vector2()
  const tilt = new THREE.Vector2()
  addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
  })

  let scrollLift = 0 // 0..1 from scroll
  let clickLift = 0 // target from click
  let lift = 0
  let hover = 0
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const hitTest = (e: PointerEvent | MouseEvent) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    return ray.intersectObjects([dome, knob, plate, ...dish.children], false).length > 0
  }
  const listeners: ((lifted: boolean) => void)[] = []
  canvas.addEventListener('click', (e) => {
    if (!hitTest(e)) return
    clickLift = clickLift > 0.5 ? 0 : 1
    listeners.forEach((f) => f(clickLift > 0.5))
  })
  canvas.addEventListener('pointermove', (e) => {
    const h = hitTest(e)
    canvas.style.cursor = h ? 'pointer' : ''
    hover = h ? 1 : 0
  })

  let visible = true
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(canvas)

  const clock = new THREE.Clock()
  let hv = 0
  const tick = () => {
    requestAnimationFrame(tick)
    if (!visible) return
    const t = clock.getElapsedTime()
    tilt.lerp(pointer, 0.06)
    hv += (hover - hv) * 0.1
    const target = Math.max(scrollLift, clickLift)
    lift += (target - lift) * (opts.reducedMotion ? 1 : 0.07)

    rig.rotation.y = tilt.x * 0.35 + (opts.reducedMotion ? 0 : Math.sin(t * 0.25) * 0.05)
    rig.rotation.x = tilt.y * 0.08

    // the lift: up, back, and a small tip like a waiter's hand
    const ease = lift * lift * (3 - 2 * lift)
    cloche.position.y = 0.06 + ease * 2.6 + hv * 0.08 * (1 - ease) + (opts.reducedMotion ? 0 : Math.sin(t * 1.6) * 0.015 * (1 - ease))
    cloche.position.z = -ease * 0.9
    cloche.position.x = ease * 0.7
    cloche.rotation.z = -ease * 0.38
    cloche.rotation.x = -ease * 0.22

    dish.rotation.y = t * 0.35 * ease
    dish.scale.setScalar(0.85 + ease * 0.15)
    renderer.render(scene, camera)
  }
  tick()

  return {
    setScroll(p: number) {
      scrollLift = Math.min(1, Math.max(0, p))
    },
    onLift(f: (lifted: boolean) => void) {
      listeners.push(f)
    },
  }
}
