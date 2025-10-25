import Section from './Section'
import { site } from '../data/site'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" eyebrow="What I Use">
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {site.skills.map(skill => (
          <li key={skill} className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  )
}
