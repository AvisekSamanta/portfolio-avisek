import Section from './Section'
import { site } from '../data/site'

export default function Contact() {
  return (
    <Section id="contact" title="Contact" eyebrow="Let’s Talk">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <p className="text-slate-600 dark:text-slate-300">
            Want to collaborate or have a role in mind? Reach out via email or any of my socials.
          </p>
          <a href={`mailto:${site.email}`} className="inline-block mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm">
            Email Me
          </a>
        </div>
        <form className="space-y-4">
          <div>
            <label className="text-sm">Name</label>
            <input className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-2" placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm">Email</label>
            <input type="email" className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-2" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm">Message</label>
            <textarea rows="4" className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent px-3 py-2" placeholder="Tell me about your project..." />
          </div>
          <button type="button" className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:shadow-soft text-sm">
            Send (demo)
          </button>
        </form>
      </div>
    </Section>
  )
}
