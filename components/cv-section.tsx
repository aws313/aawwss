"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, Monitor, Sparkles } from 'lucide-react'

const experience = [
  {
    title: 'مصمم جرافيك ومونتير فيديو',
    company: 'شركة الدبوس للتجارة العامة – بغداد',
    points: [
      'تصميم الملف التعريفي للشركة والمواد الترويجية المطبوعة.',
      'إنتاج وتعديل فيديوهات المنتجات وخطوط التوزيع.',
      'توحيد الهوية البصرية عبر المنصات الرقمية والمطبوعة.',
    ],
  },
  {
    title: 'مصمم جرافيك ومونتير فيديو',
    company: 'شركة سيلا للتسويق والإعلان – بغداد',
    points: [
      'تنفيذ هويات بصرية متكاملة لأكثر من 10 علامات تجارية.',
      'تصميم الحملات الإعلانية لمنصات التواصل والمطبوعات.',
      'إنتاج الفيديوهات الإعلانية والموشن جرافيك وتصحيح الألوان.',
    ],
  },
  {
    title: 'مصمم جرافيك ومطبوعات',
    company: 'مطابع شارع المتنبي – بغداد',
    points: [
      'تصميم المجلات والكتيبات والملصقات وتجهيزها للطباعة.',
    ],
  },
  {
    title: 'مصمم جرافيك ومونتير (عمل حر)',
    company: 'ستوديو خاص – بغداد',
    points: [
      'أكثر من 150 مشروعًا: شعارات، هويات، محتوى سوشيال ميديا، وواجهات ويب.',
    ],
  },
  {
    title: 'مونتير فيديو',
    company: 'مختبر الأخوين للإنتاج المرئي – بغداد',
    points: [
      'مونتاج فيديوهات المناسبات والفعاليات مع معالجة الصوت والألوان.',
    ],
  },
]

const skills = [
  'تصميم الشعارات',
  'بناء الهويات البصرية (Branding)',
  'تصميم محتوى السوشيال ميديا',
  'تجهيز ملفات الطباعة والبروفايلات',
  'البروشورات والبنرات الإعلانية',
  'المونتاج الاحترافي',
  'الموشن جرافيك',
  'المؤثرات البصرية (VFX)',
  'تصحيح الألوان (Color Grading)',
  'تصميم واجهات وصفحات الويب',
  'استخدام أدوات الذكاء الاصطناعي',
]

const software = ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe After Effects', 'Adobe InDesign']

const education = [
  'بكالوريوس في تكنولوجيا المعلومات (IT)',
  'دبلوم تقني في الطرق والجسور',
]

const stats = [
  { value: '10+', label: 'سنوات خبرة' },
  { value: '150+', label: 'مشروع منفذ' },
  { value: '5', label: 'جهات عمل' },
]

export function CvSection() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay },
  })

  return (
    <section ref={containerRef} id="cv" className="py-16 px-4">
      {/* Section title */}
      <motion.div className="text-center mb-10" {...fade(0)}>
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">السيرة الذاتية</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">أوس أركان هاشم</h2>
        <p className="mt-3 text-lg md:text-xl text-foreground/90 font-medium">مصمم جرافيك أول ومونتير فيديو</p>
      </motion.div>

      <div className="max-w-5xl mx-auto space-y-5">
        {/* Row 1: summary, stats and education */}
        <div className="grid md:grid-cols-3 gap-5">
          <motion.div {...fade(0.1)} className="glass-panel md:col-span-2 p-7 md:p-9 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">الملخص المهني</h3>
              <p className="text-foreground/90 text-base md:text-lg leading-relaxed">
                مصمم جرافيك ومونتير فيديو بخبرة تزيد على 10 سنوات في بناء الهويات البصرية وتصميم الحملات الإعلانية وإنتاج الفيديو والموشن جرافيك. أحوّل الفكرة التسويقية إلى تصميم واضح يخدم هدف العلامة، مع دقة في الجودة وسرعة في التنفيذ.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-foreground/10">
              {stats.map((st) => (
                <div key={st.label} className="rounded-2xl bg-background/40 px-3 py-4 text-center">
                  <p className="text-3xl md:text-4xl font-bold text-foreground">{st.value}</p>
                  <p className="text-xs md:text-sm text-foreground/75 mt-1">{st.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fade(0.2)} className="glass-panel p-7 flex flex-col">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-foreground mb-5">
              <GraduationCap className="w-5 h-5 text-primary" /> المؤهلات
            </h3>
            <ul className="space-y-3">
              {education.map((e) => (
                <li key={e} className="rounded-xl bg-background/40 px-4 py-3 text-foreground/90 leading-relaxed">{e}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Row 2: experience cards */}
        <motion.div {...fade(0.15)} className="glass-panel p-6 md:p-8">
          <h3 className="flex items-center gap-3 text-2xl font-semibold text-foreground mb-6">
            <Briefcase className="w-6 h-6 text-primary" /> الخبرات العملية
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.08 }}
                className={`rounded-2xl bg-background/35 border border-foreground/10 p-6 ${i === experience.length - 1 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="text-lg md:text-xl font-semibold text-foreground">{job.title}</h4>
                    <p className="text-foreground/75 mt-1">{job.company}</p>
                  </div>
                  <span className="text-primary font-mono text-sm">0{i + 1}</span>
                </div>
                <ul className="space-y-2 text-foreground/90 leading-relaxed list-disc ps-5 marker:text-primary">
                  {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Row 3: skills and software */}
        <div className="grid md:grid-cols-3 gap-5">
          <motion.div {...fade(0.3)} className="glass-panel md:col-span-2 p-7 md:p-9">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-foreground mb-5">
              <Sparkles className="w-5 h-5 text-primary" /> المهارات الفنية
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <span key={s} className="px-4 py-2 rounded-xl text-sm md:text-base border border-foreground/15 bg-background/40 text-foreground">{s}</span>
              ))}
            </div>
            <p className="mt-6 text-foreground/75 leading-relaxed">المهارات الشخصية: إدارة المشاريع المتعددة تحت الضغط، والالتزام بالمواعيد النهائية، والعمل بروح الفريق.</p>
          </motion.div>

          <motion.div {...fade(0.4)} className="glass-panel p-7 md:p-9">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-foreground mb-5">
              <Monitor className="w-5 h-5 text-primary" /> البرامج
            </h3>
            <div className="flex flex-col gap-2.5" dir="ltr">
              {software.map((s) => (
                <span key={s} className="px-4 py-2.5 rounded-xl text-sm md:text-base border border-foreground/15 bg-background/40 text-foreground">{s}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
