import { CodeXml, ContactRound, Mail, Phone } from 'lucide-react';
import { profile } from '../data';

export default function ContactPage() {
  return <section className="section container">
    <div className="contact-panel">
      <div>
        <span className="eyebrow">Let's connect</span>
        <h2>Ready to learn, contribute, and grow.</h2>
        <p>I'm currently looking for software engineering internship opportunities. Have a role or project in mind? I'd be glad to hear from you.</p>
      </div>
      <div className="contact-actions">
        <a className="button primary" href={`mailto:${profile.email}`}><Mail size={17}/> Email me</a>
        <a className="button secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><ContactRound size={17}/> Connect on LinkedIn</a>
      </div>
    </div>
    <div className="contact-details">
      <a className="surface contact-detail" href={`mailto:${profile.email}`}>
        <Mail size={21} aria-hidden="true"/>
        <span><span className="contact-detail-label">Email</span><strong>{profile.email}</strong></span>
      </a>
      <a className="surface contact-detail" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
        <Phone size={21} aria-hidden="true"/>
        <span><span className="contact-detail-label">Phone</span><strong>{profile.phone}</strong></span>
      </a>
      <a className="surface contact-detail" href={profile.github} target="_blank" rel="noopener noreferrer">
        <CodeXml size={21} aria-hidden="true"/>
        <span><span className="contact-detail-label">GitHub</span><strong>github.com/makmarb12</strong></span>
      </a>
      <a className="surface contact-detail" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        <ContactRound size={21} aria-hidden="true"/>
        <span><span className="contact-detail-label">LinkedIn</span><strong>View LinkedIn profile</strong></span>
      </a>
    </div>
  </section>;
}
