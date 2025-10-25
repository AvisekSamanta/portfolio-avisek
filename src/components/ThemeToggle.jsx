export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="rounded-xl px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 hover:shadow-soft"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}
