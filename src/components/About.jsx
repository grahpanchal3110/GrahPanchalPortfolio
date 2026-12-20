import { profile } from '../data/profile';

export default function About({ globe }) {
  return (
    <section className="wrap block about" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title">
          About me<span>.</span>
        </h2>
        <p className="lead">{profile.intro}</p>
        {profile.about.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <div className="education">
          <strong>{profile.degree}</strong>
          <span>{profile.education}</span>
        </div>
        <p className="languages">{profile.languages}</p>
      </div>
      <div className="toolbox">
        <canvas ref={globe} id="globe" aria-hidden="true" />
        <dl>
          {profile.skills.map(({ category, items }) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
