import ReactDOM from 'react-dom/client'
import { StrictMode, useState, useLayoutEffect, useRef, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, ScrollControls, useScroll, Environment } from '@react-three/drei'
import gsap from 'gsap'
import './index.css'

/* ─────────────────────────────────
   Helpers
───────────────────────────────── */
const isMobile = () => window.innerWidth <= 768

/* ─────────────────────────────────
   Art Gallery GLB
───────────────────────────────── */
function ArtGallery() {
  const { scene } = useGLTF('./Model/art_gallery.glb')
  return <primitive object={scene} />
}
useGLTF.preload('./Model/art_gallery.glb')

/* ─────────────────────────────────
   GSAP scroll-driven camera rig
   10 waypoints covering all walls
   + both corners
───────────────────────────────── */
function CameraRig() {
  const camera = useThree(s => s.camera)
  const scroll = useScroll()
  const tl     = useRef()

  useLayoutEffect(() => {
    tl.current = gsap.timeline({ paused: true })
    const t = tl.current

    // ── Stop 1
    t.to(camera.position, { duration: 2, x: -14.332, y: 1.6, z: -0.108 }, 0)
    t.to(camera.rotation, { duration: 2, x: -0.0576, y: -1.5768, z: 0 }, '<')

    // ── Stop 2
    t.to(camera.position, { duration: 2, x: -14.298, y: 1.6, z: -5.882 })
    t.to(camera.rotation, { duration: 2, x: -0.0576, y: -1.5768, z: 0 }, '<')

    // ── Stop 3
    t.to(camera.position, { duration: 2, x: -12.234, y: 1.6, z: -13.817 })
    t.to(camera.rotation, { duration: 2, x: -0.0468, y: -2.358, z: 0 }, '<')

    // ── Stop 4
    t.to(camera.position, { duration: 2, x: -9.173, y: 1.6, z: -8.948 })
    t.to(camera.rotation, { duration: 2, x: -0.0432, y: -2.1924, z: 0 }, '<')

    // ── Stop 5
    t.to(camera.position, { duration: 2, x: -1.055, y: 1.6, z: -9.664 })
    t.to(camera.rotation, { duration: 2, x: -0.1602, y: -0.0108, z: 0 }, '<')

    // ── Stop 6
    t.to(camera.position, { duration: 2, x: 5.084, y: 1.6, z: -9.598 })
    t.to(camera.rotation, { duration: 2, x: -0.1602, y: -0.0108, z: 0 }, '<')

    // ── Stop 7
    t.to(camera.position, { duration: 2, x: 9.43, y: 1.6, z: -9.551 })
    t.to(camera.rotation, { duration: 2, x: -0.1602, y: -0.0108, z: 0 }, '<')

    // ── Stop 8
    t.to(camera.position, { duration: 2, x: 16.991, y: 1.454, z: -13.674 })
    t.to(camera.rotation, { duration: 2, x: -0.0378, y: -3.9654, z: 0 }, '<')

    // ── Stop 9
    t.to(camera.position, { duration: 2, x: 13.18, y: 1.454, z: -4.928 })
    t.to(camera.rotation, { duration: 2, x: 0.0306, y: -1.5606, z: 0 }, '<')

    // ── Stop 10
    t.to(camera.position, { duration: 2, x: 13.285, y: 1.454, z: 5.415 })
    t.to(camera.rotation, { duration: 2, x: 0.0306, y: -1.5606, z: 0 }, '<')

    // ── Stop 11
    t.to(camera.position, { duration: 2, x: 14.443, y: 1.454, z: 11.705 })
    t.to(camera.rotation, { duration: 2, x: -0.0918, y: -5.5116, z: 0 }, '<')

    // ── Stop 12
    t.to(camera.position, { duration: 2, x: 10.742, y: 1.454, z: 11.857 })
    t.to(camera.rotation, { duration: 2, x: -0.027, y: -6.0246, z: 0 }, '<')

    // ── Stop 13
    t.to(camera.position, { duration: 2, x: 12.617, y: 1.454, z: 11.854 })
    t.to(camera.rotation, { duration: 2, x: -0.0414, y: -9.423, z: 0 }, '<')

    // ── Stop 14
    t.to(camera.position, { duration: 2, x: 4.107, y: 1.454, z: 10.455 })
    t.to(camera.rotation, { duration: 2, x: -0.0414, y: -9.423, z: 0 }, '<')

    // ── Stop 15
    t.to(camera.position, { duration: 2, x: -2.846, y: 1.454, z: 10.468 })
    t.to(camera.rotation, { duration: 2, x: -0.0414, y: -9.423, z: 0 }, '<')

    // ── Stop 16
    t.to(camera.position, { duration: 2, x: -5.905, y: 1.454, z: 12.374 })
    t.to(camera.rotation, { duration: 2, x: -0.0288, y: -12.2166, z: 0 }, '<')

    // ── Stop 17
    t.to(camera.position, { duration: 2, x: -10.805, y: 1.454, z: 12.145 })
    t.to(camera.rotation, { duration: 2, x: -0.0342, y: -13.3164, z: 0 }, '<')

    // ── Stop 18
    t.to(camera.position, { duration: 2, x: -6.906, y: 1.454, z: 1.271 })
    t.to(camera.rotation, { duration: 2, x: -0.1026, y: -12.6756, z: 0 }, '<')

    // ── Stop 19
    t.to(camera.position, { duration: 2, x: -5.303, y: 1.454, z: -2.662 })
    t.to(camera.rotation, { duration: 2, x: 0.0126, y: -12.9024, z: 0 }, '<')

    // ── Stop 20
    t.to(camera.position, { duration: 2, x: 2.673, y: 1.454, z: -5.533 })
    t.to(camera.rotation, { duration: 2, x: 0.0324, y: -13.6782, z: 0 }, '<')

    // ── Stop 21
    t.to(camera.position, { duration: 2, x: 5.688, y: 1.454, z: -6.668 })
    t.to(camera.rotation, { duration: 2, x: 0.0252, y: -13.9158, z: 0 }, '<')

    // ── Stop 22
    t.to(camera.position, { duration: 2, x: 9.761, y: 1.454, z: 0.884 })
    t.to(camera.rotation, { duration: 2, x: -0.045, y: -15.7122, z: 0 }, '<')

    // ── Stop 23
    t.to(camera.position, { duration: 2, x: -0.908, y: 1.454, z: 5.886 })
    t.to(camera.rotation, { duration: 2, x: -0.0522, y: -17.109, z: 0 }, '<')

    // ── Stop 24
    t.to(camera.position, { duration: 2, x: -3.042, y: 1.454, z: 6.286 })
    t.to(camera.rotation, { duration: 2, x: 0.0396, y: -16.821, z: 0 }, '<')

    // ── Stop 25
    t.to(camera.position, { duration: 2, x: -1.462, y: 1.454, z: 1.768 })
    t.to(camera.rotation, { duration: 2, x: -0.0558, y: -19.71, z: 0 }, '<')
  }, [])

  useFrame(() => {
    if (tl.current) {
      tl.current.seek(scroll.offset * tl.current.duration())
    }
  })

  return null
}

/* ─────────────────────────────────
   Loading screen
───────────────────────────────── */
function Loader() {
  return (
    <div className="loader">
      <div className="loader-ring" />
      <p className="loader-text">Loading Gallery…</p>
    </div>
  )
}

/* ─────────────────────────────────
   Scroll hint  (mouse / swipe)
───────────────────────────────── */
function ScrollHint() {
  const mobile = isMobile()
  return (
    <div className="scroll-hint">
      {mobile ? (
        <div className="swipe-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 3l3-3 3 3M12 0v12M4 14l-1 5h18l-1-5"/>
          </svg>
        </div>
      ) : (
        <div className="scroll-hint-mouse">
          <div className="scroll-hint-wheel" />
        </div>
      )}
      <p>{mobile ? 'Swipe to explore' : 'Scroll to explore'}</p>
    </div>
  )
}

/* ─────────────────────────────────
   Main
───────────────────────────────── */
function Gallery() {
  const [ready,   setReady]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const mobile = isMobile()

  const markScrolled = () => { if (!scrolled) setScrolled(true) }

  return (
    <div
      className="portfolio-root"
      onWheel={markScrolled}
      onTouchMove={markScrolled}
    >
      {!ready && <Loader />}
      {ready && !scrolled && <ScrollHint />}

      <Canvas
        camera={{
          fov:      mobile ? 80 : 60,
          near:     0.05,
          far:      500,
          position: [0, 1.6, 9],
        }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, mobile ? 1.5 : 2]}   /* limit pixel-ratio on mobile */
        onCreated={() => setReady(true)}
      >
        <Suspense fallback={null}>

          {/* ── Softer, gallery-style lighting ── */}
          <ambientLight intensity={0.35} />
          <directionalLight
            position={[3, 6, 4]}
            intensity={0.7}
            castShadow
          />
          <directionalLight
            position={[-4, 5, -3]}
            intensity={0.4}
          />
          {/* Soft fill from below to avoid pitch-black shadows */}
          <hemisphereLight
            skyColor="#e8e0d5"
            groundColor="#1a1510"
            intensity={0.5}
          />

          {/* Neutral environment – no blown-out reflections */}
          <Environment preset="lobby" />

          <ArtGallery />

          {/* 10 pages = 10 scroll stops */}
          <ScrollControls pages={25} damping={0.3}>
            <CameraRig />
          </ScrollControls>

        </Suspense>
      </Canvas>
    </div>
  )
}

const root = ReactDOM.createRoot(document.querySelector('#root'))
root.render(
  <StrictMode>
    <Gallery />
  </StrictMode>
)