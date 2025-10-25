import Section from './Section'
import { site } from '../data/site'

export default function About() {
  return (
    <Section id="about" title="About" eyebrow="Who I Am">
      <div className="prose dark:prose-invert max-w-none">
        <p>
          {site.bio} I build performant UIs with React, Vite, and Tailwind, and craft SAPUI5/Fiori experiences for enterprise apps.
        </p>
        <p>
          Outside of code, I enjoy tinkering with hardware, design systems, and improving developer experience.
        </p>
      </div>
    </Section>
  )
}
