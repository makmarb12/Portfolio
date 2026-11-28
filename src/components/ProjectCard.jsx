import { CodeXml, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  return <article className="project-card">
    <div className="project-top">
      <div className="project-icon" aria-hidden="true">{project.icon}</div>
      <span className="project-type">{project.type}</span>
    </div>
    <h3>{project.name}</h3>
    <p className="project-description">{project.description}</p>
    <div className="tag-list">{project.technologies.map(item => <span className="tag" key={item}>{item}</span>)}</div>
    <div className="project-footer">
      {project.github
        ? <a className="text-link" href={project.github} target="_blank" rel="noreferrer"><CodeXml size={16}/> Source Code <ExternalLink size={14}/></a>
        : <span className="project-note">{project.note}</span>}
    </div>
  </article>;
}
