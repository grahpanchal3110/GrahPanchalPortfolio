import { experience } from '../data/profile';
import Icon from './Icon';

export default function Experience() {
  return (
    <section className="wrap block" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">
        Experience<span>.</span>
      </h2>
      <article className="timeline">
        <div>
          <p className="kicker mono">{experience.dates}</p>
          <p className="muted">{experience.location}</p>
        </div>
        <div className="experience-copy">
          <h3>{experience.role}</h3>
          <p className="company">{experience.company}</p>
          <p>{experience.description}</p>
          <div className="exp-rows">
            {experience.highlights.map(({ title, paragraphs, link }, index) => (
              <details key={title} open={index === 0}>
                <summary>
                  {title}
                  <Icon name="plus" />
                </summary>
                {paragraphs.map(({ label, text }) => (
                  <p key={text}>
                    {label && (
                      <>
                        <strong>{label}</strong>{' '}
                      </>
                    )}
                    {text}
                  </p>
                ))}
                {link && (
                  <a
                    className="project-link"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
