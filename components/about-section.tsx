"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { TextReveal } from './page-transition'
import { Award, Briefcase, MapPin, Calendar } from 'lucide-react'

const stats = [
  { label: 'سنوات خبرة', value: '10+', icon: Calendar },
  { label: 'المشاريع المكتملة', value: '150+', icon: Briefcase },
]

const skills = [
  'هويات بصرية', 'تحرير فيديو', 'موشن جرافيك',
  'الطباعة', 'تصحيح الألوان', 'المؤثرات البصرية', 'إنشاء صفحات ويب',
  'استخدام أدوات الذكاء الاصطناعي', 'إنشاء الفيديوهات'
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

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card p-4 rounded-xl text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)'
                  }}
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <p className="font-alex text-base font-bold text-foreground mb-4">المهارات</p>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="font-alex font-bold px-4 py-2 rounded-full text-base border border-primary/40 text-foreground hover:bg-primary/10 transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.9 + i * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
