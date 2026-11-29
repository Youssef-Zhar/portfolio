import { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ChevronDown, Code2, Layout, Cpu, Briefcase, Mail, Compass, Zap, FileText, Menu, X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const navData = [
  {
    title: 'Explorer',
    items: [
      { label: 'À propos', href: '#about', icon: Compass, desc: 'Mon parcours et ma vision.' },
      { label: 'Mon CV', href: '/cv', icon: FileText, desc: 'Consulter mon CV.' },
      { label: 'Mon approche', href: '#approach', icon: Zap, desc: 'Ma méthode de travail.' },
    ],
  },
  {
    title: 'Compétences',
    items: [
      { label: 'Front-end', href: '#skills', icon: Layout, desc: 'React, JavaScript et UI.' },
      { label: 'Back-end', href: '#skills', icon: Cpu, desc: 'PHP, Laravel et APIs.' },
      { label: 'Développement créatif', href: '#creative', icon: Code2, desc: 'Expériences web et 3D.' },
    ],
  },
  {
    title: 'Travaux',
    items: [
      { label: 'Projets', href: '#projects', icon: Briefcase, desc: 'Une sélection de réalisations.' },
      { label: 'GitHub', href: 'https://github.com/Youssef-Zhar', icon: ExternalLink, desc: 'Dépôts et code source.' },
    ],
  },
  {
    title: 'Contact',
    items: [
      { label: 'Me contacter', href: '#contact', icon: Mail, desc: 'Échanger autour d’un projet.' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/youssef-zhar-a758853aa/', icon: ExternalLink, desc: 'Profil professionnel.' },
    ],
  },
];

const NavItem = ({ title, items, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-1 px-4 py-2 text-xs font-orbitron font-medium tracking-[0.16em] text-gray-400 hover:text-accent-blue transition-colors uppercase"
      >
        {title}
        <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className="absolute top-full left-0 w-72 mt-2 p-3 glass-card rounded-2xl border border-white/10 shadow-2xl z-50"
          >
            {items.map((item) => {
              const Icon = item.icon;
              const external = item.href.startsWith('http');
              const content = (
                <>
                  <span className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue"><Icon size={16} /></span>
                  <span className="flex flex-col">
                    <span className="text-sm font-bold text-white">{item.label}</span>
                    <span className="text-[10px] text-gray-500">{item.desc}</span>
                  </span>
                </>
              );
              return external ? (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">{content}</a>
              ) : item.href.startsWith('/') ? (
                <Link key={item.label} to={item.href} onClick={onNavigate} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">{content}</Link>
              ) : (
                <a key={item.label} href={item.href} onClick={onNavigate} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">{content}</a>
              );
            })}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/5 py-4" aria-label="Navigation principale">
      <div className="container mx-auto px-5 md:px-8 flex justify-between items-center text-white">
        <Link to="/" onClick={() => setMobileOpen(false)} className="text-2xl font-orbitron font-black tracking-tighter hover:text-accent-blue transition-colors">
          YZ<span className="text-accent-blue">.</span>
        </Link>

        <div className="hidden lg:flex gap-1">
          {navData.map((nav) => <NavItem key={nav.title} title={nav.title} items={nav.items} />)}
        </div>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-flex px-6 py-2 bg-linear-to-r from-accent-blue via-accent-purple to-accent-blue bg-size-[200%_auto] animate-gradient-x text-black rounded-full text-xs font-orbitron font-black hover:brightness-110 transition-all">
            DISCUTONS
          </a>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 text-accent-blue hover:bg-white/5"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-white/5 bg-[#050505]/95 backdrop-blur-2xl"
          >
            <div className="container mx-auto px-5 py-5 grid grid-cols-2 gap-3">
              {navData.flatMap((group) => group.items).map((item) => {
                const external = item.href.startsWith('http');
                return external ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)} className="p-3 rounded-xl bg-white/5 text-sm text-gray-200 hover:text-accent-blue">{item.label}</a>
                ) : item.href.startsWith('/') ? (
                  <Link key={item.label} to={item.href} onClick={() => setMobileOpen(false)} className="p-3 rounded-xl bg-white/5 text-sm text-gray-200 hover:text-accent-blue">{item.label}</Link>
                ) : (
                  <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className="p-3 rounded-xl bg-white/5 text-sm text-gray-200 hover:text-accent-blue">{item.label}</a>
                );
              })}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
