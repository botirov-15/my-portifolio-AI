import { useState } from 'react'
import { Menu, X, Volume2, VolumeX } from 'lucide-react'
import type { Lang } from '../i18n'
export default function Nav({ lang, setLang, active, labels, sound, setSound }: { lang: Lang; setLang: (l: Lang) => void; active: number; labels: readonly string[]; sound: boolean; setSound: (v: boolean) => void }) {
  const [open, setOpen] = useState(false)
  const ids = ['home', 'about', 'projects', 'skills', 'services', 'contact']
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }
  return <header className="topbar">
    <button className="wordmark" onClick={() => go('home')} aria-label="BOTIROV.DEV home">B<span>.</span>DEV</button>
    <nav className="desktop-nav" aria-label="Main navigation">{labels.map((label, i) => <button key={label} className={active === i ? 'nav-link active' : 'nav-link'} onClick={() => go(ids[i])}><small>0{i + 1}</small>{label}</button>)}</nav>
    <div className="nav-actions">
      <button className="sound-toggle" onClick={() => setSound(!sound)} aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>{sound ? <Volume2 size={16} /> : <VolumeX size={16} />}</button>
      <button className="lang-toggle" onClick={() => setLang(lang === 'uz' ? 'en' : 'uz')} aria-label="Change language">{lang.toUpperCase()} <span>↗</span></button>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="mobile-nav">{labels.map((label, i) => <button key={label} onClick={() => go(ids[i])}><span>0{i + 1}</span>{label}</button>)}</nav>}
  </header>
}