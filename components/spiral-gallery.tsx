"use client"

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { motion, useInView, AnimatePresence, useAnimation, useMotionValue, useSpring } from 'framer-motion'

// Visual identity projects
const identityProjects = [
  { id: 1, title: 'شعار', category: 'صيدلية  ', color: '#3b82f6', image: '/images/1.webp' },
  { id: 2, title: 'شعار', category: 'شركة أثاث ', color: '#e8eefc', image: '/images/2.webp' },
  { id: 3, title: 'شعار', category: 'طب وعناية', color: '#1e3a8a', image: '/images/3.webp' },
  { id: 4, title: 'شعار', category: 'شركة مظلات ', color: '#3b82f6', image: '/images/4.webp' },
  { id: 5, title: 'شعار', category: ' شركة حقائب', color: '#e8eefc', image: '/images/5.webp' },
  { id: 6, title: 'شعار', category: 'سفر وسياحة ', color: '#1e3a8a', image: '/images/6.webp' },
  { id: 7, title: 'شعار', category: 'شركة صوتيات ', color: '#3b82f6', image: '/images/7.webp' },
  { id: 8, title: 'شعار', category: 'الطاقة المتجددة', color: '#e8eefc', image: '/images/8.webp' },
  { id: 9, title: 'شعار', category: 'شركة أبراج', color: '#1e3a8a', image: '/images/9.webp' },
  { id: 10, title: 'شعار', category: 'أدوات احتياطية', color: '#3b82f6', image: '/images/10.webp' },
  { id: 11, title: 'شعار ', category: 'شركة تعليمية', color: '#e8eefc', image: '/images/11.webp' },
  { id: 12, title: 'شعار', category: 'شركة عقارية', color: '#1e3a8a', image: '/images/12.webp' },
]


// Position of the tapped logo, relative to the viewport centre, and its scale
type Origin = { dx: number; dy: number; scale: number }

const originProps = (o: Origin) => ({ x: o.dx, y: o.dy, scale: o.scale, opacity: 0.6, rotate: -8 })
const openProps = { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }

// Cylinder carousel styles: cards sit on a ring that turns backward.
// Hovering the ring pauses it so a logo can be inspected.
const gridStyles = `
  .identity-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    width: 100%;
    max-width: 340px;
    margin: 0 auto;
    perspective: 1400px;
  }
  .identity-sway {
    animation: identity-sway 7s ease-in-out infinite;
    transform-style: preserve-3d;
  }
  @keyframes identity-sway {
    0%, 100% { transform: rotateY(-5deg) rotateX(2deg) translateY(0); }
    50% { transform: rotateY(5deg) rotateX(-2deg) translateY(-6px); }
  }
  .identity-tile {
    position: relative;
    aspect-ratio: 1 / 1;
    border-radius: 1.4rem;
    cursor: pointer;
    transform-style: preserve-3d;
    background: linear-gradient(150deg, oklch(0.34 0.07 265 / 0.6) 0%, oklch(0.2 0.06 265 / 0.75) 100%);
    border: 1px solid oklch(0.95 0.01 85 / 0.22);
    box-shadow: 0 30px 50px -22px oklch(0.08 0.05 265 / 0.95), inset 0 1px 0 oklch(1 0 0 / 0.18);
  }
  .identity-tile-inner {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    overflow: hidden;
    transform: translateZ(28px);
  }
  @media (prefers-reduced-motion: reduce) {
    .identity-sway { animation: none; }
  }
`

function IdentityTile({
  project,
  index,
  isInView,
  onOpen,
}: {
  project: typeof identityProjects[0]
  index: number
  isInView: boolean
  onOpen: (id: number, el: HTMLElement) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sy = useSpring(ry, { stiffness: 200, damping: 18 })

  const onMove = (e: { clientX: number; clientY: number }) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ry.set(x * 22)
    rx.set(-y * 22)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    // Falls from above and bounces into its grid cell
    <motion.div
      initial={{ y: -900, opacity: 0, rotateZ: -6 }}
      animate={isInView ? { y: 0, opacity: 1, rotateZ: 0 } : {}}
      transition={{ type: 'spring', stiffness: 150, damping: 11, mass: 1.4, delay: 0.1 + index * 0.08 }}
    >
      {/* Idle sway so the glass never looks still */}
      <div className="identity-sway" style={{ animationDelay: `${(index * 0.7) % 5}s` }}>
        <motion.div
          ref={ref}
          className="identity-tile"
          style={{ rotateX: sx, rotateY: sy }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onClick={() => ref.current && onOpen(project.id, ref.current)}
        >
          <div className="identity-tile-inner">
            {project.image && (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(min-width: 768px) 260px, 33vw"
                className="object-contain p-3 md:p-5"
              />
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function GlowTitle({ isInView }: { isInView: boolean }) {
  const loop = (delay: number) => ({
    initial: { strokeDashoffset: 400, opacity: 0 },
    animate: isInView ? { strokeDashoffset: 0, opacity: 1 } : {},
    strokeDasharray: 400,
    transition: { duration: 2.4, ease: 'easeInOut' as const, delay, repeat: Infinity, repeatDelay: 1.4 },
    vectorEffect: 'non-scaling-stroke' as const,
    fill: 'none',
    stroke: 'oklch(0.97 0.012 85)',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    style: { filter: 'drop-shadow(0 0 4px oklch(0.97 0.012 85 / 0.9)) drop-shadow(0 0 12px oklch(0.8 0.05 265 / 0.9))' },
  })

  return (
    <div className="relative flex flex-col items-center justify-center text-center gap-8 py-10 px-6">
      {/* Loop 1: wraps around the name */}
      <div className="relative px-12 py-6">
        <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <motion.rect x="2" y="2" width="96" height="96" rx="10" ry="10" {...loop(0.4)} />
        </svg>
        <h3 className="font-alex text-6xl md:text-8xl font-extrabold text-foreground leading-none">Aws</h3>
      </div>

      {/* Loop 2: wraps around the job title */}
      <div className="relative px-8 py-4">
        <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <motion.rect x="2" y="2" width="96" height="96" rx="12" ry="12" {...loop(2.9)} />
        </svg>
        <p className="font-alex text-lg md:text-2xl font-bold text-foreground tracking-wide">Senior Graphic Design and Video Editor</p>
      </div>
    </div>
  )
}

export function SpiralGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [origin, setOrigin] = useState<Origin | null>(null)
  const [swapDir, setSwapDir] = useState<1 | -1>(1)
  const cardControls = useAnimation()
  const pendingOpen = useRef(false)
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const selected = identityProjects.find(p => p.id === selectedId) ?? null
  const selectedIndex = selected ? identityProjects.findIndex(p => p.id === selected.id) : -1
  const prevProject = selected ? identityProjects[(selectedIndex - 1 + identityProjects.length) % identityProjects.length] : null
  const nextProject = selected ? identityProjects[(selectedIndex + 1) % identityProjects.length] : null

  // Open the expanded view growing out of the tapped logo
  const openFrom = (id: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    const target = window.innerWidth >= 768 ? 340 : 240
    pendingOpen.current = true
    setSwapDir(1)
    setOrigin({
      dx: r.left + r.width / 2 - window.innerWidth / 2,
      dy: r.top + r.height / 2 - window.innerHeight / 2,
      scale: r.width / target,
    })
    setSelectedId(id)
  }

  // Animate back to the tapped logo, then unmount the overlay
  const closeModal = async () => {
    if (selectedId === null) return
    if (origin) {
      await cardControls.start({ ...originProps(origin), transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } })
    }
    setSelectedId(null)
  }

  // Switch to a neighbouring logo while the overlay stays open
  const goTo = (id: number, dir: 1 | -1) => {
    setSwapDir(dir)
    setSelectedId(id)
  }

  // When the overlay mounts from a tap, start the card at the logo's position
  useEffect(() => {
    if (selectedId === null || !origin || !pendingOpen.current) return
    pendingOpen.current = false
    cardControls.set(originProps(origin))
    cardControls.start({ ...openProps, transition: { type: 'spring', stiffness: 170, damping: 22 } })
  }, [selectedId, origin, cardControls])

  // Escape closes, and the page does not scroll behind the overlay
  useEffect(() => {
    if (selectedId === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
    // closeModal is recreated per render; the listener only needs the current selection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId])

  return (
    <section
      id="identities"
      className="font-alex min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden"
      ref={containerRef}
    >
      <style>{gridStyles}</style>

      {/* Section title */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-alex text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground">
          الشعارات
        </h2>
      </motion.div>

      <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10">
        <div className="flex-1 flex justify-center">
          <GlowTitle isInView={isInView} />
        </div>

        {/* Logo grid on the side, Instagram style */}
        <div className="w-full lg:w-[340px] shrink-0 flex justify-center">
          <div className="identity-grid w-full px-2">
            {identityProjects.map((project, index) => (
              <IdentityTile
                key={project.id}
                project={project}
                index={index}
                isInView={isInView}
                onOpen={openFrom}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Expanded view: grows out of the tapped logo. Rendered in a portal so that
          page-level transforms cannot shift the fixed overlay away from the viewport. */}
      {mounted && createPortal(<AnimatePresence>
        {selected && (
          <motion.div
            key="identity-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeModal}
          >
            <button
              type="button"
              aria-label="إغلاق"
              onClick={(e) => { e.stopPropagation(); closeModal() }}
              className="fixed top-5 end-5 z-10 w-11 h-11 rounded-full border border-white/20 bg-background/70 text-foreground text-2xl leading-none flex items-center justify-center"
            >
              ×
            </button>

            <div
              className="relative w-60 h-60 md:w-[340px] md:h-[340px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Expanded logo card */}
              <motion.div
                className="absolute inset-0 rounded-3xl overflow-hidden bg-background"
                style={{
                  border: `2px solid ${selected.color}99`,
                  boxShadow: `0 0 60px ${selected.color}60, 0 0 120px ${selected.color}25`,
                }}
                animate={cardControls}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selected.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, x: swapDir * 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -swapDir * 60 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <Image
                      src={selected.image}
                      alt={selected.title}
                      fill
                      sizes="340px"
                      className="object-contain p-8"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Caption and neighbours sit below the card */}
              <motion.div
                className="absolute top-full mt-8 inset-x-0 flex flex-col items-center gap-5"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">{selected.title}</p>
                  <p className="text-sm text-muted-foreground">{selected.category}</p>
                </div>

                <div className="flex items-center gap-4">
                  {[prevProject, nextProject].map((p, i) =>
                    p ? (
                      <motion.button
                        key={p.id}
                        type="button"
                        aria-label={`عرض ${p.category}`}
                        onClick={(e) => { e.stopPropagation(); goTo(p.id, i === 0 ? -1 : 1) }}
                        whileHover={{ scale: 1.08, opacity: 1 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative w-16 h-16 md:w-24 md:h-24 rounded-xl overflow-hidden bg-background/60 opacity-70"
                        style={{ border: `2px solid ${p.color}66` }}
                      >
                        <Image src={p.image} alt={p.title} fill sizes="96px" className="object-contain p-2" />
                      </motion.button>
                    ) : null
                  )}
                </div>
              </motion.div>
            </div>

            <p className="fixed bottom-6 text-muted-foreground text-xs">انقر خارج الشعار أو اضغط Esc للإغلاق</p>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  )
}
