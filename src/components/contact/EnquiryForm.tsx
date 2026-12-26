import { useState, type FormEvent } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react'
import { enquiryEndpoint } from '../../config/company'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'
const industries = ['Manufacturing', 'Food processing & FMCG', 'Transport & logistics', 'Warehousing & distribution', 'Field service', 'Retail & e-commerce', 'Sports & recreation', 'Food & hospitality', 'Professional services', 'Education & training', 'Other']
const services = ['Custom software development', 'ERP & enterprise solutions', 'Website & e-commerce', 'AI & business automation', 'Data analytics & BI', 'CRM & customer management', 'Not sure yet']

export default function EnquiryForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    if (!enquiryEndpoint) { setError('Online enquiries are not available yet. Please return once a verified contact channel is published.'); setStatus('error'); return }
    const data = Object.fromEntries(new FormData(form).entries())
    if (data.website) return
    setStatus('loading'); setError('')
    try {
      const response = await fetch(enquiryEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!response.ok) throw new Error('Submission could not be confirmed.')
      form.reset(); setStatus('success')
    } catch { setError('Your enquiry could not be delivered. Please try again later.'); setStatus('error') }
  }
  return <form className="enquiry-form" onSubmit={submit} noValidate={false}><div className="form-intro"><span>PROJECT ENQUIRY</span><h2>Tell us what you need.</h2><p>Share a few details and we can begin with the right questions.</p></div><div className="form-grid"><label>Full name <span>*</span><input name="fullName" autoComplete="name" required minLength={2} placeholder="Your full name" /></label><label>Business / company name <span>*</span><input name="companyName" autoComplete="organization" required placeholder="Your company" /></label><label>Business email <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label><label>Phone number with country code <span>*</span><input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() .-]{7,25}" title="Enter a phone number with country code" placeholder="+00 000 000 0000" /></label><label>Industry <span>*</span><select name="industry" required defaultValue=""><option value="" disabled>Select your industry</option>{industries.map(item => <option key={item}>{item}</option>)}</select></label><label>Service required <span>*</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(item => <option key={item}>{item}</option>)}</select></label><label>Estimated budget range <small>(optional)</small><select name="budget" defaultValue=""><option value="">Select a range</option><option>To be discussed</option><option>Under $5,000 USD</option><option>$5,000–$20,000 USD</option><option>$20,000–$50,000 USD</option><option>Above $50,000 USD</option></select></label><label>Preferred project timeline <small>(optional)</small><select name="timeline" defaultValue=""><option value="">Select a timeline</option><option>As soon as practical</option><option>Within 3 months</option><option>3–6 months</option><option>Flexible / exploring</option></select></label><label className="full">Project requirements <span>*</span><textarea name="requirements" required minLength={20} rows={6} placeholder="Tell us about your business, current challenges, and the solution you have in mind." /></label><label className="full">Preferred contact method <span>*</span><select name="contactMethod" required defaultValue=""><option value="" disabled>Select a method</option><option>Email</option><option>Phone</option></select></label></div><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div><label className="consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree to the use of my details to respond to this enquiry, as described in the <a href="/privacy">Privacy Policy</a>.</span></label>{!enquiryEndpoint && <p className="form-notice"><AlertCircle size={18} /> Online submission is awaiting a verified contact endpoint. The form cannot deliver enquiries yet.</p>}{status === 'error' && <p className="form-error" role="alert"><AlertCircle size={18} /> {error}</p>}{status === 'success' && <p className="form-success" role="status"><CheckCircle2 size={18} /> Your enquiry was submitted successfully.</p>}<button className="button button-primary form-submit" type="submit" disabled={status === 'loading' || !enquiryEndpoint}>{status === 'loading' ? 'Submitting...' : 'Submit Project Enquiry'}<ArrowRight size={18} /></button></form>
}
