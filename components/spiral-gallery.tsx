"use client"

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { motion, useInView, AnimatePresence, useAnimation, useMotionValue, useSpring } from 'framer-motion'

// Finished visual identity projects (brand guideline overviews)
const identityProjects = [
  { id: 1, title: 'عيادة د. حسن', category: 'الأمراض الجلدية والتجميل', color: '#00B8D9', image: '/images/identities/dr-hassan.webp' },
  { id: 2, title: 'بريم', category: 'تجارة الأثاث المنزلي', color: '#D6BA78', image: '/images/identities/breem.webp' },
  { id: 3, title: 'صيدلية فينيكس', category: 'صيدلية', color: '#0AD6E3', image: '/images/identities/phoenix.webp' },
  { id: 4, title: 'مملكة الهيبة', category: 'السفر والسياحة', color: '#4820C3', image: '/images/identities/aheba.webp' },
  { id: 5, title: 'هدى شيك', category: 'حقائب نسائية', color: '#A94699', image: '/images/identities/huda-chic.webp' },
  { id: 6, title: 'الإخلاص', category: 'المظلات الثابتة والمتحركة', color: '#F6A032', image: '/images/identities/al-ikhlas.webp' },
  { id: 7, title: 'أبراج دار العمران', category: 'تسويق الأبراج السكنية', color: '#0C9DB3', image: '/images/identities/dar-al-omran.webp' },
  { id: 8, title: 'البشير', category: 'الطاقة الشمسية', color: '#8CC83C', image: '/images/identities/al-basheer.webp' },
  { id: 9, title: 'أمجد الساعدي', category: 'صوتيات السيارات', color: '#F6B921', image: '/images/identities/amjad-al-saadi.webp' },
  { id: 10, title: 'أكنان', category: 'البناء والتطوير العقاري', color: '#DC0507', image: '/images/identities/aknan.webp' },
  { id: 11, title: 'مركز ازدهار', category: 'الدورات والتدريب', color: '#5279BD', image: '/images/identities/izdihar.webp' },
  { id: 12, title: 'العامر', category: 'الأدوات الاحتياطية', color: '#D6A630', image: '/images/identities/alamer.webp' },
]

// The overview images are 1920 x 1452
const SHEET_RATIO = 1920 / 1452

// Width of the expanded view: fits the screen with room for the caption below
const expandedWidth = () =>
  Math.min(window.innerWidth * 0.92, 1200, (window.innerHeight - 260) * SHEET_RATIO)


// Position of the tapped logo, relative to the viewport centre, and its scale
type Origin = { dx: number; dy: number; scale: number }

const originProps = (o: Origin) => ({ x: o.dx, y: o.dy, scale: o.scale, opacity: 0.6, rotate: -8 })
const openProps = { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }

// Cylinder carousel styles: cards sit on a ring that turns backward.
// Each tile holds one finished identity; a tap opens it larger.
const gridStyles = `
  .identity-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    width: 100%;
    max-width: 1100px;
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
  @media (min-width: 900px) {
    .identity-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
  }
  .identity-tile {
    position: relative;
    aspect-ratio: 1920 / 1452;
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
    ry.set(x * 8)
    rx.set(-y * 8)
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
                alt={`الهوية البصرية لـ ${project.title}`}
                fill
                sizes="(min-width: 900px) 360px, 50vw"
                className="object-cover"
              />
            )}
          </div>
        </motion.div>
        <div className="mt-3 text-center">
          <p className="text-sm md:text-base font-semibold text-foreground">{project.title}</p>
          <p className="text-xs text-muted-foreground">{project.category}</p>
        </div>
      </div>
    </motion.div>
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
    const target = expandedWidth()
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
          الهويات البصرية المنجزة
        </h2>
      </motion.div>

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center gap-10">
        {/* Logo grid on the side, Instagram style */}
        <div className="w-full flex justify-center">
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
              className="relative"
              style={{
                width: 'min(92vw, 1200px, calc((100vh - 260px) * 1.3223))',
                aspectRatio: '1920 / 1452',
              }}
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
                      alt={`الهوية البصرية لـ ${selected.title}`}
                      fill
                      sizes="(min-width: 1300px) 1200px, 92vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Caption and neighbours sit below the card */}
              <motion.div
                className="absolute top-full mt-4 inset-x-0 flex flex-col items-center gap-3"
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
                        aria-label={`عرض هوية ${p.title}`}
                        onClick={(e) => { e.stopPropagation(); goTo(p.id, i === 0 ? -1 : 1) }}
                        whileHover={{ scale: 1.08, opacity: 1 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative w-20 h-[60px] md:w-28 md:h-[85px] rounded-xl overflow-hidden bg-background/60 opacity-70"
                        style={{ border: `2px solid ${p.color}66` }}
                      >
                        <Image src={p.image} alt={`الهوية البصرية لـ ${p.title}`} fill sizes="112px" className="object-cover" />
                      </motion.button>
                    ) : null
                  )}
                </div>
              </motion.div>
            </div>

            <p className="fixed bottom-6 text-muted-foreground text-xs">انقر خارج الصورة أو اضغط Esc للإغلاق</p>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  )
}
