/* ==========================================================================
   Shadow and Rune Studios, LLC — Hearth Dispatch Client Module
   Cosaint-Bthal Standing-Wave Lock:
   - Ogham formula-injection stripper (sanitizeInput)
   - XSS entity encoder (escapeHtml)
   - Strict email validation & client-side deduplication
   - Clean provider switch for Hearth_Dispatch_Subscribers (Apps Script)
     or native HTML form POST (Buttondown / MailerLite)
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Hearth_Dispatch_Subscribers Google Apps Script webhook endpoint placeholder.
   * Replace DEPLOYMENT_ID once your Apps Script web app is published.
   *
   * To swap to Buttondown or MailerLite later:
   * 1. Set the <form> `action` attribute to your provider's embed endpoint
   *    (e.g., https://buttondown.com/api/emails/embed-subscribe/YOUR_SLUG).
   * 2. Change `data-provider="apps_script"` on the <form> to `data-provider="native_post"`.
   *    The sanitizer and validator below will still run before native submission.
   */
  const HEARTH_DISPATCH_ENDPOINT =
    'https://script.google.com/macros/s/REPLACE_WITH_HEARTH_DISPATCH_SUBSCRIBERS_DEPLOYMENT_ID/exec';

  const PLACEHOLDER_TOKEN = 'REPLACE_WITH_HEARTH_DISPATCH_SUBSCRIBERS_DEPLOYMENT_ID';
  const DEDUPE_STORAGE_KEY = 'shadow_and_rune_hearth_dispatch_signals_v1';
  const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

  /**
   * Ogham formula-injection stripper:
   * Strips leading spreadsheet formula triggers (=, +, -, @), control chars,
   * and enforces a safe maximum length.
   */
  function sanitizeInput(rawValue, maxLength) {
    const limit = typeof maxLength === 'number' ? maxLength : 160;
    if (typeof rawValue !== 'string') {
      return '';
    }
    return rawValue
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .trim()
      .replace(/^[=+\-@]+/, '')
      .trim()
      .slice(0, limit);
  }

  /**
   * XSS HTML escaping filter for any string rendered into feedback nodes.
   */
  function escapeHtml(rawValue) {
    if (typeof rawValue !== 'string') {
      return '';
    }
    return rawValue.replace(/[&<>"'/]/g, function (char) {
      switch (char) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        case "'":
          return '&#39;';
        case '/':
          return '&#x2F;';
        default:
          return char;
      }
    });
  }

  function loadRecordedSignals() {
    try {
      const stored = window.localStorage.getItem(DEDUPE_STORAGE_KEY);
      if (!stored) {
        return new Set();
      }
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_err) {
      return new Set();
    }
  }

  function saveRecordedSignal(normalizedEmail) {
    try {
      const existing = loadRecordedSignals();
      existing.add(normalizedEmail);
      window.localStorage.setItem(DEDUPE_STORAGE_KEY, JSON.stringify(Array.from(existing)));
    } catch (_err) {
      // Storage unavailable (private browsing); in-memory deduplication still applies.
    }
  }

  const sessionSignals = loadRecordedSignals();

  function setFeedback(feedbackEl, statusClass, safeMessageHtml) {
    if (!feedbackEl) {
      return;
    }
    feedbackEl.className = 'form_feedback is_visible ' + statusClass;
    feedbackEl.innerHTML = safeMessageHtml;
  }

  function bindHearthForm(formEl) {
    const emailInput = formEl.querySelector('input[name="email"]');
    const nameInput = formEl.querySelector('input[name="name"]');
    const honeypotInput = formEl.querySelector('input[name="website_field"]');
    const submitBtn = formEl.querySelector('button[type="submit"]');
    const feedbackEl = formEl.parentElement
      ? formEl.parentElement.querySelector('[data-hearth-feedback]')
      : null;

    if (!emailInput) {
      return;
    }

    formEl.addEventListener('submit', async function (event) {
      // Quietly ignore bot submissions that fill the hidden honeypot field
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        event.preventDefault();
        return;
      }

      const cleanedName = nameInput ? sanitizeInput(nameInput.value, 80) : '';
      const cleanedEmail = sanitizeInput(emailInput.value, 254).toLowerCase();

      if (nameInput) {
        nameInput.value = cleanedName;
      }
      emailInput.value = cleanedEmail;

      if (!cleanedEmail || !EMAIL_REGEX.test(cleanedEmail)) {
        event.preventDefault();
        setFeedback(
          feedbackEl,
          'is_error',
          'Please enter a valid email address before sending your signal.'
        );
        emailInput.focus();
        return;
      }

      const safeEmailDisplay = escapeHtml(cleanedEmail);
      const safeNameDisplay = escapeHtml(cleanedName);

      // Deduplication check before sending
      if (sessionSignals.has(cleanedEmail)) {
        event.preventDefault();
        setFeedback(
          feedbackEl,
          'is_notice',
          'Signal already recorded for <strong>' +
            safeEmailDisplay +
            '</strong>. You are on the Hearth Dispatch list.'
        );
        return;
      }

      // Allow seamless native POST when swapped to Buttondown or MailerLite
      const providerMode = formEl.getAttribute('data-provider') || 'apps_script';
      const customAction = (formEl.getAttribute('action') || '').trim();
      if (providerMode === 'native_post' && customAction !== '') {
        sessionSignals.add(cleanedEmail);
        saveRecordedSignal(cleanedEmail);
        return;
      }

      event.preventDefault();

      const endpointUrl =
        customAction !== '' ? customAction : HEARTH_DISPATCH_ENDPOINT;

      // Graceful local/pre-wire state while the Apps Script placeholder is active
      if (endpointUrl.indexOf(PLACEHOLDER_TOKEN) !== -1) {
        sessionSignals.add(cleanedEmail);
        saveRecordedSignal(cleanedEmail);
        const greeting = safeNameDisplay ? 'Thank you, ' + safeNameDisplay + '. ' : '';
        setFeedback(
          feedbackEl,
          'is_notice',
          greeting +
            '<strong>' +
            safeEmailDisplay +
            '</strong> has been validated locally. Online dispatch registration is opening shortly — in the meantime, you may write directly to <a href="mailto:nhavaria@shadowandrunestudios.com">nhavaria@shadowandrunestudios.com</a>.'
        );
        formEl.reset();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
      }

      try {
        const payload = new URLSearchParams();
        payload.append('email', cleanedEmail);
        payload.append('name', cleanedName);
        payload.append('source', sanitizeInput(formEl.getAttribute('data-source') || 'portal', 40));

        const response = await window.fetch(endpointUrl, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
          },
          body: payload.toString()
        });

        if (!response.ok) {
          throw new Error('Dispatch endpoint returned status ' + response.status);
        }

        sessionSignals.add(cleanedEmail);
        saveRecordedSignal(cleanedEmail);

        const greeting = safeNameDisplay ? 'Welcome, ' + safeNameDisplay + '. ' : '';
        setFeedback(
          feedbackEl,
          'is_success',
          greeting +
            'Your signal (<strong>' +
            safeEmailDisplay +
            '</strong>) has been received by the Hearth Dispatch.'
        );
        formEl.reset();
      } catch (_error) {
        setFeedback(
          feedbackEl,
          'is_error',
          'The Hearth Dispatch relay could not be reached just now. Please try again shortly or write to <a href="mailto:nhavaria@shadowandrunestudios.com">nhavaria@shadowandrunestudios.com</a>.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      }
    });
  }

  /**
   * Safe brand asset reveal:
   * Brand lockups, base monograms, and swappable crown overlays stay hidden
   * until confirmed loaded (zero broken-image icons when files are not yet
   * dropped into /assets/brand/ or /assets/brand/crowns/).
   */
  function revealLoadedAsset(imgEl) {
    if (!imgEl || imgEl.naturalWidth <= 0) {
      return;
    }
    imgEl.classList.add('is_loaded');

    const role = imgEl.getAttribute('data-brand-asset');
    const lockupSlot = imgEl.closest('.brand_lockup_slot');
    if (role === 'lockup' && lockupSlot) {
      lockupSlot.classList.add('has_loaded_asset');
    }

    const monogramStack = imgEl.closest('.monogram_crown_stack');
    if (role === 'base' && monogramStack) {
      monogramStack.classList.add('has_loaded_base');
    }
  }

  function initBrandAssets() {
    const assetImages = document.querySelectorAll('img[data-brand-asset]');
    assetImages.forEach(function (imgEl) {
      if (imgEl.complete) {
        revealLoadedAsset(imgEl);
      } else {
        imgEl.addEventListener('load', function () {
          revealLoadedAsset(imgEl);
        });
        imgEl.addEventListener('error', function () {
          imgEl.classList.remove('is_loaded');
        });
      }
    });
  }

  /**
   * Sticky navigation scroll-clearance synchronization:
   * Measures the exact live height of the sticky navigation bar (or shared
   * sticky header on subpages) and writes --sticky-header-height so CSS
   * scroll-padding-top on html and scroll-margin-top on section[id] elements
   * always preserve (header height + 28px breathing room) with zero overlap.
   * Deliberately avoids custom window.scrollTo offsets so native anchor
   * scrolling and prefers-reduced-motion: reduce remain intact.
   */
  function syncStickyHeaderClearance() {
    const stickyEl = document.querySelector('.site_nav_bar, .site_header');
    if (!stickyEl) {
      return;
    }

    function applyHeight() {
      const measuredHeight = Math.ceil(stickyEl.getBoundingClientRect().height);
      if (measuredHeight > 0) {
        document.documentElement.style.setProperty(
          '--sticky-header-height',
          measuredHeight + 'px'
        );
      }
    }

    applyHeight();
    window.addEventListener('resize', applyHeight, { passive: true });
    window.addEventListener('orientationchange', applyHeight, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(applyHeight).catch(function () {
        // Ignore font-loading promise failures; initial measurement already applied.
      });
    }

    if (typeof window.ResizeObserver === 'function') {
      const observer = new window.ResizeObserver(applyHeight);
      observer.observe(stickyEl);
    }
  }

  function normalizePath(rawPath) {
    if (!rawPath) {
      return '/';
    }
    const stripped = rawPath.replace(/index\.html$/i, '');
    return stripped.endsWith('/') ? stripped : stripped + '/';
  }

  function initActiveNavState() {
    const navLinks = document.querySelectorAll('.site_nav_bar .nav_link, .site_header .nav_link');
    if (!navLinks.length) {
      return;
    }

    const currentPath = normalizePath(window.location.pathname);

    function markActiveByPath() {
      let matched = false;
      navLinks.forEach(function (link) {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('mailto:') || href.startsWith('#')) {
          return;
        }
        try {
          const linkUrl = new URL(href, window.location.origin);
          if (linkUrl.origin !== window.location.origin) {
            return;
          }
          const isMatch = normalizePath(linkUrl.pathname) === currentPath && !linkUrl.hash;
          if (isMatch) {
            matched = true;
          }
          link.classList.toggle('is_active', isMatch);
        } catch (_err) {
          // Ignore malformed hrefs
        }
      });
      return matched;
    }

    function markActiveByHash(targetHash) {
      if (!targetHash) {
        return;
      }
      const hasMatchingLink = Array.from(navLinks).some(function (link) {
        return link.getAttribute('href') === targetHash;
      });
      if (!hasMatchingLink) {
        return;
      }
      navLinks.forEach(function (link) {
        const isMatch = link.getAttribute('href') === targetHash;
        link.classList.toggle('is_active', isMatch);
      });
    }

    const inPageTriggers = document.querySelectorAll(
      '.site_nav_bar .nav_link[href^="#"], .site_header .nav_link[href^="#"], .moon-glass-portal[href^="#"]'
    );
    inPageTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        markActiveByHash(trigger.getAttribute('href'));
      });
    });

    window.addEventListener('hashchange', function () {
      markActiveByHash(window.location.hash);
    });

    if (window.location.hash) {
      markActiveByHash(window.location.hash);
    } else if (currentPath !== '/') {
      markActiveByPath();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncStickyHeaderClearance();
    initActiveNavState();
    initBrandAssets();
    const forms = document.querySelectorAll('form[data-hearth-form]');
    forms.forEach(bindHearthForm);
  });
})();
