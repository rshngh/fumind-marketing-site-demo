import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Sun,
  Moon,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Compass,
  Cpu,
} from 'lucide-react';
import fumindLogo from './assets/fumind-logo.png';
import { CALENDLY_URL, openCalendlyPopup } from './calendly';
import './navigation-dropdown.css';

const solutionProducts = [
  {
    id: 'orbit',
    name: 'Orbit',
    shortDesc: 'Industrial AI for inspection & predictive analytics',
    icon: Compass,
  },
  {
    id: 'edgeiot',
    name: 'EdgeIoT',
    shortDesc: 'Machine telemetry & real-time condition monitoring',
    icon: Cpu,
  },
];

export default function Header({
  theme,
  setTheme,
  currentRoute = 'home',
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click, escape, or crossing the mobile breakpoint
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    }
    const mq = window.matchMedia('(max-width: 900px)');
    function handleBreakpointChange(e) {
      if (e.matches) {
        setDropdownOpen(false);
      } else {
        setMenuOpen(false);
        setMobileSubmenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleBreakpointChange);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  const isMobileNav = () =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches;

  const handleMouseEnter = () => {
    if (isMobileNav()) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (isMobileNav()) return;
    closeTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const handleProductClick = (productId) => {
    setDropdownOpen(false);
    setMobileSubmenuOpen(false);
    setMenuOpen(false);
    onNavigate(`solution-${productId}`);
  };

  const isSolutionRoute = currentRoute.startsWith('solution-');
  const isDropdownVisible = menuOpen ? mobileSubmenuOpen : dropdownOpen;

  return (
    <header className={scrolled ? 'is-scrolled' : undefined}>
      {/* Mobile background dim backdrop */}
      {menuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="nav-wrap">
        {/* Brand */}
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('home');
          }}
          aria-label="FuMind home"
        >
          <img className="brand-logo" src={fumindLogo} alt="" width="28" height="28" />
          FuMind<span>.</span>
        </a>

        {/* Navigation */}
        <nav aria-label="Main navigation" className={menuOpen ? 'open' : ''}>
          {/* Home */}
          <a
            href="#home"
            className={currentRoute === 'home' ? 'is-active' : ''}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('home');
            }}
          >
            Home
          </a>

          {/* Solution Dropdown */}
          <div
            className="nav-dropdown-container"
            ref={containerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              className={`nav-dropdown-trigger ${isDropdownVisible ? 'is-open' : ''} ${
                isSolutionRoute ? 'is-active' : ''
              }`}
              onClick={() => {
                if (menuOpen || isMobileNav()) {
                  setMobileSubmenuOpen((prev) => !prev);
                } else {
                  setDropdownOpen((prev) => !prev);
                }
              }}
              aria-expanded={isDropdownVisible}
              aria-haspopup="true"
              id="solution-dropdown-btn"
            >
              <span>Solution</span>
              <ChevronDown
                size={14}
                className={`nav-chevron ${isDropdownVisible ? 'rotate' : ''}`}
              />
            </button>

            {/* Desktop mouse bridge to prevent hover loss */}
            {!menuOpen && dropdownOpen && <div className="nav-dropdown-bridge" />}

            {/* Clean, Simple Solution Dropdown */}
            {isDropdownVisible && (
              <div
                className="nav-dropdown-menu"
                role="menu"
                aria-labelledby="solution-dropdown-btn"
              >
                <div className="nav-dropdown-list">
                  {solutionProducts.map((p) => {
                    const Icon = p.icon;
                    const isCurrent = currentRoute === `solution-${p.id}`;
                    return (
                      <a
                        key={p.id}
                        role="menuitem"
                        href={`#/solution/${p.id}`}
                        className={`nav-dropdown-item ${isCurrent ? 'is-current' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleProductClick(p.id);
                        }}
                      >
                        <span className="nav-item-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <div className="nav-item-text">
                          <span className="nav-item-name">{p.name}</span>
                          <span className="nav-item-desc">{p.shortDesc}</span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* About */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('home', 'about');
            }}
          >
            About
          </a>

          {/* Mobile menu CTA */}
          <div className="mobile-menu-cta">
            <a
              className="button primary mobile-cta-btn"
              href={CALENDLY_URL}
              onClick={(e) => {
                setMenuOpen(false);
                openCalendlyPopup(e);
              }}
            >
              Request a Demo <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>

        {/* Actions (Theme toggle, Demo CTA, Mobile hamburger) */}
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            className="button primary nav-cta"
            href={CALENDLY_URL}
            onClick={openCalendlyPopup}
          >
            <span className="nav-cta-text">Request a Demo</span>
            <span className="nav-cta-compact">Demo</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((prev) => {
                const next = !prev;
                if (!next) {
                  setMobileSubmenuOpen(false);
                }
                setDropdownOpen(false);
                return next;
              });
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
