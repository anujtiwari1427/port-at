import { useEffect, useRef, useState } from 'react';
import portrait from '../assets/Portfolio/picture.png';

const sections = ['Home', 'About', 'Expertise', 'Skills', 'Projects', 'Contact'];

export default function MobileHome() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = event => {
      if (!toggle.current?.parentElement.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', dismiss);
    window.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <section id="home" className="phone-home">
      <header onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
        <a href="#home" onClick={() => setOpen(false)} className="font-black tracking-tighter text-red-500 text-xl">ANUJ TIWARI</a>
        <a href="#contact" onClick={() => setOpen(false)} className="ml-auto font-bold text-sm">Hire me</a>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="section-menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? 'M5 5L19 19M19 5L5 19' : 'M2 6H22M2 12H22M2 18H22'} />
          </svg>
        </button>
        <nav id="section-menu" hidden={!open} aria-label="Portfolio">
          {sections.map(name => <a key={name} href={'#'+name.toLowerCase()} onClick={() => setOpen(false)}>{name}<span aria-hidden="true">↘</span></a>)}
        </nav>
      </header>
      <div className="phone-intro">
        <img src={portrait} alt="Anuj Tiwari" fetchPriority="high" width="156" height="156" />
        <div>
          <p className="phone-label">Full-stack developer</p>
          <h1>ANUJ <span>TIWARI</span></h1>
          <p className="text-base text-white/80 leading-relaxed max-w-md">I build web apps and AI tools with React, Node.js and PostgreSQL, from restaurant ordering systems to data science assistants.</p>
          <div className="phone-actions">
            <a href="#projects">View projects</a>
            <a href="#contact">Contact me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
