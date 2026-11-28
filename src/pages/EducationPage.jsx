import SectionTitle from '../components/SectionTitle';

export default function EducationPage() {
  return <section className="section section-alt">
    <div className="container">
      <SectionTitle eyebrow="Education" title="A foundation for what's next." description="My studies are the starting point; practical projects are where I put ideas into action."/>
      <div className="surface education-card">
        <div className="education-mark" aria-hidden="true">MAU</div>
        <div className="education-content">
          <span className="education-school">Mekdela Amba University</span>
          <h3>Bachelor’s Degree in Software Engineering</h3>
          <p className="education-period">Jan 2024 – Present</p>
          <p className="education-date">Expected graduation: June 2028</p>
        </div>
      </div>
    </div>
  </section>;
}
