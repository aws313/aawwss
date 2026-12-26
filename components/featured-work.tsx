"use client"

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { posts, tilesFor } from './posts-grid'

type Item = { title: string; kind: string; image: string }
type PostItem = Item & { postId: number }
type VideoItem = Item & { src: string }

// The strongest work, shown right under the hero. Each one opens right here, with no jump down the page.
const featuredPosts: PostItem[] = [
  { title: 'مجموعة رويال', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/10-0.webp', postId: 10 },
  { title: 'أكنان', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/2-0.webp', postId: 2 },
  { title: 'طريق الملك', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/12-0.webp', postId: 12 },
]

const featuredVideos: VideoItem[] = [
  { title: 'فديو شركة الدبوس للتوزيع', kind: 'فديو إعلان', image: '/video/3.jpg', src: '/video/3.mp4' },
  { title: 'فديو مجمع داماك', kind: 'فديو إعلان', image: '/video/1.jpg', src: '/video/1.mp4' },
  { title: 'موشن سياسي', kind: 'موشن جرافيك', image: '/video/7.jpg', src: '/video/7.mp4' },
]

type Open = { type: 'post'; item: PostItem } | { type: 'video'; item: VideoItem } | null

function Card({ item, aspect, delay, onOpen }: { item: Item; aspect: string; delay: number; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="group block w-full text-start rounded-2xl overflow-hidden border border-foreground/15 bg-background/90 backdrop-blur cursor-pointer"
    >
      <div className={`relative ${aspect} overflow-hidden`}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 768px) 320px, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-2 md:p-3">
        <p className="font-bold text-xs md:text-base text-foreground truncate">{item.title}</p>
        <p className="text-[10px] md:text-sm text-foreground/70 truncate">{item.kind}</p>
      </div>
    </motion.button>
  )
}

export function FeaturedWork() {
  const [open, setOpen] = useState<Open>(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Escape closes, and the page does not scroll behind the overlay
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const openPost = open?.type === 'post' ? posts.find((p) => p.id === open.item.postId) : undefined

  return (
    <section id="featured" className="relative z-20 px-4 pt-6 pb-12 space-y-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl md:text-3xl font-bold text-foreground mb-5 text-center">أبرز أعمال تصاميم السوشيال ميديا</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {featuredPosts.map((item, i) => (
            <Card key={item.title} item={item} aspect="aspect-square" delay={0.3 + i * 0.12} onOpen={() => setOpen({ type: 'post', item })} />
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl md:text-3xl font-bold text-foreground mb-5 text-center">أبرز الفيديوهات</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {featuredVideos.map((item, i) => (
            <Card key={item.title} item={item} aspect="aspect-[4/5]" delay={0.6 + i * 0.12} onOpen={() => setOpen({ type: 'video', item })} />
          ))}
        </div>
      </div>

      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="featured-overlay"
              className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between px-5 md:px-8 py-4 border-b border-foreground/10">
                <h3 className="text-xl md:text-2xl font-bold text-foreground truncate">{open.item.title}</h3>
                <button
                  type="button"
                  aria-label="إغلاق"
                  onClick={() => setOpen(null)}
                  className="w-11 h-11 shrink-0 rounded-full border border-foreground/20 bg-background/70 text-foreground text-2xl leading-none flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              {open.type === 'post' && openPost && (
                <div className="flex-1 overflow-y-auto p-3 md:p-6">
                  <div className="grid grid-cols-2 gap-3 md:gap-5 max-w-4xl mx-auto">
                    {tilesFor(openPost).map((src, i) => (
                      <motion.div
                        key={src}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        className="relative aspect-square rounded-xl overflow-hidden border border-foreground/15"
                      >
                        <Image src={src} alt={open.item.title} fill sizes="50vw" className="object-cover" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {open.type === 'video' && (
                <div className="flex-1 flex items-center justify-center p-3 md:p-6 min-h-0">
                  <video
                    key={open.item.src}
                    src={open.item.src}
                    poster={open.item.image}
                    controls
                    autoPlay
                    playsInline
                    className="max-w-full max-h-full rounded-xl bg-black"
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  )
}
