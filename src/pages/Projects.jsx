import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa'
import ScrollReveal from '../components/ScrollReveal'
import { useI18n } from '../i18n/I18nContext'
import { useTheme } from '../context/ThemeContext'

const Projects = () => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const { t } = useI18n()
  const { theme } = useTheme()
  const isZh = t.lang !== 'en'

  const projects = [
    {
      id: 1,
      title: isZh ? 'AI 化学虚拟实验室' : 'AI Chemistry Virtual Lab',
      description: isZh
        ? '给化学课做的演示工具：把试剂拖进反应池，实时出现气泡、沉淀等反应现象，教师端可以记录每组操作、下发任务。用来讲“反应现象”比放视频更好控场。'
        : 'A classroom demo for chemistry: drag reagents into the beaker, get real-time bubbles and precipitates, while the teacher console records each group and assigns tasks.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
      category: 'teaching',
      technologies: ['HTML', 'CSS', 'JavaScript', 'AI'],
      highlights: isZh
        ? ['真实课堂演示场景', '教师端记录 + 任务模式', '纯前端，机房电脑可直接打开']
        : ['Built for real classroom demos', 'Teacher console with task mode', 'Runs offline in a school lab'],
      github: 'https://github.com/youngyang1113/ChemistryLab',
      demo: 'https://youngyang1113.github.io/ChemistryLab/',
      featured: true
    },
    {
      id: 2,
      title: isZh ? '家教辅导平台' : 'Tutor Platform',
      description: isZh
        ? '把家教流程搬到线上：学生按科目和薄弱点找老师、约课、课后留作业。来自 420 学时家教里反复遇到的排课和进度记录问题。'
        : 'An online tutoring workflow: students find tutors by subject and weak spots, book sessions, and track homework. Based on pain points from 420 hours of tutoring.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop',
      category: 'teaching',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      highlights: isZh
        ? ['师生匹配 + 排课', '课时与作业记录', '接口已通，页面还在补']
        : ['Tutor matching and scheduling', 'Session and homework records', 'API done, UI in progress'],
      github: 'https://github.com/youngyang1113/tutor_platform',
      demo: '',
      status: isZh ? '进行中' : 'In progress',
      featured: true
    },
    {
      id: 3,
      title: 'Official Live Page',
      description: isZh
        ? '一个官方直播活动页，负责响应式布局、倒计时和开播状态切换。练的是“把设计稿还原到手机上也不塌”的基本功。'
        : 'An official live-event page: responsive layout, countdown, and live-state switching. A frontend fundamentals exercise in shipping a design to mobile.',
      image: `${import.meta.env.BASE_URL}official-live-page.png`,
      fallbackImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      category: 'frontend',
      technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
      highlights: isZh
        ? ['移动端优先的响应式布局', '开播状态与倒计时逻辑', 'GitHub Pages 自动部署']
        : ['Mobile-first responsive layout', 'Live-state and countdown logic', 'Auto-deployed on GitHub Pages'],
      github: 'https://github.com/youngyang1113/official-live-page',
      demo: 'https://youngyang1113.github.io/official-live-page/',
      featured: true
    },
  ]

  const categories = [
    { key: 'all', label: t.projects.all },
    { key: 'teaching', label: t.projects.teaching },
    { key: 'frontend', label: t.projects.frontend },
  ]

  const filteredProjects = projects.filter(project => {
    const matchesCategory = filter === 'all' || project.category === filter
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const cardBg = theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-sm'
  const cardText = theme === 'dark' ? '' : 'text-gray-800'
  const mutedText = theme === 'dark' ? 'text-gray-400' : 'text-gray-500'

  return (
    <div className="min-h-screen pt-20 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t.projects.title}</span>
          </h1>
          <p className={`text-lg md:text-xl ${mutedText}`}>{t.projects.subtitle}</p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat.key} onClick={() => setFilter(cat.key)}
                aria-pressed={filter === cat.key}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  filter === cat.key ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : theme === 'dark' ? 'bg-white/5 text-gray-400 hover:bg-white/10'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}>{cat.label}</button>
            ))}
          </div>
          <div className="relative">
            <FaSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} aria-hidden />
            <label htmlFor="project-search" className="sr-only">{t.projects.search}</label>
            <input id="project-search" type="search" placeholder={t.projects.search} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:border-primary transition-colors w-64 ${
                theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
          </div>
        </div>

        <motion.div className="grid md:grid-cols-2 gap-8" layout>
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const primaryHref = project.demo || project.github
              return (
              <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <ScrollReveal>
                  <motion.article className={`group relative ${cardBg} border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/15 transition-all duration-300`}
                    whileHover={{ y: -5 }}>
                    <a href={primaryHref} target="_blank" rel="noopener noreferrer"
                      className="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`${project.title} — ${project.demo ? t.projects.clickDemo : t.projects.clickRepo}`} />

                    <div className="absolute top-4 right-4 z-20 flex gap-2">
                      {project.featured && (
                        <div className="px-3 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-sm font-semibold text-white">{t.projects.featured}</div>
                      )}
                      {project.status && (
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${theme === 'dark' ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>{project.status}</div>
                      )}
                    </div>

                    <div className="screenshot-frame h-48 overflow-hidden relative">
                      <img src={project.image} alt={`${project.title} 界面截图`} loading="lazy" decoding="async"
                        onError={(e) => { if (project.fallbackImage && e.currentTarget.src !== project.fallbackImage) e.currentTarget.src = project.fallbackImage }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="px-4 py-2 bg-black/60 rounded-full text-sm text-white backdrop-blur-sm">
                          {project.demo ? t.projects.clickDemo : t.projects.clickRepo}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className={`text-xl font-bold mb-2 ${cardText}`}>{project.title}</h3>
                      <p className={`mb-4 text-base leading-relaxed ${mutedText}`}>{project.description}</p>
                      <ul className={`mb-4 space-y-1.5 text-sm ${mutedText}`}>
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="text-primary" aria-hidden>·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary">{tech}</span>
                        ))}
                      </div>
                      <div className="relative z-20 flex items-center space-x-4">
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          className={`flex items-center space-x-2 ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'} transition-colors`}>
                          <FaGithub aria-hidden /><span>{t.projects.source}</span>
                        </a>
                        {project.demo && (
                          <a href={project.demo} target="_blank" rel="noopener noreferrer"
                            className={`flex items-center space-x-2 ${theme === 'dark' ? 'text-gray-400 hover:text-primary' : 'text-gray-500 hover:text-primary'} transition-colors`}>
                            <FaExternalLinkAlt aria-hidden /><span>{t.projects.demo}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </ScrollReveal>
              </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className={`text-2xl ${mutedText}`}>{t.projects.empty}</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Projects