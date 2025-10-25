import { motion } from 'framer-motion'
import Section from './Section'
import { site } from '../data/site'

export default function Hero() {
  return (
    <Section id="home">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Hi, I’m <span className="gradient-text">{site.name}</span>.<br />
            {site.role}
          </motion.h1>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-prose">
            {site.bio}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {site.socials.map(s => (
              <a
                key={s.href}
                href={s.href}
                target="_blank" rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:shadow-soft text-sm"
              >
                {s.label}
              </a>
            ))}
            <a href="#projects" className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm">
              View Projects
            </a>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-400/20 via-fuchsia-400/20 to-rose-400/20 border border-slate-200 dark:border-slate-800"
        >
          {/* Avatar image: put your image at public/avatar.jpg or change site.avatar in src/data/site.js */}
          <img
            src={site.avatar}
            alt={`${site.name} avatar`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </Section>
  )
}
