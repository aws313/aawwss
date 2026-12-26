"use client"

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import Image from 'next/image'

const posts = [
  { id: 1, title: 'MDOOR', likes: 2341, comments: 89, color: '#3b82f6', size: 'large', image: '/images/15.webp' },
  { id: 2, title: 'أكنان', likes: 1876, comments: 56, color: '#e8eefc', size: 'medium', image: '/images/16.webp' },
  { id: 3, title: 'البشير للطاقة الشمسية', likes: 3102, comments: 124, color: '#1e3a8a', size: 'medium', image: '/images/17.webp' },
  { id: 4, title: 'شركة البلداوي', likes: 4521, comments: 201, color: '#3b82f6', size: 'large', image: '/images/18.webp' },
  { id: 5, title: 'أبراج دار العمران', likes: 1543, comments: 67, color: '#e8eefc', size: 'small', image: '/images/19.webp' },
  { id: 6, title: 'صيدلية فينكس', likes: 2189, comments: 92, color: '#1e3a8a', size: 'small', image: '/images/20.webp' },
  { id: 7, title: 'مملكة الهيبة للسفر والسياحة', likes: 3678, comments: 156, color: '#3b82f6', size: 'medium', image: '/images/21.webp' },
  { id: 8, title: 'مجموعة المنار للبرمجيات', likes: 2901, comments: 111, color: '#e8eefc', size: 'large', image: '/images/22.webp' },
  { id: 9, title: 'شركة الشرق الأوسط', likes: 1987, comments: 78, color: '#1e3a8a', size: 'small', image: '/images/23.webp' },
  { id: 10, title: 'مجموعة رويال', likes: 4102, comments: 189, color: '#3b82f6', size: 'medium', image: '/images/24.webp' },
  { id: 11, title: 'شركة مربع السفر', likes: 2567, comments: 98, color: '#e8eefc', size: 'small', image: '/images/25.webp' },
  { id: 12, title: 'طريق الملك', likes: 5234, comments: 234, color: '#1e3a8a', size: 'large', image: '/images/26.webp' },
]

// Each company image is a 3x3 collage; the nine tiles are cut into /images/posts/{id}-{0..8}.webp
// Tiles taken off the site for a company (by tile number). 11: the airplane and handshake posts.
const hiddenTiles: Record<number, number[]> = { 11: [1, 2] }
const tilesFor = (post: typeof posts[0]) =>
  Array.from({ length: 9 }, (_, n) => n)
    .filter((n) => !(hiddenTiles[post.id] ?? []).includes(n))
    .map((n) => `/images/posts/${post.id}-${n}.webp`)

const boxStyles = `
  .company-box {
    transform-style: preserve-3d;
    background: linear-gradient(150deg, oklch(0.34 0.07 265 / 0.6) 0%, oklch(0.2 0.06 265 / 0.75) 100%);
    border: 1px solid oklch(0.95 0.01 85 / 0.22);
    box-shadow: 0 34px 60px -26px oklch(0.08 0.05 265 / 0.95), inset 0 1px 0 oklch(1 0 0 / 0.16);
  }
`

// One company as a 3D glass box. It tilts toward the cursor; a click opens its posts.
function CompanyBox({ post, index, isInView, onOpen }: {
  post: typeof posts[0]
  index: number
  isInView: boolean
  onOpen: (post: typeof posts[0]) => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sy = useSpring(ry, { stiffness: 200, damping: 18 })
  const tiles = tilesFor(post)

  const onMove = (e: { clientX: number; clientY: number }) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ry.set(x * 18)
    rx.set(-y * 18)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.08 }}
    >
      <motion.button
        ref={ref}
        type="button"
        onClick={() => onOpen(post)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: sx, rotateY: sy }}
        className="company-box group w-full rounded-[1.6rem] p-3 md:p-4 text-start cursor-pointer"
      >
        <div className="relative aspect-square rounded-2xl overflow-hidden" style={{ transform: 'translateZ(30px)' }}>
          <Image
            src={tiles[0]}
            alt={post.title.trim()}
            fill
            sizes="(min-width: 1024px) 30vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="mt-3 px-1" style={{ transform: 'translateZ(40px)' }}>
          <p className="font-bold text-lg md:text-xl text-foreground truncate">{post.title.trim()}</p>
          <p className="text-sm text-foreground/75">{tiles.length} تصاميم</p>
        </div>
      </motion.button>
    </motion.div>
  )
}

export function PostsGrid() {
  const [selected, setSelected] = useState<typeof posts[0] | null>(null)
  const [showAll, setShowAll] = useState(false)
  const visiblePosts = showAll ? posts : posts.slice(0, 8)
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Escape closes, and the page does not scroll behind the overlay
  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [selected])

  return (
    <section ref={containerRef} id="posts" className="py-16 px-4">
      <style>{boxStyles}</style>

      {/* Section title */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">المعرض</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-glow-magenta">
          تصاميم البوستات
        </h2>
      </motion.div>

      {/* One 3D box per company */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8" style={{ perspective: 1400 }}>
        {visiblePosts.map((post, i) => (
          <CompanyBox key={post.id} post={post} index={i} isInView={isInView} onOpen={setSelected} />
        ))}
      </div>

      {/* The first 8 companies show; the rest open with this button */}
      {!showAll && posts.length > 8 && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="px-8 py-3 rounded-full border border-foreground/25 bg-background/60 text-foreground font-bold hover:bg-foreground/10 transition-colors"
          >
            عرض المزيد
          </button>
        </div>
      )}

      {/* A company's posts, two per row, filling the screen */}
      {mounted && createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              key="company-overlay"
              className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between px-5 md:px-8 py-4 border-b border-foreground/10">
                <h3 className="text-xl md:text-2xl font-bold text-foreground">{selected.title.trim()}</h3>
                <button
                  type="button"
                  aria-label="إغلاق"
                  onClick={() => setSelected(null)}
                  className="w-11 h-11 rounded-full border border-foreground/20 bg-background/70 text-foreground text-2xl leading-none flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 md:p-6">
                <div className="grid grid-cols-2 gap-3 md:gap-5 max-w-4xl mx-auto">
                  {tilesFor(selected).map((src, i) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, y: 24, rotateX: 10 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="relative aspect-square rounded-xl overflow-hidden border"
                      style={{ borderColor: `${selected.color}66` }}
                    >
                      <Image src={src} alt={selected.title.trim()} fill sizes="50vw" className="object-cover" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  )
}
