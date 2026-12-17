import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { resolveActiveSectionId, scrollToPageTop } from '../utils/scroll';

interface NavItem {
  label: string;
  route: string;
  section: string;
}

const NAV_LINKS: NavItem[] = [
  { label: 'Home', route: '/', section: 'hero' },
  { label: 'About', route: '/about', section: 'about' },
  { label: 'Solutions', route: '/solutions', section: 'solutions' },
  { label: 'Products', route: '/products', section: 'products' },
  { label: 'Approach', route: '/approach', section: 'approach' },
  { label: 'Contact', route: '/contact', section: 'contact' },
];

export const Navbar: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);
  const [overDark, setOverDark] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const isRouteDarkHero =
      location.pathname === '/products' ||
      location.pathname === '/solutions' ||
      location.pathname === '/approach' ||
      location.pathname === '/faqs' ||
      location.pathname.startsWith('/solutions/') ||
      location.pathname === '/products/edupilot' ||
      location.pathname === '/products/creator-os';

    let rafId: number | null = null;

    const checkHeaderTheme = () => {
      const darkEls = document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]');
      const barRect = barRef.current?.getBoundingClientRect();
      const probeY = barRect ? barRect.top + barRect.height * 0.55 : 42;
      const logoProbeX = barRect ? barRect.left + 90 : 110;
      const minBarCoverageWidth = barRect ? barRect.width * 0.85 : window.innerWidth * 0.85;

      let isDark = false;
      darkEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY && rect.width >= minBarCoverageWidth) {
          if (rect.left <= logoProbeX && rect.right >= logoProbeX) {
            isDark = true;
          }
        }
      });

      if (!darkEls.length && window.scrollY < 40 && isRouteDarkHero) {
        isDark = true;
      }

      // Sync root document background & Safari browser theme-color with visible right-edge surface
      let edgeBg = '#F5F5F2';
      const rightEdgeEl = document.elementFromPoint(
        Math.max(0, window.innerWidth - 16),
        Math.round(window.innerHeight * 0.45)
      ) as HTMLElement | null;
      const contactEl = document.getElementById('contact');
      const contactRect = contactEl?.getBoundingClientRect();

      if (
        location.pathname === '/contact' ||
        (contactRect && contactRect.top < window.innerHeight * 0.5 && contactRect.bottom > 0)
      ) {
        edgeBg = '#1E414E';
      } else {
        const darkAncestor = rightEdgeEl?.closest('[data-nav-theme="dark"]') as HTMLElement | null;
        if (darkAncestor) {
          const bg = getComputedStyle(darkAncestor).backgroundColor;
          edgeBg = bg && bg !== 'rgba(0, 0, 0, 0)' ? bg : '#080808';
        } else {
          const sectionAncestor = rightEdgeEl?.closest('section, footer') as HTMLElement | null;
          const secBg = sectionAncestor ? getComputedStyle(sectionAncestor).backgroundColor : '';
          if (secBg && secBg !== 'rgba(0, 0, 0, 0)') {
            edgeBg = secBg;
          } else if (isDark) {
            edgeBg =
              location.pathname === '/products' ||
              location.pathname.startsWith('/solutions/') ||
              location.pathname === '/products/edupilot'
                ? '#244B59'
                : '#080808';
          }
        }
      }

      document.documentElement.style.setProperty('--page-bg', edgeBg);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta && themeMeta.getAttribute('content') !== edgeBg) {
        themeMeta.setAttribute('content', edgeBg);
      }

      setOverDark((prev) => (prev === isDark ? prev : isDark));
    };

    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        checkHeaderTheme();
      });
    };

    if (window.scrollY < 40) {
      setOverDark(isRouteDarkHero);
    }
    checkHeaderTheme();

    const mainContent = document.getElementById('main-content');
    const mutObserver = mainContent ? new MutationObserver(scheduleCheck) : null;
    mutObserver?.observe(mainContent as HTMLElement, { childList: true });

    const t1 = setTimeout(checkHeaderTheme, 80);
    const t2 = setTimeout(checkHeaderTheme, 320);
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      mutObserver?.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    setActiveSection('hero');
    const trackedIds = [
      'hero',
      'about',
      'solutions',
      'products',
      'approach',
      'why-nimble',
      'insights',
      'contact',
    ];
    let rafId: number | null = null;

    const updateActive = () => {
      const current = resolveActiveSectionId(trackedIds, 'hero');
      const mapped =
        current === 'why-nimble' ? 'approach' : current === 'insights' ? '' : current;
      setActiveSection((prev) => (prev === mapped ? prev : mapped));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setHoveredItem(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    setHoveredItem(null);
    if (item.route === location.pathname) {
      scrollToPageTop(true);
      return;
    }
    scrollToPageTop(false);
    navigate(item.route);
  };

  const handleStartProject = () => {
    setMobileOpen(false);
    if (location.pathname === '/contact') {
      scrollToPageTop(true);
      return;
    }
    scrollToPageTop(false);
    navigate('/contact');
  };

  const isItemActive = (item: NavItem) => {
    if (location.pathname === '/') {
      return activeSection === item.section;
    }
    if (item.route !== '/') {
      return location.pathname.startsWith(item.route);
    }
    return false;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Apple Liquid Glass Capsule */}
      <div
        ref={barRef}
        style={{
          background: overDark
            ? 'linear-gradient(180deg, rgba(16, 22, 27, 0.44) 0%, rgba(10, 14, 18, 0.32) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(245, 245, 242, 0.26) 100%)',
          backdropFilter: overDark
            ? 'blur(30px) saturate(190%) brightness(1.04)'
            : 'blur(30px) saturate(210%) brightness(1.06)',
          WebkitBackdropFilter: overDark
            ? 'blur(30px) saturate(190%) brightness(1.04)'
            : 'blur(30px) saturate(210%) brightness(1.06)',
          boxShadow: overDark
            ? 'inset 0 1px 1px rgba(255, 255, 255, 0.14), inset 0 -1px 2px rgba(0, 0, 0, 0.35), 0 18px 44px -14px rgba(0, 0, 0, 0.55)'
            : 'inset 0 1.5px 1px rgba(255, 255, 255, 0.9), inset 0 -1px 1.5px rgba(8, 8, 8, 0.05), 0 14px 38px -12px rgba(8, 8, 8, 0.12), 0 2px 6px rgba(8, 8, 8, 0.04)',
        }}
        className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-full px-3.5 py-2 transition-colors duration-300 sm:px-5 ${
          overDark ? 'text-[#F5F5F2]' : 'text-[#080808]'
        }`}
      >
        {/* Optical Specular Directional Glass Rim */}
        <span
          aria-hidden="true"
          style={{
            background: overDark
              ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 42%, rgba(255, 255, 255, 0.02) 72%, rgba(241, 106, 36, 0.22) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.38) 45%, rgba(8, 8, 8, 0.07) 76%, rgba(255, 255, 255, 0.8) 100%)',
            padding: '1px',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
          className="pointer-events-none absolute inset-0 rounded-full"
        />

        {/* Subtle Inner Top Specular Gloss Reflection */}
        <span
          aria-hidden="true"
          style={{
            background: overDark
              ? 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-x-6 top-[1px] h-1/2 rounded-t-full"
        />

        {/* Left: Adaptive Logo + Hairline Divider */}
        <div className="relative z-10 flex items-center md:gap-2.5 lg:gap-4">
          <Link
            to="/"
            onClick={(e) => {
              setMobileOpen(false);
              setHoveredItem(null);
              if (location.pathname === '/') {
                e.preventDefault();
                scrollToPageTop(true);
              } else {
                scrollToPageTop(false);
              }
            }}
            className="relative flex min-h-[40px] shrink-0 items-center rounded-full pl-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24]"
            aria-label="Nimble AI Studio Home"
          >
            <img
              src={overDark ? '/assets/nimble-logo-dark.png' : '/assets/nimble-logo-primary.png'}
              alt="Nimble AI Studio"
              decoding="async"
              className="h-7 w-auto object-contain transition-opacity duration-200 md:h-[26px] lg:h-[30px]"
            />
          </Link>

          <span
            aria-hidden="true"
            className={`hidden h-5 w-px shrink-0 md:block ${
              overDark ? 'bg-white/15' : 'bg-[#080808]/10'
            }`}
          />

          {/* Desktop Borderless Links with Sliding Tap-Pill Guide */}
          <LayoutGroup id="navbar-pill-guide">
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredItem(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHoveredItem(null);
                }
              }}
              className="hidden items-center gap-0.5 md:flex"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isItemActive(item);
                const isGuided = hoveredItem === item.label;
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onFocus={() => setHoveredItem(item.label)}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                    }
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative isolate shrink-0 whitespace-nowrap rounded-full py-1.5 font-medium transition-colors duration-300 ease-out md:px-2.5 md:text-[12.5px] lg:px-3.5 lg:text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                      overDark
                        ? isActive || isGuided
                          ? 'text-white'
                          : 'text-[#F5F5F2]/75'
                        : isActive || isGuided
                        ? 'text-[#080808]'
                        : 'text-[#080808]/68'
                    }`}
                  >
                    {/* Gliding Hover / Focus Guide Pill */}
                    {isGuided && (
                      <motion.span
                        layoutId="nav-hover-guide"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 240, damping: 28, mass: 0.95 }
                        }
                        className={`pointer-events-none absolute inset-0 z-0 rounded-full ${
                          overDark ? 'bg-white/[0.08]' : 'bg-[#080808]/[0.05]'
                        }`}
                      />
                    )}

                    {/* Active Sliding Tap Pill */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 210, damping: 27, mass: 1 }
                        }
                        style={{
                          background: overDark
                            ? 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.09) 100%)'
                            : 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.68) 100%)',
                          boxShadow: overDark
                            ? 'inset 0 1px 0 rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.28)'
                            : 'inset 0 1px 0 rgba(255,255,255,0.98), 0 2px 10px -2px rgba(8,8,8,0.1), 0 1px 2px rgba(8,8,8,0.05)',
                        }}
                        className={`pointer-events-none absolute inset-0 z-[1] rounded-full border ${
                          overDark ? 'border-white/[0.14]' : 'border-white/75'
                        }`}
                      />
                    )}

                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>
          </LayoutGroup>
        </div>

        {/* Right Primary Pill Action */}
        <div className="relative z-10 hidden shrink-0 items-center md:flex">
          <ActionButton
            variant={overDark ? 'primary' : 'dark'}
            onClick={handleStartProject}
            className="!whitespace-nowrap !px-3.5 !py-1.5 !text-xs lg:!px-5 lg:!py-2 lg:!text-[13px] !shadow-sm"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ActionButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
            overDark
              ? 'border-white/[0.12] bg-white/[0.08] text-white'
              : 'border-white/70 bg-white/50 text-[#080808]'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Liquid Glass Drawer + Click-Outside Dismiss */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 -z-10 bg-black/15 backdrop-blur-[2px] md:hidden"
            aria-hidden="true"
          />
        )}
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: overDark
                ? 'linear-gradient(180deg, rgba(18, 24, 29, 0.74) 0%, rgba(10, 13, 16, 0.64) 100%)'
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(245, 245, 242, 0.56) 100%)',
              backdropFilter: 'blur(32px) saturate(210%)',
              WebkitBackdropFilter: 'blur(32px) saturate(210%)',
              boxShadow: overDark
                ? 'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 24px 56px -14px rgba(0, 0, 0, 0.5)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 24px 56px -14px rgba(8, 8, 8, 0.14)',
            }}
            className={`mx-auto mt-2.5 max-w-6xl rounded-3xl border p-4 md:hidden ${
              overDark
                ? 'border-white/[0.1] text-[#F5F5F2]'
                : 'border-white/70 text-[#080808]'
            }`}
          >
            <LayoutGroup id="mobile-nav-pill-guide">
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = isItemActive(item);
                  return (
                    <motion.button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                      }
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative isolate flex items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium transition-colors duration-300 ${
                        isActive
                          ? overDark
                            ? 'text-white'
                            : 'text-[#080808]'
                          : overDark
                          ? 'text-[#F5F5F2]/80 hover:bg-white/[0.06]'
                          : 'text-[#080808]/75 hover:bg-white/45'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mobile-nav-active-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 220, damping: 28, mass: 0.95 }
                          }
                          className={`pointer-events-none absolute inset-0 z-0 rounded-2xl ${
                            overDark
                              ? 'bg-white/[0.14]'
                              : 'bg-white shadow-sm'
                          }`}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <ArrowUpRight className="relative z-10 h-4 w-4 text-[#F16A24]" />
                    </motion.button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleStartProject}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#F16A24] px-5 py-3 text-sm font-semibold text-white"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </LayoutGroup>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
