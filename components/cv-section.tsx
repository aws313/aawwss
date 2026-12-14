"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'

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
]

const software = ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe After Effects', 'Adobe InDesign']

const education = [
  'بكالوريوس في تكنولوجيا المعلومات (IT)',
  'دبلوم تقني في الطرق والجسور',
]

export function CvSection() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section ref={containerRef} id="cv" className="min-h-screen py-20 px-4">
      {/* Section title */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">السيرة الذاتية</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-glow-cyan">أوس أركان هاشم</h2>
        <p className="mt-4 text-muted-foreground text-lg">مصمم جرافيك أول ومونتير فيديو</p>
      </motion.div>

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl border border-border/60 p-6 md:p-8"
        >
          <h3 className="text-xl font-semibold text-foreground mb-4">الملخص المهني</h3>
          <p className="text-muted-foreground leading-loose">
            مصمم جرافيك ومونتير فيديو بخبرة تزيد على 10 سنوات في بناء الهويات البصرية وتصميم الحملات الإعلانية وإنتاج الفيديو والموشن جرافيك. أحوّل الفكرة التسويقية إلى تصميم واضح يخدم هدف العلامة، مع دقة في الجودة وسرعة في التنفيذ.
          </p>
        </motion.div>

        {/* Experience timeline */}
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-semibold text-foreground mb-8">
            <Briefcase className="w-6 h-6 text-primary" /> الخبرات العملية
          </h3>
          <div className="relative ps-8 border-s border-primary/30 space-y-10">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
                className="relative"
              >
                <span className="absolute -start-[37px] top-1.5 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_oklch(0.66_0.2_258/0.8)]" />
                <h4 className="text-lg font-semibold text-foreground">{job.title}</h4>
                <p className="text-muted-foreground mb-3">{job.company}</p>
                <ul className="space-y-2 text-muted-foreground leading-relaxed list-disc ps-5 marker:text-primary">
                  {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills and software */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="rounded-2xl border border-border/60 p-6 md:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-5">المهارات الفنية</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-3 py-1.5 rounded-full text-sm border border-primary/30 bg-primary/10 text-foreground">{s}</span>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">المهارات الشخصية: إدارة المشاريع المتعددة تحت الضغط، الالتزام بالمواعيد النهائية، والعمل بروح الفريق.</p>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-border/60 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-foreground mb-5">البرامج</h3>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {software.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full text-sm border border-border text-muted-foreground">{s}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border/60 p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-foreground mb-5">
                <GraduationCap className="w-5 h-5 text-primary" /> المؤهلات العلمية
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {education.map((e) => <li key={e}>• {e}</li>)}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
