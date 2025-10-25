import Section from './Section'
import { site } from '../data/site'

export default function Education() {
  if (!site.education?.length) return null
  return (
    <Section id="education" title="Education" eyebrow="What I Studied">
      <div className="space-y-6">
        {site.education.map((ed, idx) => (
          <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <h3 className="font-semibold">{ed.degree}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{ed.school}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{ed.period}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
