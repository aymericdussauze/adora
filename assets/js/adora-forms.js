/* ADORA : envoi des petits formulaires (lettre, benchmark) vers Formspree.
   Un formulaire porte data-formspree="URL" ; un champ requis vide bloque l'envoi. */
(function () {
  'use strict';
  function msg(form, text, ok) {
    var el = form.querySelector('.rf-form-msg');
    if (!el) { return; }
    el.textContent = text;
    el.className = 'rf-form-msg ' + (ok ? 'is-ok' : 'is-err');
  }
  document.querySelectorAll('form[data-formspree]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var bad = Array.prototype.find.call(form.elements, function (f) { return f.willValidate && !f.checkValidity(); });
      if (bad) {
        msg(form, bad.type === 'email' ? 'Saisissez une adresse email complète, par exemple prenom@domaine.fr.' : 'Complétez les champs obligatoires.', false);
        bad.focus();
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      var label = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Envoi…'; }
      fetch(form.getAttribute('data-formspree'), { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (!r.ok) { throw new Error(String(r.status)); }
          Array.prototype.forEach.call(form.querySelectorAll('.rf-field,.rf-check,button[type="submit"]'), function (n) { n.hidden = true; n.style.display = 'none'; });
          msg(form, form.getAttribute('data-ok') || 'C\u2019est noté, merci.', true);
          try { if (typeof window.gtag === 'function') { window.gtag('event', 'form_submit', { form_id: form.getAttribute('data-ev') || 'form' }); } } catch (e) {}
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          msg(form, 'L\u2019envoi n\u2019a pas abouti. Réessayez dans un instant ou écrivez à contact@adora-economie.fr.', false);
        });
    });
  });
})();
