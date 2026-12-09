/**
 * ELEKTRİKARIZAVETESİSATUSTASİ.ATİLLAGUNGOR.COM - JAVASCRIPT DOSYASI
 */

(function () {
  'use strict';

  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
  const CONSENT_STORAGE_KEY = 'ag_cookie_consent_v1';
  let gaScriptLoaded = false;

  function loadGoogleAnalytics() {
    if (gaScriptLoaded || !GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
      return;
    }
    gaScriptLoaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  function applyCookieConsent(status) {
    const isGranted = status === 'accepted';
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: isGranted ? 'granted' : 'denied',
        ad_user_data: isGranted ? 'granted' : 'denied',
        ad_personalization: isGranted ? 'granted' : 'denied',
        analytics_storage: isGranted ? 'granted' : 'denied'
      });
    }

    if (isGranted) {
      loadGoogleAnalytics();
    }
  }

  function initCookieConsent() {
    const banner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('cookieAcceptBtn');
    const rejectBtn = document.getElementById('cookieRejectBtn');
    const openPrefsBtns = document.querySelectorAll('#openCookiePrefs, .open-cookie-prefs');

    let savedConsent = null;
    try {
      savedConsent = localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch (e) {
      savedConsent = null;
    }

    if (savedConsent === 'accepted' || savedConsent === 'rejected') {
      applyCookieConsent(savedConsent);
      if (banner) banner.hidden = true;
    } else if (banner) {
      banner.hidden = false;
    }

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        try { localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted'); } catch (e) {}
        applyCookieConsent('accepted');
        if (banner) banner.hidden = true;
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', function () {
        try { localStorage.setItem(CONSENT_STORAGE_KEY, 'rejected'); } catch (e) {}
        applyCookieConsent('rejected');
        if (banner) banner.hidden = true;
      });
    }

    openPrefsBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (banner) {
          banner.hidden = false;
          banner.focus();
        }
      });
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('primaryNav');
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      const icon = item.querySelector('.faq-icon');
      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';

        items.forEach(function (otherItem) {
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherAns = otherItem.querySelector('.faq-answer');
          const otherIcon = otherItem.querySelector('.faq-icon');
          if (otherBtn && otherAns) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherAns.hidden = true;
            if (otherIcon) otherIcon.textContent = '+';
          }
        });

        if (!isExpanded) {
          btn.setAttribute('aria-expanded', 'true');
          answer.hidden = false;
          if (icon) icon.textContent = '−';
        }
      });
    });
  }

  function initScrollControls() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const topLinks = document.querySelectorAll('a[href="#top"]');

    topLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    });

    if (!scrollTopBtn) return;

    function toggleScrollBtn() {
      if (window.scrollY > 360) {
        scrollTopBtn.hidden = false;
      } else {
        scrollTopBtn.hidden = true;
      }
    }

    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCookieConsent();
    initMobileMenu();
    initFaqAccordion();
    initScrollControls();
  });
})();
