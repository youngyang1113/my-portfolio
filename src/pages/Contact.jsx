import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaEnvelope, FaWeixin } from 'react-icons/fa'
import ScrollReveal from '../components/ScrollReveal'
import GuestbookComments from '../components/GuestbookComments'
import { useI18n } from '../i18n/I18nContext'
import { useTheme } from '../context/ThemeContext'
import './Contact.css'

const ease = [0.22, 1, 0.36, 1]

export default function Contact() {
  const [showWechat, setShowWechat] = useState(false)
  const { t } = useI18n()
  const { theme } = useTheme()

  const mutedText = theme === 'dark' ? 'text-gray-400' : 'text-gray-500'

  const channels = [
    { icon: FaEnvelope, label: 'Email', value: 'yyb1113@outlook.com', href: 'mailto:yyb1113@outlook.com' },
    { icon: FaGithub, label: 'GitHub', value: 'youngyang1113', href: 'https://github.com/youngyang1113' },
    { icon: FaWeixin, label: '微信', value: 'yb1113y', onClick: () => setShowWechat((prev) => !prev) },
  ]

  return (
    <div className="contact-page min-h-screen px-5 pb-32 pt-24 md:px-8 md:pt-28">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center md:mb-14">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }}>
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.28em] text-sky-400/90">{t.contact.eyebrow}</p>
            <h1 className={`mb-4 text-4xl font-semibold tracking-tight md:text-5xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{t.contact.title}</h1>
            <p className={`mx-auto max-w-lg text-base leading-relaxed md:text-lg ${mutedText}`}>{t.contact.subtitle}</p>
          </motion.div>
        </header>

        <ScrollReveal className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {channels.map((c) => {
              const Icon = c.icon
              return c.href ? (
                <motion.a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={`${c.label}: ${c.value}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-200 ${
                    theme === 'dark' ? 'border-white/10 bg-white/[0.04] text-gray-300 hover:border-sky-500/40 hover:text-white hover:shadow-lg hover:shadow-sky-500/10'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-sky-500/40 hover:text-sky-600 hover:shadow-lg hover:shadow-sky-500/10 shadow-sm'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}>
                  <Icon className="text-sky-400/90" size={18} aria-hidden />
                  <span className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>{c.label}</span>
                  <span className={`font-medium ${theme === 'dark' ? 'text-white/90' : 'text-gray-800'}`}>{c.value}</span>
                </motion.a>
              ) : (
                <motion.button key={c.label} type="button" onClick={c.onClick} aria-label={`${c.label}: ${c.value}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-200 ${
                    theme === 'dark' ? 'border-white/10 bg-white/[0.04] text-gray-300 hover:border-sky-500/40 hover:text-white hover:shadow-lg hover:shadow-sky-500/10'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-sky-500/40 hover:text-sky-600 hover:shadow-lg hover:shadow-sky-500/10 shadow-sm'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}>
                  <Icon className="text-sky-400/90" size={18} aria-hidden />
                  <span className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>{c.label}</span>
                  <span className={`font-medium ${theme === 'dark' ? 'text-white/90' : 'text-gray-800'}`}>{c.value}</span>
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {showWechat && (
              <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }} transition={{ duration: 0.25, ease }}
                className={`mx-auto mt-6 w-fit rounded-2xl border p-4 backdrop-blur-md ${
                  theme === 'dark' ? 'border-white/10 bg-white/[0.05]' : 'border-gray-200 bg-white shadow-md'
                }`}>
                <p className={`mb-3 text-center text-sm ${mutedText}`}>{t.contact.wechatScan}</p>
                <img src={`${import.meta.env.BASE_URL}wechatcode.jpg`} alt="WeChat QR" className="mx-auto h-48 w-48 rounded-lg object-contain" />
                <p className={`mt-3 text-center text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>WeChat: yb1113y</p>
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollReveal>

        <ScrollReveal>
          <section className="guestbook-panel" aria-labelledby="guestbook-heading">
            <motion.div className="guestbook-panel__inner" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
              <motion.div className={`guestbook-panel__glow ${theme === 'light' ? 'guestbook-panel__glow--light' : ''}`} aria-hidden />
              <div className="guestbook-panel__header">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    theme === 'dark' ? 'bg-gradient-to-br from-sky-400/20 to-sky-600/20 border-sky-500/20'
                    : 'bg-sky-50 border-sky-200'
                  }`}>
                    <svg className={`w-5 h-5 ${theme === 'dark' ? 'text-sky-400' : 'text-sky-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h2 id="guestbook-heading" className={`text-xl font-semibold md:text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{t.contact.writeTitle}</h2>
                    <p className={`mt-0.5 text-sm ${mutedText}`}>{t.contact.writeSubtitle}</p>
                  </div>
                </div>
                <p className={`text-sm leading-relaxed ${mutedText}`}>{t.contact.writeHint}</p>
              </div>
              <GuestbookComments className="guestbook-panel__comments" />
            </motion.div>
          </section>
        </ScrollReveal>

        <div className={`mt-10 flex items-center justify-center gap-2 text-xs ${mutedText}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>{t.contact.storageNote}</span>
          <code className={`rounded-md px-2 py-1 font-mono ${theme === 'dark' ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>data/messages.json</code>
          <span>{t.contact.storagePermanent}</span>
        </div>
      </div>
    </div>
  )
}
