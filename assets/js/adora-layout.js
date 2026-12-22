/* ADORA : comportement du menu commun (27/10/2026)
   Bureau : sous-menus au survol, au clic et au clavier (Échap ferme).
   Mobile : bouton menu + sous-menus en accordéon. */
(function () {
  'use strict';

  function init() {
    var nav = document.querySelector('.anav');
    if (!nav) { return; }
    var burger = nav.querySelector('.anav-burger');
    var items = Array.prototype.slice.call(nav.querySelectorAll('.anav-item'));
    var mobile = window.matchMedia('(max-width: 900px)');

    function setOpen(item, open) {
      var trigger = item.querySelector('.anav-trigger');
      if (!trigger || trigger.tagName !== 'BUTTON') { return; }
      item.classList.toggle('is-open', open);
      item.classList.remove('is-closed');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function closeAll(except) {
      items.forEach(function (it) { if (it !== except) { setOpen(it, false); } });
    }

    items.forEach(function (item) {
      var trigger = item.querySelector('.anav-trigger');
      if (!trigger || trigger.tagName !== 'BUTTON') { return; }
      trigger.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        if (!mobile.matches) { closeAll(item); }
        setOpen(item, open);
        if (!open && !mobile.matches) { item.classList.add('is-closed'); }
      });
      item.addEventListener('mouseleave', function () {
        if (mobile.matches) { return; }
        setOpen(item, false);
      });
      item.addEventListener('focusout', function (ev) {
        if (mobile.matches) { return; }
        if (!item.contains(ev.relatedTarget)) { setOpen(item, false); }
      });
      item.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          setOpen(item, false);
          if (!mobile.matches) { item.classList.add('is-closed'); }
          trigger.focus();
        }
      });
    });

    document.addEventListener('click', function (ev) {
      if (!mobile.matches && !nav.contains(ev.target)) { closeAll(null); }
    });

    if (burger) {
      burger.addEventListener('click', function () {
        var open = !nav.classList.contains('is-open');
        nav.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      });
      nav.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && mobile.matches && nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          burger.setAttribute('aria-label', 'Ouvrir le menu');
          burger.focus();
        }
      });
    }

    // Liens d'ancre du menu : refermer le menu mobile après le clic
    Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
      a.addEventListener('click', function () {
        if (mobile.matches && burger) {
          nav.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          burger.setAttribute('aria-label', 'Ouvrir le menu');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ADORA MESURE : clics sur les boutons (data-ev) et envoi du formulaire Tally, comptés dans
// Google Analytics seulement si le visiteur l'a accepté (gtag est bloqué sinon).
(function () {
  function ev(name, params) {
    try { if (typeof window.gtag === 'function') { window.gtag('event', name, params); } } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-ev]') : null;
    if (a) { ev('cta_click', { cta: a.getAttribute('data-ev'), page: location.pathname }); }
  }, true);
  window.addEventListener('message', function (e) {
    var host = '';
    try { host = new URL(e.origin).hostname; } catch (x) { return; }
    if (!/(^|\.)tally\.so$/.test(host)) { return; }
    var d = e.data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } }
    if (d && d.event === 'Tally.FormSubmitted') { ev('generate_lead', { form: 'envoyer_votre_dossier' }); }
  });
})();

// ADORA BARRE MOBILE (21/12/2026) : « Appeler » et « Réserver un appel » (de 15 min) toujours à portée de pouce.
// Visible sur téléphone seulement (adora-layout.css, max-width 760px). Clics comptés via data-ev.
(function () {
  'use strict';
  var TEL = '+33672010767';
  var CAL = 'https://cal.com/aymeric-adora/decouverte?utm_source=adora-economie.fr&utm_medium=site&utm_content=barre-mobile';
  var ICON_TEL = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  var ICON_CAL = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';

  function init() {
    if (!document.body || document.querySelector('.amob')) { return; }
    var bar = document.createElement('div');
    bar.className = 'amob';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Contact rapide');
    bar.innerHTML =
      '<a class="amob-btn is-call" href="tel:' + TEL + '" data-ev="mobile_barre_appel">' + ICON_TEL + 'Appeler</a>' +
      '<a class="amob-btn is-cal" href="' + CAL + '" target="_blank" rel="noopener" data-ev="mobile_barre_rdv">' + ICON_CAL + 'Réserver un appel</a>';
    document.body.appendChild(bar);
    document.body.classList.add('has-amob');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
