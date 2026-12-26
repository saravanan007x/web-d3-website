import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import { Link } from 'react-router-dom'
import { publicConcepts, publicProjects, type Project } from '../../data/projects'
import { SectionHeading } from '../common/UI'

function Gallery({ items }: { items: Project[] }) {
  const [active, setActive] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const images = items.flatMap(project => project.screenshots.map(image => ({ ...image, title: project.title })))
  const isOpen = active !== null
  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null); if (event.key === 'ArrowRight') setActive(value => value === null ? null : (value + 1) % images.length); if (event.key === 'ArrowLeft') setActive(value => value === null ? null : (value - 1 + images.length) % images.length); if (event.key === 'Tab') { const controls = [...document.querySelectorAll<HTMLButtonElement>('.lightbox button')]; const current = controls.indexOf(document.activeElement as HTMLButtonElement); if (event.shiftKey && current <= 0) { event.preventDefault(); controls[controls.length - 1]?.focus() } else if (!event.shiftKey && current === controls.length - 1) { event.preventDefault(); controls[0]?.focus() } } }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; triggerRef.current?.focus() }
  }, [isOpen, images.length])
  if (!items.length) return <div className="gallery-empty"><span className="gallery-empty-mark">W / D3</span><div><h3>Work that speaks through the work itself.</h3><p>Approved project imagery is being prepared for this space. In the meantime, explore how we approach complex business software.</p><Link to="/about#process">Explore our process <span aria-hidden="true">↗</span></Link></div></div>
  return <><div className="project-grid">{items.map(project => <article className="project-card" key={project.title}><div className="project-image-wrap"><button type="button" className="project-image-button" onClick={event => { triggerRef.current = event.currentTarget; setActive(images.findIndex(image => image.src === project.screenshots[0].src)) }} aria-label={`View ${project.title} screenshots`}><img src={project.screenshots[0].src} alt={project.screenshots[0].alt} loading="lazy" /><span><Expand size={18} /> View gallery</span></button></div><div className="project-meta"><div><span>{project.category}</span><h3>{project.title}</h3></div><span className="project-count">{project.screenshots.length.toString().padStart(2, '0')} IMAGES</span></div></article>)}</div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project screenshot gallery" onMouseDown={event => { if (event.target === event.currentTarget) setActive(null) }}><button ref={closeRef} className="lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow" type="button" onClick={() => setActive((active - 1 + images.length) % images.length)} aria-label="Previous image"><ChevronLeft /></button><figure><img src={images[active].src} alt={images[active].alt} /><figcaption>{images[active].title} <span>{active + 1} / {images.length}</span></figcaption></figure><button className="lightbox-arrow" type="button" onClick={() => setActive((active + 1) % images.length)} aria-label="Next image"><ChevronRight /></button></div>}</>
}

export function ProjectGallery() { return <Gallery items={publicProjects} /> }
export function ConceptsGallery() { return publicConcepts.length > 0 ? <section className="section concepts-section"><div className="container"><SectionHeading eyebrow="EXPLORATIONS" title="Solution Concepts" text="Prototype interfaces and website explorations, shown separately from completed client work." /><Gallery items={publicConcepts} /></div></section> : null }
