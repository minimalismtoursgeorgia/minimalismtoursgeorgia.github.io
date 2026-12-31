// Shared Progressive-Enhancement Scripts:
// 1) Shrinking Header scroll fallback (only when CSS scroll-timeline unsupported)
// 2) Dialog closedBy="any" pointer-bounds fallback (Safari)
// 3) Accordion Expand/Collapse All fallback (when Invoker Commands unsupported)
// 4) Accessible form validation sync (:user-invalid + aria-invalid + live region)

function initHeaderShrinkFallback() {
  if (CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
    return;
  }
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return;

  const initialHeight = 82;
  const finalHeight = 64;
  const scrollDistance = 140;

  const update = () => {
    const pct = Math.min(1, Math.max(0, window.scrollY / scrollDistance));
    const h = initialHeight - (initialHeight - finalHeight) * pct;
    header.style.height = `${h}px`;
    if (pct > 0.25) {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.96)';
      header.style.boxShadow = '0 6px 24px rgba(22, 32, 28, 0.08)';
    } else {
      header.style.backgroundColor = 'rgba(250, 248, 245, 0.9)';
      header.style.boxShadow = 'none';
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initDialogFallbacks() {
  // Invoker command="show-modal" / "close" fallback for browsers missing Invoker Commands
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (e) => {
      const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[command][commandfor]');
      if (!btn) return;
      const targetId = btn.getAttribute('commandfor');
      const command = btn.getAttribute('command');
      if (!targetId || !command) return;
      const target = document.getElementById(targetId);
      if (!target) return;

      if (command === 'show-modal' && target instanceof HTMLDialogElement) {
        target.showModal();
      } else if (command === 'close' && target instanceof HTMLDialogElement) {
        target.close();
      } else if (command === '--toggle-all') {
        const expand = btn.getAttribute('aria-expanded') !== 'true';
        target.querySelectorAll<HTMLDetailsElement>(':scope > details').forEach((d) => {
          d.open = expand;
        });
      }
    });
  }

  // Accordion native Invoker Commands handler
  document.addEventListener(
    'command',
    (event: Event) => {
      const cmdEvent = event as Event & { command?: string; source?: HTMLElement };
      if (cmdEvent.command !== '--toggle-all' || !cmdEvent.source) return;
      const expand = cmdEvent.source.getAttribute('aria-expanded') !== 'true';
      const target = event.target as HTMLElement | null;
      if (!target) return;
      target.querySelectorAll<HTMLDetailsElement>(':scope > details').forEach((d) => {
        d.open = expand;
      });
    },
    { capture: true }
  );

  // Keep Expand/Collapse All aria-expanded synced whenever any <details> toggles
  document.addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement)) return;
      const accordion = target.closest('.accordion');
      if (!accordion) return;
      const btn = accordion.querySelector<HTMLButtonElement>('[command="--toggle-all"]');
      if (!btn) return;
      const items = accordion.querySelectorAll<HTMLDetailsElement>(':scope > details');
      const allOpen = Array.prototype.every.call(items, (d: HTMLDetailsElement) => d.open);
      btn.setAttribute('aria-expanded', String(allOpen));
    },
    { capture: true }
  );

  // closedBy="any" pointer-bounds fallback (Safari / older engines)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e: PointerEvent, dialog: HTMLDialogElement) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  // Clear dialog returnValue on close so stale button values never leak
  document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dialog) => {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  });
}

function initAccessibleFormValidation() {
  const forms = document.querySelectorAll<HTMLFormElement>('form[data-enhanced-validation]');
  if (!forms.length) return;

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  let announcer = document.getElementById('form-error-announcer');
  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'form-error-announcer';
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);
  }

  let announceTimer: ReturnType<typeof setTimeout> | undefined;
  let announcedField: Element | undefined;

  const spokenText = (node: Element) => {
    const copy = node.cloneNode(true) as Element;
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
  };

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errId = el.dataset.error;
    if (!errId) return;
    const errNode = document.getElementById(errId);
    if (!errNode || !announcer) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      if (announcer) announcer.textContent = label + spokenText(errNode);
    }, 450);
  };

  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();

  const syncControl = (
    el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    announce = false,
    forceCheck = false
  ) => {
    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid') || (forceCheck && !el.validity.valid);
    } else {
      const state = dirtyState.get(el);
      if (forceCheck || (state && state.hasBlurred && state.hasInteracted)) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    if (isInvalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el && announcer) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  forms.forEach((form) => {
    const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input, select, textarea'
    );
    controls.forEach((el) => el.setAttribute('aria-invalid', 'false'));

    form.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
          return;
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(el, st);
        syncControl(el, true);
      },
      true
    );

    form.addEventListener('input', (e) => {
      const el = e.target;
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
        return;
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(el, st);
      if (el.hasAttribute('aria-invalid')) syncControl(el, false);
    });

    form.addEventListener(
      'change',
      (e) => {
        const el = e.target;
        if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
          return;
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        st.hasBlurred = true;
        dirtyState.set(el, st);
        syncControl(el, true);
      },
      true
    );

    form.addEventListener(
      'invalid',
      (e) => {
        const el = e.target;
        if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
          return;
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        announced.add(el);
        syncControl(el, false, true);
      },
      true
    );

    form.addEventListener(
      'reset',
      () => {
        setTimeout(() => {
          controls.forEach((el) => {
            dirtyState.delete(el);
            el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            el.setAttribute('aria-invalid', 'false');
            linkError(el, false);
            flagged.delete(el);
            announced.delete(el);
          });
        });
      },
      true
    );
  });
}

function initQuickInquiryModal() {
  const form = document.getElementById('quick-inquiry-form') as HTMLFormElement | null;
  if (!form) return;

  const waAnchor = document.getElementById('quick-wa-send') as HTMLAnchorElement | null;
  const tgAnchor = document.getElementById('quick-tg-send') as HTMLAnchorElement | null;

  const buildMessage = () => {
    const data = new FormData(form);
    const lines = [
      'Hello Minimalism Tours Georgia,',
      `Name: ${data.get('name') || 'Guest'}`,
      `Interest: ${data.get('tour') || 'Custom Tour in Georgia'}`,
      `Preferred Date: ${data.get('date') || 'Flexible'}`,
      `Group Size: ${data.get('guests') || '2'} travelers`,
      data.get('notes') ? `Notes: ${data.get('notes')}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const msg = buildMessage();
    const waUrl = `https://wa.me/995592043080?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  const syncLinks = () => {
    const msg = buildMessage();
    if (waAnchor) {
      waAnchor.href = `https://wa.me/995592043080?text=${encodeURIComponent(msg)}`;
    }
    if (tgAnchor) {
      tgAnchor.href = `https://t.me/MinimalismToursGeorgia?text=${encodeURIComponent(msg)}`;
    }
  };

  form.addEventListener('input', syncLinks);
  form.addEventListener('change', syncLinks);
  syncLinks();
}

function initMobileLangMenu() {
  const menus = document.querySelectorAll<HTMLDetailsElement>('details.mobile-lang-menu');
  if (!menus.length) return;

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    menus.forEach((menu) => {
      if (menu.open && (!target || !menu.contains(target))) {
        menu.open = false;
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    menus.forEach((menu) => {
      if (menu.open) menu.open = false;
    });
  });
}

function initAnalyticsTracking() {
  type AnalyticsWin = Window & {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  };

  const track = (eventName: string, params: Record<string, unknown> = {}) => {
    const win = window as AnalyticsWin;
    const context = {
      page_path: window.location.pathname,
      page_language: document.documentElement.lang || 'en',
      page_season: document.body.getAttribute('data-winter-shell') === 'true'
        ? 'winter'
        : document.body.getAttribute('data-season') || 'summer',
      ...params,
    };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: eventName, ...context });
    win.gtag?.('event', eventName, context);
  };

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (!target) return;

    const anchor = target.closest<HTMLAnchorElement>('a[href]');
    if (anchor) {
      const href = anchor.getAttribute('href') || '';
      const label = (anchor.textContent || '').trim().slice(0, 80);

      if (href.includes('wa.me') || href.includes('t.me') || href.startsWith('tel:')) {
        const channel = href.includes('wa.me')
          ? 'whatsapp'
          : href.includes('t.me')
          ? 'telegram'
          : 'phone';
        track('contact_click', {
          contact_channel: channel,
          link_text: label,
          link_url: href,
        });
        if (anchor.id === 'quick-wa-send' || anchor.id === 'quick-tg-send') {
          track('inquiry_submit', { inquiry_source: 'quick_inquiry_modal', channel });
        }
      }

      if (
        href.includes('getyourguide.com') ||
        href.includes('tripadvisor.com') ||
        href.includes('g.page') ||
        href.includes('trustpilot.com')
      ) {
        const partner = href.includes('getyourguide.com')
          ? 'getyourguide'
          : href.includes('tripadvisor.com')
          ? 'tripadvisor'
          : href.includes('g.page')
          ? 'google_reviews'
          : 'trustpilot';
        track('external_booking_click', {
          partner_platform: partner,
          link_url: href,
        });
      }

      if (anchor.closest('.season-switcher, .mobile-season-row')) {
        track('season_toggle', {
          target_season: href.includes('/winter/') ? 'winter' : 'summer',
        });
      }

      const hreflang = anchor.getAttribute('hreflang');
      if (hreflang) {
        track('language_switch', { target_language: hreflang });
      }
    }

    const currencyBtn = target.closest<HTMLElement>('[data-transfer-currency]');
    if (currencyBtn) {
      track('currency_switch', {
        selected_currency: currencyBtn.getAttribute('data-transfer-currency') || 'GEL',
      });
    }

    const modalOpener = target.closest<HTMLElement>('[command="show-modal"][commandfor="quick-inquiry-dialog"]');
    if (modalOpener) {
      track('inquiry_modal_open', {
        trigger_text: (modalOpener.textContent || '').trim().slice(0, 60),
      });
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target as HTMLElement | null;
    if (!el) return;

    if (el.id === 'calc-currency' && el instanceof HTMLSelectElement) {
      track('currency_switch', { selected_currency: el.value });
    }

    if (el.id === 'horse-count-select' && el instanceof HTMLSelectElement) {
      const count = Number(el.value || '1');
      const rate = Number(el.getAttribute('data-horse-rate') || '200');
      track('horse_riding_select', {
        horse_count: count,
        value_gel: count * rate,
        currency: 'GEL',
      });
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target as HTMLFormElement | null;
    if (form?.id === 'group-inquiry-form') {
      track('inquiry_submit', { inquiry_source: 'group_inquiry_form' });
    } else if (form?.id === 'masterclass-inquiry-form') {
      track('inquiry_submit', { inquiry_source: 'masterclass_inquiry_form' });
    }
  });

  const milestones = new Set<number>();
  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    const pct = Math.round((window.scrollY / docHeight) * 100);
    for (const threshold of [50, 90]) {
      if (pct >= threshold && !milestones.has(threshold)) {
        milestones.add(threshold);
        track('scroll_depth', { percent_scrolled: threshold });
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initNavDropdowns() {
  const header = document.querySelector<HTMLElement>('.site-header');
  const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dropdown]'));
  if (!header || !dropdowns.length) return;

  header.setAttribute('data-nav-ready', 'true');

  const supportsHover = window.matchMedia('(hover: hover)');
  const controllers = dropdowns.map((dropdown) => {
    const toggleBtn = dropdown.querySelector<HTMLButtonElement>('.nav-dropdown-toggle');
    const menu = dropdown.querySelector<HTMLElement>('.nav-dropdown-menu');
    let closeTimer: number | undefined;

    const clearCloseTimer = () => {
      if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
        closeTimer = undefined;
      }
    };

    const close = () => {
      clearCloseTimer();
      dropdown.classList.remove('is-open');
      toggleBtn?.setAttribute('aria-expanded', 'false');
    };

    const open = () => {
      clearCloseTimer();
      controllers.forEach((ctrl) => {
        if (ctrl.dropdown !== dropdown) ctrl.close();
      });
      dropdown.classList.add('is-open');
      toggleBtn?.setAttribute('aria-expanded', 'true');
    };

    dropdown.addEventListener('pointerenter', (e) => {
      if (supportsHover.matches && e.pointerType !== 'touch') {
        open();
      }
    });

    dropdown.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      clearCloseTimer();
      closeTimer = window.setTimeout(() => {
        const active = document.activeElement;
        if (menu && active && menu.contains(active)) return;
        close();
      }, 130);
    });

    toggleBtn?.addEventListener('click', () => {
      clearCloseTimer();
      if (dropdown.classList.contains('is-open')) {
        close();
      } else {
        open();
      }
    });

    toggleBtn?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open();
        menu?.querySelector<HTMLAnchorElement>('a[href]')?.focus();
      }
    });

    dropdown.addEventListener('focusout', (e) => {
      const related = e.relatedTarget;
      if (related instanceof Node && !dropdown.contains(related)) {
        close();
      }
    });

    return { dropdown, toggleBtn, menu, close };
  });

  document.addEventListener('pointerdown', (e) => {
    const target = e.target;
    if (!(target instanceof Node)) return;
    controllers.forEach(({ dropdown, close }) => {
      if (dropdown.classList.contains('is-open') && !dropdown.contains(target)) {
        close();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    controllers.forEach(({ dropdown, toggleBtn, menu, close }) => {
      if (!dropdown.classList.contains('is-open')) return;
      const focusInsideMenu = menu && document.activeElement && menu.contains(document.activeElement);
      close();
      if (focusInsideMenu) {
        toggleBtn?.focus();
      }
    });
  });
}

function initHeaderOverflowGuard() {
  const header = document.querySelector<HTMLElement>('.site-header');
  const inner = header?.querySelector<HTMLElement>('.header-inner');
  const nav = header?.querySelector<HTMLElement>('.primary-nav');
  if (!header || !inner || !nav) return;

  let collapsedWidth = 0;
  const checkFit = () => {
    if (header.classList.contains('is-nav-overflow')) {
      if (inner.clientWidth <= collapsedWidth + 8) return;
      header.classList.remove('is-nav-overflow');
    }
    if (getComputedStyle(nav).display === 'none') return;
    const navRect = nav.getBoundingClientRect();
    const actions = inner.querySelector<HTMLElement>('.header-actions');
    const actionsRect = actions?.getBoundingClientRect();
    const isRtl = document.documentElement.dir === 'rtl';
    const collides = actionsRect
      ? isRtl
        ? navRect.left < actionsRect.right + 6
        : navRect.right > actionsRect.left - 6
      : inner.scrollWidth > inner.clientWidth + 1;
    if (collides) {
      collapsedWidth = inner.clientWidth;
      header.classList.add('is-nav-overflow');
    }
  };

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(checkFit);
    ro.observe(inner);
  }
  window.addEventListener('load', checkFit, { once: true });
  checkFit();
}

function initFooterDropdownsAndShareCopy() {
  const wraps = Array.from(document.querySelectorAll<HTMLElement>('[data-footer-dropdown]'));
  const closeAll = (except?: HTMLElement) => {
    wraps.forEach((wrap) => {
      if (wrap === except) return;
      const trigger = wrap.querySelector<HTMLButtonElement>('.footer-reg-trigger');
      const panel = wrap.querySelector<HTMLElement>('.footer-reg-panel');
      if (panel) panel.hidden = true;
      trigger?.setAttribute('aria-expanded', 'false');
    });
  };

  wraps.forEach((wrap) => {
    const trigger = wrap.querySelector<HTMLButtonElement>('.footer-reg-trigger');
    const panel = wrap.querySelector<HTMLElement>('.footer-reg-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const opening = panel.hidden;
      closeAll(opening ? wrap : undefined);
      panel.hidden = !opening;
      trigger.setAttribute('aria-expanded', String(opening));
    });

    wrap.addEventListener('focusout', (e) => {
      const related = e.relatedTarget;
      if (related instanceof Node && !wrap.contains(related)) {
        panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (wraps.length) {
    document.addEventListener('pointerdown', (e) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      wraps.forEach((wrap) => {
        const panel = wrap.querySelector<HTMLElement>('.footer-reg-panel');
        if (panel && !panel.hidden && !wrap.contains(target)) {
          panel.hidden = true;
          wrap.querySelector<HTMLButtonElement>('.footer-reg-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      wraps.forEach((wrap) => {
        const panel = wrap.querySelector<HTMLElement>('.footer-reg-panel');
        const trigger = wrap.querySelector<HTMLButtonElement>('.footer-reg-trigger');
        if (panel && !panel.hidden) {
          const hadFocus = document.activeElement && panel.contains(document.activeElement);
          panel.hidden = true;
          trigger?.setAttribute('aria-expanded', 'false');
          if (hadFocus) trigger?.focus();
        }
      });
    });
  }

  document.addEventListener('click', async (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-copy-share-url]');
    if (!btn) return;
    const url = btn.getAttribute('data-copy-share-url');
    if (!url) return;

    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } finally {
        ta.remove();
      }
    }

    const original = btn.dataset.origLabel || btn.textContent || '';
    btn.dataset.origLabel = original;
    const copiedLabel = btn.getAttribute('data-copied-label') || '✓ Copied';
    btn.textContent = copiedLabel;
    btn.setAttribute('data-copied', 'true');
    window.setTimeout(() => {
      btn.textContent = original;
      btn.removeAttribute('data-copied');
    }, 2000);
  });
}

initHeaderShrinkFallback();
initDialogFallbacks();
initAccessibleFormValidation();
initQuickInquiryModal();
initMobileLangMenu();
initNavDropdowns();
initHeaderOverflowGuard();
initFooterDropdownsAndShareCopy();
initAnalyticsTracking();
