import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { profile, projects } from '../data';

export default function AboutPage() {
  return <section className="section container">
    <SectionTitle eyebrow="About me" title="I learn by building things that matter." description="A little about my approach, interests, and the work I enjoy doing."/>
    <div className="about-grid">
      <div className="surface about-copy">
        <span className="card-kicker">Hello, I'm {profile.shortName}</span>
        <p>I'm a software engineering student seeking an internship where I can contribute, learn from a team, and grow through real-world work.</p>
        <p>I build with Python, React, Java, Android, databases, and backend APIs. I value clear communication and creating reliable, useful software.</p>
      </div>
      <div className="surface info-card">
        <div><span>Looking for</span><strong>Software engineering internship</strong></div>
        <div><span>Interests</span><strong>Web, backend & applied AI</strong></div>
        <div><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">makmarb12 ↗</a></div>
        <div><span>Projects</span><strong><Link to="/projects">{projects.length} hands-on projects ↗</Link></strong></div>
      </div>
    </div>
    <div className="about-actions">
      <Link className="button primary" to="/projects">View projects <ArrowUpRight size={16}/></Link>
      <Link className="button secondary" to="/contact">Get in touch</Link>
    </div>
  </section>;
}
