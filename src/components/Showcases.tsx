import { useEffect, useMemo, useRef, useState } from 'react'
import showcases, { type Project } from '../data/showcases'

export function ShowcasesSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  // Project whose details popup is open (null = closed)
  const [openProject, setOpenProject] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Sync React state with the native <dialog>: showModal() gives us the
  // backdrop, Esc-to-close and focus trapping for free.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (openProject && !dialog.open) dialog.showModal()
    if (!openProject && dialog.open) dialog.close()
  }, [openProject])
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(showcases.map((s) => s.category)))],
    []
  )

  const visible = useMemo(
    () => showcases.filter((s) => selectedCategory === 'All' || s.category === selectedCategory),
    [selectedCategory]
  )

  // Reveal cards as they scroll into view. Keyed on the filter so cards rendered
  // by a category change get observed too - the previous version only ran on
  // mount, so filtered-in cards were never revealed.
  useEffect(() => {
    const cards = document.querySelectorAll('.showcase-card:not(.animate-in)')
    if (cards.length === 0) return

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            obs.unobserve(entry.target) // reveal once, then stop watching
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [visible])

  return (
    <section className="snap-section showcases" id="showcases">
      <div className="showcase-container">
        <div className="showcase-head">
          <div className="section-title">Projects</div>
        </div>

        <div className="showcase-carousel">
          <div className="showcase-filters-wrap">
            <div className="showcase-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? 'active' : ''}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="showcase-grid">
            {visible.map((item, index) => (
              <article className="showcase-card" key={item.title}>
                <div className="showcase-media">
                  {item.href ? (
                    <a
                      className="media-link"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title}`}
                    >
                      <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                      {index === visible.length - 1 && (
                        <div className="nav-arrow">›</div>
                      )}
                    </a>
                  ) : (
                    // Private project: the thumbnail opens the details popup instead
                    <button
                      type="button"
                      className="media-link media-button"
                      onClick={() => setOpenProject(item)}
                      aria-label={`About ${item.title}`}
                    >
                      <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                      {index === visible.length - 1 && (
                        <div className="nav-arrow">›</div>
                      )}
                    </button>
                  )}
                  <div className="tech-chips" aria-label="Tech stack">
                    {item.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="showcase-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.href ? (
                    <a
                      className="pill-link"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      VIEW PROJECT
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="pill-link pill-button"
                      onClick={() => setOpenProject(item)}
                    >
                      ABOUT PROJECT
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        // Keep state in sync when closed with Esc
        onClose={() => setOpenProject(null)}
        // Clicking the backdrop (the dialog element itself) closes it
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenProject(null)
        }}
      >
        {openProject?.details && (
          <div className="project-dialog-inner">
            <button
              type="button"
              className="project-dialog-close"
              onClick={() => setOpenProject(null)}
              aria-label="Close"
            >
              ×
            </button>
            <h3 id="project-dialog-title">{openProject.title}</h3>
            {openProject.details.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
            {openProject.details.parts && (
              <ul>
                {openProject.details.parts.map((part) => (
                  <li key={part.title}>
                    <strong>{part.title}</strong> {part.text}
                  </li>
                ))}
              </ul>
            )}
            {openProject.details.outro?.map((para, i, all) => (
              // Last outro line is the "private code" note -> styled as a muted footnote
              <p key={para} className={i === all.length - 1 ? 'project-dialog-note' : undefined}>
                {para}
              </p>
            ))}
            <div className="tech-chips project-dialog-chips" aria-label="Tech stack">
              {openProject.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}


