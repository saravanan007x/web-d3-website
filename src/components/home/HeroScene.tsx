import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

/** An abstract system sculpture. It does not depict a client product or interface. */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      return // The HTML/CSS fallback remains visible when WebGL is unavailable.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.5
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    mount.appendChild(renderer.domElement)
    mount.dataset.webgl = 'ready'
    mount.parentElement?.classList.add('is-webgl')

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100)
    const cameraBase = new THREE.Vector3(8, 6.8, 9)
    camera.position.copy(cameraBase)
    camera.lookAt(0, 0, 0)
    scene.add(new THREE.AmbientLight(0xb7caff, 2.2))
    const key = new THREE.DirectionalLight(0xffffff, 3.5)
    key.position.set(-4, 10, 8)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = -7
    key.shadow.camera.right = 7
    key.shadow.camera.top = 7
    key.shadow.camera.bottom = -7
    key.shadow.bias = -0.0005
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x3f78ff, 2.8)
    rim.position.set(5, 5, -6)
    scene.add(rim)

    const graphite = new THREE.MeshStandardMaterial({ color: 0x20304d, roughness: 0.55, metalness: 0.35 })
    const midnight = new THREE.MeshStandardMaterial({ color: 0x14233b, roughness: 0.65, metalness: 0.23 })
    const slate = new THREE.MeshStandardMaterial({ color: 0x344869, roughness: 0.52, metalness: 0.3 })
    const blue = new THREE.MeshStandardMaterial({ color: 0x2458e5, roughness: 0.42, metalness: 0.18 })
    const blueLight = new THREE.MeshStandardMaterial({ color: 0x4e7bf1, roughness: 0.45, metalness: 0.16 })
    const pale = new THREE.MeshStandardMaterial({ color: 0xaec4ee, roughness: 0.62, metalness: 0.06 })
    const amber = new THREE.MeshStandardMaterial({ color: 0xffa000, roughness: 0.5, metalness: 0.1 })
    const group = new THREE.Group()
    scene.add(group)

    function block(width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material, edge?: number, radius = 0.045) {
      const geometry = new RoundedBoxGeometry(width, height, depth, 2, radius)
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(x, y, z)
      mesh.castShadow = true
      mesh.receiveShadow = true
      group.add(mesh)
      if (edge) {
        const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 22), new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: 0.58 }))
        outline.position.copy(mesh.position)
        group.add(outline)
      }
      return mesh
    }
    function path(points: [number, number, number][], color: number, radius = 0.018) {
      const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, radius, 5, false), new THREE.MeshBasicMaterial({ color }))
      mesh.castShadow = true
      group.add(mesh)
    }
    function dot(x: number, y: number, z: number, material: THREE.Material, radius = 0.065) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material)
      mesh.position.set(x, y, z)
      mesh.castShadow = true
      group.add(mesh)
    }

    // A grounded architectural base makes the modules read as one connected system.
    block(7.4, 0.17, 4.55, 0, -1.05, 0, midnight, 0x385078, 0.045)
    block(7.05, 0.035, 4.2, 0, -0.945, 0, graphite, undefined, 0.015)
    for (let i = -3; i <= 3; i++) {
      block(0.012, 0.015, 3.8, i, -0.918, 0, slate, undefined, 0.001)
    }
    for (let i = -2; i <= 2; i++) {
      block(6.7, 0.015, 0.012, 0, -0.918, i * 0.8, slate, undefined, 0.001)
    }

    // The raised core represents the business workflow, with connected capability modules.
    block(2.55, 1.25, 2.2, 0, -0.2, 0, graphite, 0x6282bd, 0.085)
    block(2.34, 0.075, 2.0, 0, 0.46, 0, blue, 0x9bb5ff, 0.026)
    block(1.65, 0.12, 1.3, 0, 0.59, 0, midnight, 0x5d7cbb, 0.035)
    block(1.17, 0.10, 0.83, 0, 0.71, 0, blueLight, 0xbed0ff, 0.03)
    block(0.66, 0.08, 0.38, 0, 0.81, 0, pale, undefined, 0.025)
    for (const x of [-0.86, 0.86]) {
      block(0.08, 0.49, 0.08, x, 0.76, 0, blue, undefined, 0.018)
      dot(x, 1.04, 0, amber, 0.074)
    }
    // Suspended layers give the central system a clear vertical hierarchy.
    for (const x of [-0.63, 0.63]) {
      block(0.055, 0.55, 0.055, x, 1.15, -0.42, blueLight, undefined, 0.012)
    }
    block(1.94, 0.12, 1.55, 0, 1.46, -0.42, blue, 0x9bb7ff, 0.028)
    block(1.35, 0.07, 0.94, 0, 1.57, -0.42, midnight, 0x7898d8, 0.015)
    for (const x of [-0.4, 0, 0.4]) block(0.21, 0.035, 0.52, x, 1.62, -0.42, x === 0 ? amber : pale, undefined, 0.01)

    block(1.7, 0.59, 1.56, -2.45, -0.59, 0.35, slate, 0x7994c3, 0.05)
    block(1.48, 0.07, 1.35, -2.45, -0.25, 0.35, pale, 0xb5caff, 0.02)
    for (let i = 0; i < 3; i++) block(0.2, 0.12 + i * 0.07, 0.6, -2.89 + i * 0.42, -0.14 + i * 0.035, 0.37, i === 2 ? blue : blueLight, undefined, 0.02)

    block(1.68, 0.7, 1.58, 2.46, -0.54, -0.28, slate, 0x7994c3, 0.05)
    block(1.45, 0.06, 1.36, 2.46, -0.15, -0.28, midnight, 0x6283ba, 0.02)
    for (let i = 0; i < 3; i++) block(0.23, 0.05, 0.9 - i * 0.15, 1.99 + i * 0.42, -0.09, -0.25, i === 1 ? amber : blueLight, undefined, 0.015)

    // Deliberate signal paths connect modules without implying a completed UI.
    path([[-1.59, -0.15, 0.25], [-1.35, -0.15, 0.25], [-1.35, 0.06, 0.25], [-1.24, 0.06, 0.25]], 0xffa000, 0.025)
    path([[1.23, 0.08, -0.35], [1.42, 0.08, -0.35], [1.42, -0.02, -0.35], [1.62, -0.02, -0.35]], 0x8db2ff, 0.023)
    dot(-1.35, 0.06, 0.25, amber, 0.07)
    dot(1.42, 0.08, -0.35, pale, 0.06)
    for (const [x, z] of [[-3.35, -1.55], [-2.8, -1.55], [2.9, 1.48], [3.35, 1.48]] as [number, number][]) dot(x, -0.85, z, amber, 0.05)

    const size = () => {
      const width = Math.max(mount.clientWidth, 1)
      const height = Math.max(mount.clientHeight, 1)
      const aspect = width / height
      const halfHeight = aspect < 0.9 ? 5.45 : aspect < 1.15 ? 4.65 : 3.8
      camera.left = -halfHeight * aspect
      camera.right = halfHeight * aspect
      camera.top = halfHeight
      camera.bottom = -halfHeight
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      renderer.render(scene, camera)
    }
    const observer = new ResizeObserver(size)
    observer.observe(mount)
    size()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === 'touch') return
      const rect = mount.getBoundingClientRect()
      const dx = (event.clientX - rect.left) / rect.width - 0.5
      const dy = (event.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        camera.position.set(cameraBase.x + dx * 0.35, cameraBase.y - dy * 0.24, cameraBase.z - dx * 0.25)
        camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
      })
    }
    mount.addEventListener('pointermove', onPointerMove)

    return () => {
      cancelAnimationFrame(frame)
      mount.removeEventListener('pointermove', onPointerMove)
      observer.disconnect()
      group.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach(material => material.dispose())
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
      delete mount.dataset.webgl
      mount.parentElement?.classList.remove('is-webgl')
    }
  }, [])

  return <div className="hero-scene" role="img" aria-label="Three-dimensional abstract model of connected business software modules">
    <div className="hero-scene-fallback" aria-hidden="true"><span /><span /><span /></div>
    <div className="hero-scene-canvas" ref={mountRef} aria-hidden="true" />
    <div className="hero-scene-top" aria-hidden="true"><span className="scene-accent" /> AN ENGINEERED APPROACH <span>01 / 03</span></div>
    <div className="hero-scene-bottom" aria-hidden="true"><span><b>01</b> DISCOVER</span><span><b>02</b> DESIGN</span><span><b>03</b> DELIVER</span></div>
  </div>
}
