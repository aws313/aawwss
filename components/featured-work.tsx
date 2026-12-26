"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'

// Three of the strongest social media designs, shown right under the hero so the first screen has work in it
const featured = [
  { title: 'مجموعة رويال', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/10-0.webp', href: '#posts' },
  { title: 'أكنان', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/2-0.webp', href: '#posts' },
  { title: 'طريق الملك', kind: 'تصاميم سوشيال ميديا', image: '/images/posts/12-0.webp', href: '#posts' },
]

export function FeaturedWork() {
  return (
    <section id="featured" className="relative z-20 px-4 pt-6 pb-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl md:text-3xl font-bold text-foreground mb-5 text-center">أبرز أعمال تصاميم السوشيال ميديا</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {featured.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
              className="group block rounded-2xl overflow-hidden border border-foreground/15 bg-background/90 backdrop-blur"
            >
              <div className="relative aspect-square overflow-hidden">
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
