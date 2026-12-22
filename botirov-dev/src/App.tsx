import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ArrowRight, ExternalLink, Github, Globe2, Code2, Layers3, Bot, FileText, Sparkles, X, ChevronUp } from 'lucide-react'
import World from './components/World'
import Intro from './components/Intro'
import Nav from './components/Nav'
import SectionLabel from './components/SectionLabel'
import { copy, type Lang } from './i18n'

const projects = [
  { id: '01', name: 'SCHOOLPAY', type: 'PAYMENT MANAGEMENT SYSTEM', description: { uz: 'Maktab ovqatlanish to‘lovlarini boshqarish uchun ishlab chiqilgan tizim. O‘quvchilar, sinflar, to‘lovlar, qarzdorlik va ma’muriy jarayonlarni boshqarishga yo‘naltirilgan.', en: 'A school meal payment management system designed to manage students, classes, payments, outstanding debts, and administrative operations.' }, tags: ['DASHBOARD', 'MANAGEMENT', 'WEB APP'], visual: 'school' },
  { id: '02', name: 'ZORVIA AI', type: 'AI TELEGRAM BOT', description: { uz: 'Aqlli suhbat tajribasini taqdim etishga mo‘ljallangan AI asosidagi Telegram bot loyihasi.', en: 'An AI-powered Telegram bot project designed to provide an intelligent conversational experience.' }, tags: ['TELEGRAM', 'AI', 'AUTOMATION'], visual: 'ai' },
  { id: '03', name: 'WINTER MAGIC', type: 'CREATIVE DIGITAL EXPERIENCE', description: { uz: 'Interaktiv animatsiya va sehrli qish muhitidan ilhomlangan kreativ raqamli loyiha.', en: 'A creative digital project exploring interactive animation and magical winter-inspired experiences.' }, tags: ['INTERACTION', 'ANIMATION', 'CREATIVE'], visual: 'winter' },
  { id: '04', name: 'BOTIROV.DEV', type: 'PERSONAL DIGITAL BRAND', description: { uz: 'Shaxsiy raqamli brendim va tajribalar, loyihalar hamda rivojlanish yo‘limni namoyish qiluvchi portfolio.', en: 'My personal digital brand and portfolio showcasing projects, experiments, and my development journey.' }, tags: ['PORTFOLIO', 'WEBGL', 'DESIGN'], visual: 'brand' }
]
const skillInfo: Record<string, { group: string; uz: string; en: string }> = {
  HTML5: { group: 'FRONTEND', uz: 'Veb-sahifalar uchun semantik tuzilma yaratish.', en: 'Building semantic structure for web pages.' },
  CSS3: { group: 'FRONTEND', uz: 'Moslashuvchan dizayn, animatsiya va vizual uslublar.', en: 'Responsive layouts, animation, and visual styling.' },
  JavaScript: { group: 'FRONTEND', uz: 'Interaktivlik va brauzer logikasini yaratish.', en: 'Creating interactivity and browser-side logic.' },
  React: { group: 'FRONTEND', uz: 'Komponentlarga asoslangan interfeyslar yaratish.', en: 'Building component-based user interfaces.' },
  Figma: { group: 'DESIGN', uz: 'Interfeyslarni rejalash va dizayn qilish.', en: 'Planning and designing user interfaces.' },
  Canva: { group: 'DESIGN', uz: 'Vizual materiallar va taqdimotlar tayyorlash.', en: 'Creating visual materials and presentations.' },
  Git: { group: 'TOOLS', uz: 'Kod versiyalarini boshqarish.', en: 'Managing code versions.' },
  GitHub: { group: 'TOOLS', uz: 'Kod loyihalarini saqlash va hamkorlik.', en: 'Hosting code projects and collaboration.' },
  Vercel: { group: 'TOOLS', uz: 'Veb-loyihalarni joylashtirish.', en: 'Deploying web projects.' },
  Word: { group: 'PRODUCTIVITY', uz: 'Hujjatlarni tartibli tayyorlash.', en: 'Preparing structured documents.' },
  Excel: { group: 'PRODUCTIVITY', uz: 'Jadval va ma’lumotlar bilan ishlash.', en: 'Working with spreadsheets and data.' }
}
const skills = Object.keys(skillInfo)
const serviceIcons = [Globe2, Layers3, Code2, Bot, FileText]

export default function App() {
  const [lang, setLang] = useState<Lang>('uz')
  const [intro, setIntro] = useState(!sessionStorage.getItem('botirov-intro-seen'))
  const [active, setActive] = useState(0)
  const [selectedSkill, setSelectedSkill] = useState('JavaScript')
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [sound, setSound] = useState(false)
  const [progress, setProgress] = useState(0)
  const reduceMotion = useReducedMotion()
  const t = copy[lang]
  const selected = selectedProject === null ? null : projects[selectedProject]

  const finishIntro = () => { setIntro(false); sessionStorage.setItem('botirov-intro-seen', '1') }
  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'skills', 'services', 'contact']
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(ids.indexOf(entry.target.id)) })
    }, { threshold: 0.35 })
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    const scroll = () => { const max = document.documentElement.scrollHeight - window.innerHeight; setProgress(max > 0 ? window.scrollY / max : 0) }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', scroll) }
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const motionProps = useMemo(() => reduceMotion ? {} : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.7, ease: 'easeOut' as const } }, [reduceMotion])

  return <div className="app-shell">
    <div className="scroll-progress"><span style={{ transform: `scaleX(${progress})` }} /></div>
    <Intro open={intro} onEnter={finishIntro} onSkip={finishIntro} />
    <Nav lang={lang} setLang={setLang} active={active} labels={t.nav} sound={sound} setSound={setSound} />
    <main>
      <section id="home" className="hero section-screen">
        <World />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="availability"><span />{t.available}</div>
          <SectionLabel>{t.eyebrow}</SectionLabel>
          <h1>ABDURASUL<br /><span>BOTIROV</span><i>.</i></h1>
          <div className="hero-bottom">
            <div><p className="hero-headline">{t.headline.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</p><p className="hero-description">{t.intro}</p></div>
            <div className="hero-cta"><a className="button-primary" href="#projects">{t.explore}<ArrowUpRight size={17} /></a><a className="button-ghost" href="#contact">{t.connect}<ArrowRight size={16} /></a></div>
          </div>
        </div>
        <div className="hero-coordinate"><span>40°47' / 72°20'</span><span>INDEPENDENT DIGITAL MIND</span></div>
        <a className="scroll-cue" href="#about"><span>{t.scroll}</span><ArrowDown size={15} /></a>
        <div className="hero-side-index">PORTFOLIO / 2026</div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="about-visual"><div className="identity-orbit"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="identity-core"><span>AB</span><small>IDENTITY<br />NODE / 001</small></div><div className="orbit-point point-a" /><div className="orbit-point point-b" /></div><div className="visual-caption">HUMAN × TECHNOLOGY <span>01—04</span></div></div>
        <motion.div className="about-copy" {...motionProps}>
          <SectionLabel>{t.aboutTag}</SectionLabel><h2>{t.aboutTitle.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</h2>
          <p className="section-body">{t.aboutBody}</p>
          <div className="info-grid">{[[t.location, t.locationV], [t.focus, t.focusV], [t.languages, t.languagesV], [t.goal, t.goalV]].map(([a, b]) => <div className="info-cell" key={a}><span>{a}</span><strong>{b}</strong></div>)}</div>
        </motion.div>
      </section>

      <section id="projects" className="projects-section section-pad">
        <motion.div className="section-heading" {...motionProps}><SectionLabel>{t.projectsTag}</SectionLabel><h2>{t.projectsTitle.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</h2><p>{t.projectNote}</p></motion.div>
        <div className="artifact-grid">{projects.map((p, i) => <motion.button key={p.id} className={`artifact artifact-${p.visual}`} onClick={() => setSelectedProject(i)} {...motionProps}>
          <div className="artifact-top"><span>ARTIFACT / {p.id}</span><ArrowUpRight size={18} /></div>
          <div className="artifact-art">
            {p.visual === 'school' && <><div className="school-ring" /><div className="school-cube">S</div><div className="school-lines" /></>}
            {p.visual === 'ai' && <><div className="ai-halo" /><div className="ai-core"><Sparkles size={34} /></div><div className="ai-orbit" /></>}
            {p.visual === 'winter' && <><div className="winter-star">✳</div><div className="winter-crystal">✧</div><div className="snow-dots">✦　·　✧　·　✦</div></>}
            {p.visual === 'brand' && <><div className="brand-cube">B<span>.</span></div><div className="brand-orbit" /></>}
          </div>
          <div className="artifact-info"><div><span className="artifact-type">{p.type}</span><h3>{p.name}</h3></div><span className="artifact-arrow"><ArrowUpRight /></span></div>
          <div className="artifact-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </motion.button>)}</div>
      </section>

      <section id="skills" className="skills-section section-pad">
        <motion.div className="section-heading" {...motionProps}><SectionLabel>{t.skillsTag}</SectionLabel><h2>{t.skillsTitle.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</h2><p>{t.skillsHint}</p></motion.div>
        <div className="constellation-layout">
          <div className="skill-map">{skills.map((skill, i) => <button key={skill} className={`skill-node node-${i} ${selectedSkill === skill ? 'selected' : ''}`} onClick={() => setSelectedSkill(skill)}><span className="node-pulse" />{skill}</button>)}</div>
          <div className="skill-detail"><span className="detail-number">NODE / {String(skills.indexOf(selectedSkill) + 1).padStart(2, '0')}</span><span className="skill-group">{skillInfo[selectedSkill].group}</span><h3>{selectedSkill}</h3><p>{skillInfo[selectedSkill][lang]}</p><div className="detail-line" /><span className="detail-foot">TECHNOLOGY CONSTELLATION <b>● ACTIVE</b></span></div>
        </div>
      </section>

      <section id="services" className="services-section section-pad">
        <motion.div className="section-heading" {...motionProps}><SectionLabel>{t.servicesTag}</SectionLabel><h2>{t.servicesTitle.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</h2></motion.div>
        <div className="service-list">{t.services.map(([title, desc], i) => { const Icon = serviceIcons[i]; return <motion.a href="https://t.me/Batirovdev" target="_blank" rel="noreferrer" className="service-row" key={title} {...motionProps}><span className="service-index">0{i + 1}</span><span className="service-icon"><Icon size={22} strokeWidth={1.3} /></span><span className="service-copy"><strong>{title}</strong><small>{desc}</small></span><ArrowUpRight className="service-arrow" /></motion.a> })}</div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <World compact />
        <motion.div className="contact-inner" {...motionProps}><SectionLabel>{t.contactTag}</SectionLabel><h2>{t.contactTitle.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</h2><p>{t.contactBody}</p>
          <a className="contact-main" href="https://t.me/Batirovdev" target="_blank" rel="noreferrer"><span>{t.telegram}</span><ArrowUpRight size={22} /></a>
          <div className="social-row"><span>{t.socials}</span><a href="https://t.me/Batirovdev" target="_blank" rel="noreferrer">TELEGRAM <ExternalLink size={13} /></a><a href="https://instagram.com/07_botirov_" target="_blank" rel="noreferrer">INSTAGRAM <ExternalLink size={13} /></a></div>
        </motion.div>
        <footer><a className="footer-brand" href="#home">BOTIROV<span>.DEV</span></a><span>© 2026 ABDURASUL BOTIROV — {t.footer}</span><a href="#home">{t.top} ↑</a></footer>
      </section>
    </main>
    {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()} initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label={t.close}><X /></button><span className="modal-kicker">DIGITAL ARTIFACT / {selected.id}</span><div className={`modal-art modal-${selected.visual}`}><span>{selected.name}</span></div><span className="artifact-type">{selected.type}</span><h2 id="modal-title">{selected.name}</h2><p>{selected.description[lang]}</p><div className="modal-tags">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="modal-foot"><span>{t.status}: <b>{t.preview}</b></span><span>{t.tech}: <b>{selected.tags.join(' / ')}</b></span></div><a className="modal-contact" href="https://t.me/Batirovdev" target="_blank" rel="noreferrer">{t.connect}<ArrowUpRight size={16} /></a></motion.div></div>}
    <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ChevronUp size={18} /></button>
  </div>
}