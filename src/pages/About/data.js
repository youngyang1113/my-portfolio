import {
  FiLayout,
  FiGitBranch,
  FiDatabase,
  FiBookOpen,
  FiCode,
  FiCpu,
  FiTrendingUp,
} from 'react-icons/fi'

export const easeOut = [0.22, 1, 0.36, 1]

export const sectionRootVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16, delayChildren: 0.06 },
  },
}

export const sectionBlockVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: easeOut },
  },
}

export const listItemReveal = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: easeOut, delay: i * 0.1 },
  }),
}

/* ── About Hero ── */
export const resumeHref = `${import.meta.env.BASE_URL}resume.pdf`.replace(/\/{2,}/g, '/')

/* ── Facts Cards ── */
export const facts = [
  { icon: '🎓', label: '2027 届 · 公费师范', labelEn: 'Class of 2027 · Public-funded', detail: '计算机科学与技术', detailEn: 'Computer Science' },
  { icon: '📍', label: '西安 · 宁夏', labelEn: "Xi'an · Ningxia", detail: '可到岗 / 可远程', detailEn: 'Onsite / Remote' },
  { icon: '🧑‍🏫', label: '教学实践 420 学时', labelEn: '420 hrs teaching practice', detail: '家教 + 教材编写', detailEn: 'Tutoring + textbook writing' },
  { icon: '📄', label: '简历可下载', labelEn: 'Resume Available', detail: 'PDF / 在线预览', detailEn: 'PDF / Online preview' },
]

/* ── Skill Categories ──
 * 不再用百分比自评，改成写清「在哪里用过」，招聘方更认这个。
 */
export const skillCategories = [
  {
    label: '教学与课程', labelEn: 'Teaching & Curriculum',
    icon: FiBookOpen,
    tags: ['教学设计', '课堂组织', '学情分析', '课件制作', 'Office', 'Photoshop'],
    usage: '420 学时家教、4.3 万字教材编写与校对',
    usageEn: '420 tutoring hours; 43k characters of textbook writing',
  },
  {
    label: '前端与交互', labelEn: 'Frontend & Interaction',
    icon: FiLayout,
    tags: ['React', 'JavaScript', 'Tailwind', 'Vite', 'Framer Motion'],
    usage: '本作品集、直播活动页、化学实验台',
    usageEn: 'This portfolio, a live-event page, the chemistry lab',
  },
  {
    label: '数据与脚本', labelEn: 'Data & Scripts',
    icon: FiDatabase,
    tags: ['Python', 'Pandas', '爬虫', '数据清洗', '可视化'],
    usage: '大创项目采集与清洗 2.3 万条数据',
    usageEn: '23k records collected and cleaned for a provincial project',
  },
  {
    label: '工程与协作', labelEn: 'Engineering & Collaboration',
    icon: FiGitBranch,
    tags: ['Git', 'GitHub Actions', 'GitHub Pages', 'Markdown'],
    usage: '本站的自动构建与版本管理',
    usageEn: 'CI deployment and version control for this site',
  },
]

/* ── Practice Timeline ── */
export const growthTimeline = [
  {
    period: '2023.09',
    title: '进入陕师大', titleEn: 'Started at SNNU',
    place: '陕西师范大学 · 计算机科学与技术（公费师范）', placeEn: 'Shaanxi Normal University · CS (public-funded)',
    line: '系统学 C/C++、数据结构、计算机网络，同时开始接触 Web 开发；确定往信息技术教师方向走。',
    lineEn: 'Studied C/C++, data structures and networking while picking up web development. Settled on becoming an IT teacher.',
  },
  {
    period: '2023.09 — 2026.04',
    title: '家教 420 学时', titleEn: '420 Hours of Tutoring',
    place: '15 名学生 · 多学科', placeEn: '15 students · multiple subjects',
    line: '针对不同学生做个性化方案，累计 420 学时，多名学生单科成绩提升 15–30 分。备课、学情分析、家长沟通整套流程都自己走了一遍。',
    lineEn: 'Personalised plans for 15 students, 420 hours in total; several improved by 15–30 points in one subject. Handled lesson prep, diagnostics and parent communication end to end.',
  },
  {
    period: '2024.06',
    title: '省级大创立项', titleEn: 'Provincial Innovation Project',
    place: '项目负责人', placeEn: 'Project lead',
    line: '负责选题调研和方案落地，用爬虫采集并清洗 2.3 万条数据；兼任公众号负责人，累计原创 18 篇、总浏览量 1.2 万+。',
    lineEn: 'Led research and delivery; collected and cleaned 23k records with a scraper. Also ran the project blog: 18 original posts, 12k+ views.',
  },
  {
    period: '2024.07 — 2024.08',
    title: '政府部门社会实践', titleEn: 'Government Internship',
    place: '累计 120 小时', placeEn: '120 hours',
    line: '整理归档各类公文、资料 300 余份，全程统筹协调基层工作会议 12 场。',
    lineEn: 'Archived 300+ documents and coordinated 12 grassroots meetings.',
  },
  {
    period: '2025.04 — 2026.02',
    title: '参与编写教材', titleEn: 'Textbook Writing',
    place: '跟随导师 · 中小学计算机学科', placeEn: 'With advisor · K-12 CS',
    line: '独立撰写 2 个核心章节，累计 4.3 万字，反复完成内容校对、语句打磨和知识点核验。',
    lineEn: 'Wrote two core chapters (43k characters), with repeated fact-checking and editing.',
  },
  {
    period: '2026 — 至今',
    title: '秋招与毕业设计', titleEn: 'Recruitment & Thesis',
    place: '信息技术教师 · PBL 辅助系统', placeEn: 'IT teacher roles · PBL assistant',
    line: '准备 2027 届教师招聘；毕业设计做基于大语言模型的高中信息技术 PBL 辅助系统。',
    lineEn: 'Preparing for 2027 teacher recruitment; thesis on an LLM-based PBL assistant for high-school IT.',
  },
]

/* ── Vision Items ── */
export const visionItems = [
  { icon: FiBookOpen, text: '教学设计练到能独立上课', textEn: 'Plan and deliver a class independently' },
  { icon: FiCode, text: '把毕设做成能用的系统', textEn: 'Ship the thesis project as a usable system' },
  { icon: FiTrendingUp, text: '用项目反推学习节奏', textEn: 'Let projects drive learning pace' },
]