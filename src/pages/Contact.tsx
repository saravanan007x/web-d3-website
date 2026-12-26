import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { PageHero } from '../components/common/UI'
import EnquiryForm from '../components/contact/EnquiryForm'
import { company } from '../config/company'

export default function Contact() { return <><PageHero eyebrow="START A CONVERSATION" title="Let's Build the Right Solution for Your Business." text="Tell us about your business, current challenges, and the software solution you need." /><section className="section contact-section"><div className="container contact-layout"><div className="contact-aside"><span>LET'S TALK</span><h2>A better system starts with a better conversation.</h2><p>Whether you have a detailed brief or an early idea, share what is happening in your business and what you would like to improve.</p><div className="contact-channel"><h3>Verified contact channels</h3>{company.email ? <a href={`mailto:${company.email}`}><Mail size={18} />{company.email}<ArrowUpRight size={16} /></a> : <p>Contact details will appear here once confirmed.</p>}{company.phone && <a href={`tel:${company.phone}`}><Phone size={18} />{company.phone}<ArrowUpRight size={16} /></a>}</div></div><EnquiryForm /></div></section></> }
