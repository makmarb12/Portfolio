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
        <p>I am a dedicated Software Engineering student with a strong passion for software development and problem-solving. I enjoy designing and building practical, user-focused applications while continuously expanding my technical knowledge.</p>
        <p>My technical skills include Python, React, Java, Android development, database management, and backend API development. I am committed to writing clean, maintainable code and developing reliable software solutions.</p>
        <p>I am actively seeking an internship opportunity where I can apply my skills, collaborate with a professional development team, gain hands-on industry experience, and continue growing as a software engineer.</p>
        <p><strong>My Goal:</strong> To become a skilled software engineer who builds reliable, scalable, and impactful software.</p>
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
