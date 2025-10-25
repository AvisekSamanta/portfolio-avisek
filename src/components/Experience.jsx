import Section from './Section'
import { site } from '../data/site'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" eyebrow="Where I Worked">
      <ol className="relative border-s border-slate-200 dark:border-slate-800">
        {site.experience.map((job, i) => (
          <li key={i} className="ms-6 py-6">
            <span className="absolute -start-1.5 mt-2 h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <h3 className="font-semibold">{job.role} • {job.company}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{job.period}</p>
            <ul className="mt-2 list-disc ms-5 text-sm space-y-1">
              {job.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
