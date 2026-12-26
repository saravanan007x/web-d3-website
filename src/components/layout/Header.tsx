import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { company } from '../../config/company'

const links = [{ to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/services', label: 'Services' }, { to: '/work', label: 'Our Work' }, { to: '/industries', label: 'Industries' }, { to: '/contact', label: 'Contact' }]

export function Brand({ inverse = false }: { inverse?: boolean }) { const logo = inverse ? company.logoLight : company.logoDark; return <Link className={`brand${inverse ? ' brand-inverse' : ''}`} to="/" aria-label="Web D3 Tech home">{logo ? <img src={logo} alt="Web D3 Tech" /> : <span>{company.name}</span>}</Link> }

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.classList.toggle('nav-open', open); return () => document.body.classList.remove('nav-open') }, [open])
  useEffect(() => { if (!open) return; const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey) }, [open])
  return <header className="site-header"><div className="container nav-inner"><Brand /><nav className="desktop-nav" aria-label="Primary navigation">{links.map(link => <NavLink key={link.to} end={link.to === '/'} to={link.to} className={({ isActive }) => isActive ? 'active' : ''}>{link.label}</NavLink>)}</nav><Link className="nav-cta" to="/contact">Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" /></Link><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button></div><nav id="mobile-menu" className={`mobile-nav${open ? ' open' : ''}`} aria-label="Mobile navigation" inert={!open}>{links.map(link => <NavLink key={link.to} end={link.to === '/'} to={link.to} className={({ isActive }) => isActive ? 'active' : ''}>{link.label}<ArrowUpRight size={16} /></NavLink>)}<Link className="button button-primary" to="/contact">Discuss Your Project<ArrowUpRight size={17} /></Link></nav></header>
}
