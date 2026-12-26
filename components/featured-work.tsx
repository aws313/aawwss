"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'

type Item = { title: string; kind: string; image: string; href: string }

// The strongest work, shown right under the hero so the first screen has work in it
const featuredPosts: Item[] = [
  { title: 'مجموعة رويال', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/10-0.webp', href: '#posts' },
  { title: 'أكنان', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/2-0.webp', href: '#posts' },
  { title: 'طريق الملك', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/12-0.webp', href: '#posts' },
]

const featuredVideos: Item[] = [
  { title: 'فديو شركة الدبوس للتوزيع', kind: 'فديو إعلان', image: '/video/3.jpg', href: '#videos' },
  { title: 'فديو مجمع داماك', kind: 'فديو إعلان', image: '/video/1.jpg', href: '#videos' },
  { title: 'موشن سياسي', kind: 'موشن جرافيك', image: '/video/7.jpg', href: '#videos' },
]

function Strip({ title, items, cols, aspect, delay }: {
  title: string
  items: Item[]
  cols: string
  aspect: string
  delay: number
}) {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-xl md:text-3xl font-bold text-foreground mb-5 text-center">{title}</h2>
      <div className={`grid ${cols} gap-3 md:gap-6`}>
        {items.map((item, i) => (
          <motion.a
            key={item.title}
            href={item.href}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: delay + i * 0.12 }}
            className="group block rounded-2xl overflow-hidden border border-foreground/15 bg-background/90 backdrop-blur"
          >
            <div className={`relative ${aspect} overflow-hidden`}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 480px, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-2 md:p-3">
              <p className="font-bold text-xs md:text-base text-foreground truncate">{item.title}</p>
              <p className="text-[10px] md:text-sm text-foreground/70 truncate">{item.kind}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  )
}

export function FeaturedWork() {
  return (
    <section id="featured" className="relative z-20 px-4 pt-6 pb-12 space-y-10">
      <Strip title="أبرز أعمال تصاميم السوشيال ميديا" items={featuredPosts} cols="grid-cols-3" aspect="aspect-square" delay={0.3} />
      <Strip title="أبرز الفيديوهات" items={featuredVideos} cols="grid-cols-3" aspect="aspect-[4/5]" delay={0.6} />
    </section>
  )
}
