import { ArrowDown, ArrowUpRight, CodeXml, ContactRound, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { profile, projects } from '../data';

export default function HomePage() {
  return <section className="hero container">
    <div className="hero-content">
      <span className="eyebrow"><Sparkles size={15}/> Open to internship opportunities</span>
      <h1>Building useful software, <span>one project at a time.</span></h1>
      <div className="hero-role">{profile.role} <span className="role-separator">·</span> Aspiring Software Engineer</div>
      <p className="lead">I'm {profile.name}. I enjoy turning ideas into practical applications and learning how thoughtful engineering can solve real problems.</p>
      <div className="button-row">
        <Link className="button primary" to="/projects">Explore my work <ArrowUpRight size={17}/></Link>
        <Link className="button secondary" to="/contact"><Mail size={17}/> Get in touch</Link>
      </div>
      <div className="hero-meta">
        <a href={profile.github} target="_blank" rel="noreferrer"><CodeXml size={15}/> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><ContactRound size={15}/> LinkedIn</a>
        <Link to="/about"><ArrowDown size={15}/> A little about me</Link>
      </div>
    </div>
    <aside className="hero-card">
      <div className="hero-card-glow"/>
      <div className="hero-card-heading">
        <img className="avatar avatar-photo" src="/profile.png" alt={profile.name} />
        <span className="status"><i/> Available for internships</span>
      </div>
      <span className="card-kicker">A little about my work</span>
      <h2>Curious mind.<br/><span>Practical builder.</span></h2>
      <p>Exploring software development, AI, and the craft of building reliable applications.</p>
      <div className="hero-card-divider"/>
      <div className="hero-pills"><span>Web</span><span>Backend</span><span>AI & Data</span></div>
      <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
    </aside>
    <div className="hero-bottom">
      <span>Currently learning by building</span>
      <span className="hero-bottom-line"/>
      <span>Python · React · Java</span>
    </div>
    <section className="featured-work">
      <div className="featured-heading">
        <SectionTitle eyebrow="Selected work" title="A few things I've built" description="A snapshot of projects that show how I learn, experiment, and solve problems."/>
        <Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16}/></Link>
      </div>
      <div className="projects-grid">{projects.slice(0, 4).map(project => <ProjectCard project={project} key={project.id}/>)}</div>
    </section>
  </section>;
}
