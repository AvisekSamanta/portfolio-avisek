import Section from './Section'
import { site } from '../data/site'

function Card({ title, description, tags, link, repo }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-soft transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        {link && (
          <a className="text-sm underline" href={link} target="_blank" rel="noreferrer">Live</a>
        )}
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags?.map(t => (
          <span key={t} className="text-xs px-2 py-1 rounded-full border border-slate-200 dark:border-slate-800">{t}</span>
        ))}
      </div>
      {repo && (
        <a className="mt-4 inline-block text-sm underline" href={repo} target="_blank" rel="noreferrer">Source →</a>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" eyebrow="Things I Built">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {site.projects.map(p => (
          <Card key={p.title} {...p} />
        ))}
      </div>
    </Section>
  )
}
