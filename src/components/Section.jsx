export default function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="py-20">
      <div className="container">
        {eyebrow && (
          <div className="text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">{eyebrow}</div>
        )}
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{title}</h2>
        )}
        {children}
      </div>
    </section>
  )
}
