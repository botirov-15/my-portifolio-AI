import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Aperture } from 'lucide-react'
export default function Intro({ open, onEnter, onSkip }: { open: boolean; onEnter: () => void; onSkip: () => void }) {
  return <AnimatePresence>{open && <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }} transition={{ duration: 0.9 }}>
    <div className="intro-grid" />
    <motion.div className="intro-orb" animate={{ scale: [0.86, 1.08, 0.96], rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}><Aperture size={54} strokeWidth={0.7} /></motion.div>
    <motion.div className="intro-copy" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45 }}>
      <div className="micro-label">A DIGITAL UNIVERSE / 001</div>
      <div className="intro-brand">BOTIROV<span>.DEV</span></div>
      <div className="intro-sub">BEYOND THE SCREEN</div>
      <button className="enter-button" onClick={onEnter}>ENTER THE EXPERIENCE <ArrowUpRight size={16} /></button>
    </motion.div>
    <button className="skip-button" onClick={onSkip}>SKIP INTRO <span>↗</span></button>
    <div className="intro-index">UZ / 2026 <span>—</span> INTERACTIVE PORTFOLIO</div>
  </motion.div>}</AnimatePresence>
}