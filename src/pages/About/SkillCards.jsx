import { motion } from 'framer-motion'
import { easeOut, skillCategories } from './data'
import Section from './Section'
import { useI18n } from '../../i18n/I18nContext'
import { useTheme } from '../../context/ThemeContext'

export default function SkillCards() {
  const { t, lang } = useI18n()
  const { theme } = useTheme()

  return (
    <Section id="skills" eyebrow={t.about.skillsEyebrow} title={t.about.skillsTitle} subtitle={t.about.skillsSubtitle}>
      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: easeOut, delay: i * 0.1 }}
            whileHover={{ y: -3, transition: { duration: 0.22 } }}
            className={`group relative overflow-hidden rounded-2xl border p-6 transition-all ${
              theme === 'dark'
                ? 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
                : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'
            }`}
          >
            {/* Header */}
            <div className="mb-4 flex items-center gap-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                theme === 'dark' ? 'bg-white/[0.06] text-zinc-400' : 'bg-gray-100 text-gray-500'
              }`}>
                <cat.icon size={18} aria-hidden />
              </div>
              <h3 className={`text-sm font-semibold ${theme === 'dark' ? 'text-zinc-200' : 'text-gray-800'}`}>
                {lang === 'en' ? cat.labelEn : cat.label}
              </h3>
            </div>

            {/* Tag Cloud */}
            <div className="flex flex-wrap gap-2">
              {cat.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    theme === 'dark'
                      ? 'bg-white/[0.05] text-zinc-400 group-hover:bg-white/[0.08]'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 使用场景：比自评百分比更可信 */}
            <p className={`mt-5 border-t pt-4 text-xs leading-relaxed ${
              theme === 'dark' ? 'border-white/[0.06] text-zinc-500' : 'border-gray-100 text-gray-500'
            }`}>
              {lang === 'en' ? cat.usageEn : cat.usage}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}