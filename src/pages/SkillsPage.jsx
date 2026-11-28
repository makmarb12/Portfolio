import SectionTitle from '../components/SectionTitle';
import { skills } from '../data';

export default function SkillsPage() {
  return <section className="section section-alt">
    <div className="container">
      <SectionTitle eyebrow="My toolkit" title="Tools I use to turn ideas into software." description="A growing set of technologies I've explored through coursework, practice, and projects."/>
      <div className="skills-grid">{skills.map(skill => <article className="surface skill-card" key={skill.title}>
        <h3>{skill.title}</h3>
        <div className="tag-list">{skill.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
      </article>)}</div>
    </div>
  </section>;
}
