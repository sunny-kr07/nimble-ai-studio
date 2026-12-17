/**
 * Shared scroll helpers coordinating CSS scroll-snap, prefers-reduced-motion,
 * programmatic anchor navigation, and active-section detection across tall and
 * viewport-sized sections.
 */

let snapRestoreTimer: ReturnType<typeof setTimeout> | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smoothly scrolls to `#id` (or top for `'hero'`) without intermediate scroll-snap interruption. */
export function scrollToSectionId(id: string): void {
  const html = document.documentElement;
  const reduced = prefersReducedMotion();
  const hadSnap = html.classList.contains('snap-home');

  if (snapRestoreTimer) {
    clearTimeout(snapRestoreTimer);
    snapRestoreTimer = null;
  }

  // Temporarily lift scroll-snap during programmatic smooth traversal so intermediate
  // sections do not hijack momentum before reaching the requested target.
  if (hadSnap && !reduced) {
    html.classList.remove('snap-home');
  }

  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior });
  } else {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }

  if (hadSnap && !reduced) {
    snapRestoreTimer = setTimeout(() => {
      snapRestoreTimer = null;
      if (window.location.pathname === '/') {
        html.classList.add('snap-home');
      }
    }, 750);
  }
}

/** Immediately or smoothly resets scroll position to the page top. */
export function scrollToPageTop(smooth = true): void {
  const html = document.documentElement;
  const scroller = document.scrollingElement || html;
  const reduced = prefersReducedMotion();
  const hadSnap = html.classList.contains('snap-home');

  if (snapRestoreTimer) {
    clearTimeout(snapRestoreTimer);
    snapRestoreTimer = null;
  }

  if (hadSnap) {
    html.classList.remove('snap-home');
  }

  if (!smooth || reduced) {
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    scroller.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      scroller.scrollTop = 0;
      html.style.scrollBehavior = prev;
      if (hadSnap && window.location.pathname === '/') {
        html.classList.add('snap-home');
      }
    });
    return;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (hadSnap) {
    snapRestoreTimer = setTimeout(() => {
      snapRestoreTimer = null;
      if (window.location.pathname === '/') {
        html.classList.add('snap-home');
      }
    }, 700);
  }
}

/**
 * Determines which section covers the focal reading band (~38% from viewport top).
 * Works reliably for both 100svh sections and tall 250svh pinned sections.
 */
export function resolveActiveSectionId(sectionIds: string[], fallback = sectionIds[0]): string {
  const vh = window.innerHeight || 800;
  const focalY = vh * 0.38;

  let active = fallback;
  let bestOverlap = -1;

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();

    if (rect.top <= focalY && rect.bottom >= focalY) {
      return id;
    }

    const visibleTop = Math.max(0, rect.top);
    const visibleBottom = Math.min(vh, rect.bottom);
    const overlap = Math.max(0, visibleBottom - visibleTop);
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      active = id;
    }
  }

  return active;
}
