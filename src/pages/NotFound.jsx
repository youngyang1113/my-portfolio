import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft } from 'react-icons/fa'
import { useI18n } from '../i18n/I18nContext'
import { useTheme } from '../context/ThemeContext'

export default function NotFound() {
  const { t } = useI18n()
  const { theme } = useTheme()
  const mutedText = theme === 'dark' ? 'text-gray-400' : 'text-gray-500'

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <p className="bg-gradient-to-r from-primary to-secondary bg-clip-text font-mono text-6xl font-bold text-transparent md:text-8xl">
          404
        </p>
        <h1 className={`mt-6 text-2xl font-semibold md:text-3xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t.notFound.title}
        </h1>
        <p className={`mx-auto mt-3 max-w-md text-sm leading-relaxed ${mutedText}`}>{t.notFound.hint}</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-lg hover:shadow-primary/30"
        >
          <FaArrowLeft />
          {t.notFound.back}
        </Link>
      </motion.div>
    </div>
  )
}