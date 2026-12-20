import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const sections = ['Home', 'Projects', 'Experience', 'About'];

export default function Header() {
  const bar = useRef(null);
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const targets = [...document.querySelectorAll('main > section')];
    function follow() {
      setScrolled(window.scrollY > 30);
      const current = targets.findLast(
        (section) => section.getBoundingClientRect().top < window.innerHeight * 0.36,
      );
      setActive(current?.id);
    }
    follow();
    window.addEventListener('scroll', follow, { passive: true });
    window.addEventListener('resize', follow);
    return () => {
      window.removeEventListener('scroll', follow);
      window.removeEventListener('resize', follow);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!bar.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header
      ref={bar}
      id="bar"
      className={[open && 'open', scrolled && 'scrolled'].filter(Boolean).join(' ')}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="wrap header-row">
        <a className="brand" href="#home" aria-label="Grah Panchal home" onClick={close}>
          <img src="/assets/gp.svg" alt="" width="60" height="32" />
        </a>
        <nav id="menu" aria-label="Main navigation">
          {sections.map((label) => {
            const id = label.toLowerCase();
            return (
              <a
                key={id}
                href={'#' + id}
                onClick={close}
                aria-current={active === id ? 'location' : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="right-nav">
          <a className="pill talk" href="#contact" onClick={close}>
            <Icon name="chat" />
            Let’s talk
          </a>
          <button
            ref={toggle}
            className="hamburger"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
