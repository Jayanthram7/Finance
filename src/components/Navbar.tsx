import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { InvestoLogoMark } from './illustrations/InvestoLogoMark';
import type { ThemeMode } from '../hooks/useTheme';
import type { IntroStage } from './IntroPaperPlane';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  passedCount: number;
  totalChapters: number;
  introStage?: IntroStage;
  logoColored?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  introStage = 'done',
  logoColored = true,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (isHome) {
        const heroThreshold = Math.max(240, window.innerHeight - 96);
        setOverHero(y < heroThreshold);
      } else {
        setOverHero(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  const showNavbar = introStage !== 'fly-in';
  const navClass = [
    'site-nav',
    isHome ? 'is-home-fixed' : '',
    overHero ? 'is-over-hero' : '',
    scrolled && !overHero ? 'is-scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.header
      className={navClass}
      initial={false}
      animate={
        showNavbar
          ? { y: 0, opacity: 1 }
          : { y: -74, opacity: 0 }
      }
      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-nav-inner">
        <Link
          to="/"
          className="brand-link"
          data-brand-logo
          onClick={() => setMenuOpen(false)}
        >
          <InvestoLogoMark
            size={28}
            isColored={logoColored}
            color={overHero ? '#ffffff' : undefined}
          />
          <span className="brand-wordmark">Money Journey</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Services
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Pricing
          </NavLink>
          <a href="/#roadmap" className="nav-link">
            Roadmap
          </a>
          <NavLink
            to="/certificate"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Certificate
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <span className="nav-region-chip" title="Tailored for Indian Stock Markets">
            <span className="nav-flag-dot" aria-hidden="true">
              <span className="flag-saffron" />
              <span className="flag-white" />
              <span className="flag-green" />
            </span>
            <span className="nav-region-code">IN</span>
          </span>

          <Link to="/module-1" className="nav-btn-primary">
            Start Learning
          </Link>

          <Link to="/book-appointment" className="nav-btn-ghost">
            Book Appointment
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-nav-drawer">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
          <Link to="/pricing" onClick={() => setMenuOpen(false)}>
            Pricing
          </Link>
          <a href="/#roadmap" onClick={() => setMenuOpen(false)}>
            Module Roadmap
          </a>
          <Link to="/certificate" onClick={() => setMenuOpen(false)}>
            Certificate
          </Link>
          <Link to="/module-1" onClick={() => setMenuOpen(false)}>
            Start Learning
          </Link>
          <Link to="/book-appointment" onClick={() => setMenuOpen(false)}>
            Book an Appointment
          </Link>
        </div>
      )}
    </motion.header>
  );
};
