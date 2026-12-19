/* 16 Bits — Google Analytics 4 (G-9PQFVWRFF9) with prior consent.
   Nothing from Google loads, and no _ga cookie is set, until the visitor accepts. */
(function () {
  'use strict';
  var MEASUREMENT_ID = 'G-9PQFVWRFF9';
  var STORAGE_KEY = '16bits-analytics-consent';
  var loaded = false;

  function storedChoice() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveChoice(choice) {
    try { window.localStorage.setItem(STORAGE_KEY, choice); } catch (e) {}
  }
  function clearGaCookies() {
    document.cookie.split(';').forEach(function (part) {
      var name = part.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        document.cookie = name + '=; Max-Age=0; path=/';
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + window.location.hostname;
      }
    });
  }
  function loadAnalytics() {
    if (loaded || !/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID)) return;
    loaded = true;
    window['ga-disable-' + MEASUREMENT_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    document.head.appendChild(script);
  }
  function stopAnalytics() {
    window['ga-disable-' + MEASUREMENT_ID] = true;
    clearGaCookies();
  }

  function showBanner() {
    if (document.getElementById('cookie-banner')) return;
    var banner = document.createElement('section');
    banner.id = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.innerHTML =
      '<p style="margin:0 0 8px;font-weight:700">A quick cookie choice 🍪</p>' +
      '<p style="margin:0 0 14px;line-height:1.5">We would like to use Google Analytics to simply count visits and see which products people look at, so we can improve our little shop. ' +
      'We never sell your data, and nothing is tracked unless you say yes. You can change your mind at any time. ' +
      '<a href="privacy.html" style="color:inherit;text-decoration:underline">Read our privacy policy</a>.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" id="cookie-accept" style="flex:1 1 140px;padding:12px 16px;border:2px solid #1f2937;border-radius:10px;background:#1f2937;color:#fff;font:inherit;font-weight:700;cursor:pointer">Accept</button>' +
      '<button type="button" id="cookie-decline" style="flex:1 1 140px;padding:12px 16px;border:2px solid #1f2937;border-radius:10px;background:#1f2937;color:#fff;font:inherit;font-weight:700;cursor:pointer">Decline</button>' +
      '</div>';
    banner.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#fff;color:#1f2937;border:1px solid #d1d5db;border-radius:16px;padding:18px;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.18);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px';
    document.body.appendChild(banner);
    document.getElementById('cookie-accept').addEventListener('click', function () {
      saveChoice('accepted');
      banner.remove();
      loadAnalytics();
    });
    document.getElementById('cookie-decline').addEventListener('click', function () {
      saveChoice('declined');
      banner.remove();
      stopAnalytics();
    });
  }

  function init() {
    var choice = storedChoice();
    if (choice === 'accepted') loadAnalytics();
    else if (choice !== 'declined') showBanner();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        showBanner();
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
