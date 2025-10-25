import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/60 dark:border-slate-800">
      <div className="container flex items-center justify-between h-16">
        <a href="#home" className="font-bold text-lg gradient-text">Avisek</a>
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm hover:opacity-80">
              {l.label}
            </a>
          ))}
          <ThemeToggle dark={dark} setDark={setDark} />
        </nav>
        <div className="md:hidden">
          <ThemeToggle dark={dark} setDark={setDark} />
        </div>
      </div>
    </header>
  )
}
