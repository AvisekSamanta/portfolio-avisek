export default function Footer({ name }) {
  return (
    <footer className="py-10 border-t border-slate-200 dark:border-slate-800">
      <div className="container text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
        <p className="text-slate-500 dark:text-slate-400">Built with React • Vite • Tailwind</p>
      </div>
    </footer>
  )
}
