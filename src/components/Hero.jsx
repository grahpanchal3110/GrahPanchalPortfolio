import { profile } from '../data/profile';
import { useScene } from '../hooks/useScene';
import { useSound } from '../hooks/useSound';
import Icon from './Icon';
import SocialLinks from './SocialLinks';

export default function Hero({ globe }) {
  const scene = useScene(globe);
  const sound = useSound();
  const motionLabel = scene.paused ? 'Play animation' : 'Pause animation';

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="name"
      ref={scene.hero}
      onPointerMove={scene.point}
      onPointerLeave={scene.resetPointer}
    >
      <canvas ref={scene.stars} id="stars" aria-hidden="true" />
      <div className="art">
        <img
          src="/assets/orbit.webp"
          width="1254"
          height="1254"
          alt="An astronaut wearing a GP patch holds a floating cyan cube above one glove."
          fetchPriority="high"
          draggable={false}
        />
        <div className="hologram">
          <canvas ref={scene.cube} id="cube" aria-hidden="true" />
          <button
            type="button"
            id="spin"
            aria-label="Spin and disassemble the holographic cube"
            title="Spin the cube"
            onClick={() => {
              scene.spin();
              sound.chime();
            }}
          />
        </div>
      </div>
      <div className="wrap hero-body">
        <div className="intro">
          <p className="availability mono">
            <i />
            {profile.availability}
          </p>
          <h1 id="name">
            <span>{profile.firstName}</span>{' '}
            <span>
              {profile.lastName}
              <span className="period">.</span>
            </span>
          </h1>
          <p className="role">
            {profile.role}
            <span className="cursor" aria-hidden="true" />
          </p>
          <div className="actions">
            <a href="#projects" className="pill solid">
              <Icon name="grid" />
              View projects
            </a>
            <a href={profile.resume} download className="pill" aria-label="Download résumé (PDF)">
              <Icon name="file" />
              Résumé
            </a>
          </div>
        </div>
      </div>
      <div className="wrap hero-tail">
        <div className="networks">
          <SocialLinks />
          <a href={'mailto:' + profile.email} aria-label={'Email ' + profile.firstName}>
            <Icon name="mail" />
          </a>
        </div>
        <a href="#projects" className="scroll mono">
          <span className="mouse" />
          Scroll to explore
        </a>
        <div className="controls">
          {sound.supported && (
            <button
              className="sound mono"
              aria-pressed={sound.playing}
              aria-label="Ambient sound"
              onClick={sound.toggle}
            >
              <span className="wave" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span id="soundText">{sound.playing ? 'Sound on' : 'Sound off'}</span>
            </button>
          )}
          <button
            id="motion"
            aria-label={motionLabel}
            title={motionLabel}
            onClick={scene.toggleMotion}
          >
            <span />
          </button>
        </div>
      </div>
    </section>
  );
}
