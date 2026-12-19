import { useState } from 'react';
import { CodeXml, ContactRound, Menu, Moon, Sun, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { profile } from '../data';

const links = [
  { label: 'Home', path: '/', end: true },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return <header className="navbar">
    <div className="container nav-inner">
      <NavLink className="brand" to="/">M.M<span>.</span>Bitew</NavLink>
      <button className="menu-toggle icon-button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(link => <NavLink key={link.path} to={link.path} end={link.end} onClick={() => setOpen(false)}>{link.label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <NavLink className="button nav-cta" to="/contact">Let's talk</NavLink>
        <a className="icon-button social-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml size={18} /></a>
        <a className="icon-button social-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ContactRound size={18} /></a>
        <button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  </header>;
}
