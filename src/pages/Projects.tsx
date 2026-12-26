import { CTA, PageHero, SectionHeading } from '../components/common/UI'
import { ConceptsGallery, ProjectGallery } from '../components/projects/ProjectGallery'

export default function Projects() { return <><PageHero eyebrow="OUR WORK" title="Selected Work" text="A showcase of software systems and digital experiences designed around real business requirements." /><section className="section projects-page"><div className="container"><SectionHeading eyebrow="PROJECT GALLERY" title="Built for the work that matters." text="Explore selected websites and business systems through actual project screenshots." /><ProjectGallery /></div></section><ConceptsGallery /><CTA /></> }
