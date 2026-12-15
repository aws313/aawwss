"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { TextReveal } from './page-transition'
import { Palette, Clapperboard, Play, Printer, Pipette, Wand2, Globe, BrainCircuit, Video } from 'lucide-react'

const skills: { label: string; icon: typeof Palette }[] = [
  { label: 'هويات بصرية', icon: Palette },
  { label: 'تحرير فيديو', icon: Clapperboard },
  { label: 'موشن جرافيك', icon: Play },
  { label: 'الطباعة', icon: Printer },
  { label: 'تصحيح الألوان', icon: Pipette },
  { label: 'المؤثرات البصرية', icon: Wand2 },
  { label: 'إنشاء صفحات ويب', icon: Globe },
  { label: 'استخدام أدوات الذكاء الاصطناعي', icon: BrainCircuit },
  { label: 'إنشاء الفيديوهات', icon: Video },
]

export function AboutSection() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section 
      ref={containerRef}
      id="about" 
      className="min-h-screen flex items-center py-20 px-4"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mx-auto grid gap-10 items-center">
          {/* Right - Content */}
          <div className="space-y-8">
            <div>
              <motion.p
                className="text-primary text-sm tracking-[0.3em] uppercase mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                عنِّي
              </motion.p>
              <h2 className="font-alex text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
                نبذة
              </h2>
              <motion.div
                className="glass-3d font-alex text-foreground text-lg font-semibold leading-relaxed p-8 md:p-10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p className="text-3xl font-extrabold mb-2">المصمم اوس اركان</p>
                <div className="text-base md:text-lg mt-4 space-y-4 font-semibold">
                  <p>
                    أنا مصمم جرافيك ومعدل فيديوهات شغوف بعملي، أواكب باستمرار كل ما هو جديد في عالم التصميم والتقنيات الرقمية، واضعًا نصب عيني هدفًا واحدًا: <strong>الارتقاء بعلامات الشركات التجارية</strong> عبر ابتكار طرق عرض تناسب طبيعة أعمالها.
                  </p>
                  <p>
                    بفضل خبرة طويلة وإتقان للأعمال الرقمية، أعمل على تقديم حلول بصرية متكاملة تجمع بين الإبداع والدقة. كما أنني أمتلك خبرة في <strong>تصميم صفحات الويب</strong>، وهو مجال توسعت فيه بعد دراستي الأكاديمية، مما أتاح لي الجمع بين الهوية البصرية والتواجد الرقمي للشركات بشكل متكامل.
                  </p>
                  <p>
                    أسعى دائمًا إلى تقديم أعمال احترافية تعكس هوية العلامة التجارية وتمنحها حضورًا مميزًا في السوق، مع الالتزام بأعلى معايير الجودة والابتكار.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <p className="font-alex text-xl font-extrabold text-foreground mb-4">المهارات</p>
              <div className="glass-3d rounded-[2rem] p-5 md:p-7 grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.label}
                    className="glass-3d rounded-2xl p-4 md:p-5 flex flex-col items-center justify-center gap-3 text-center cursor-default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.9 + i * 0.05, duration: 0.4 }}
                  >
                    <skill.icon className="w-7 h-7 md:w-8 md:h-8 text-foreground" />
                    <span className="font-alex font-bold text-sm md:text-base text-foreground leading-snug">{skill.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
