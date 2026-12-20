import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';
import Icon from './Icon';

export default function Contact() {
  const [status, setStatus] = useState('');
  const email = useRef(null);
  const reset = useRef(null);
  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyEmail() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus('Email selected. Copy to clipboard.');
    }
    reset.current = setTimeout(() => setStatus(''), 2700);
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="availability mono">
          <i />
          {profile.contactStatus}
        </p>
        <h2 id="contact-title">
          Let’s talk<span>.</span>
        </h2>
        <div className="mail-row">
          <a ref={email} href={'mailto:' + profile.email}>
            {profile.email}
          </a>
          <button
            id="copyEmail"
            title="Copy email address"
            aria-label="Copy email address"
            onClick={copyEmail}
          >
            <Icon name={status === 'Copied' ? 'check' : 'copy'} />
          </button>
          <span id="copied" role="status">
            {status}
          </span>
        </div>
        <div className="contact-links">
          <SocialLinks showLabels />
          <a href={profile.resume} download>
            <Icon name="file" />
            Résumé
          </a>
        </div>
      </div>
    </section>
  );
}
