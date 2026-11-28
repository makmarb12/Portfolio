import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data';

const categories = ['All', 'AI', 'Web', 'Mobile', 'Desktop', 'Machine Learning'];

const categoryMatchers = {
  AI: project => /AI|Artificial Intelligence/i.test(project.type),
  Web: project => /Web|Full Stack/i.test(project.type),
  Mobile: project => /Android/i.test(project.type),
  Desktop: project => /Desktop/i.test(project.type),
  'Machine Learning': project => /Machine Learning/i.test(project.type),
};

function matchesCategory(project, category) {
  if (category === 'All') return true;
  return categoryMatchers[category]?.(project) ?? false;
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const visibleProjects = projects.filter(project => matchesCategory(project, filter));

  return <section className="section container">
    <SectionTitle eyebrow="Project work" title="Learning through building." description="A collection of software, web, mobile, and machine-learning projects I've worked on."/>
    <div className="filter-row" aria-label="Filter projects">
      {categories.map(category => <button key={category} className={filter === category ? 'filter active' : 'filter'} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div className="projects-grid">{visibleProjects.map(project => <ProjectCard project={project} key={project.id}/>)}</div>
    {visibleProjects.length === 0 && <p className="empty-state">No projects in this category yet.</p>}
  </section>;
}
