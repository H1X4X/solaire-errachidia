/* Solaire Errachidia — formulaire de devis (Supabase) + calculateur d'estimation */
(function () {
  var OWNER_EMAIL = 'laazizhabib7@gmail.com';
  var SUPA_URL = 'https://qlenxfxczqawwhxugdtx.supabase.co';
  var SUPA_KEY = 'sb_publishable_Ug1Fc6PlwIsR4J9i95CEHg_XaRkneJv';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Formulaire de devis ---------- */
  document.querySelectorAll('form.lead-form').forEach(function (form) {
    var pageField = form.querySelector('[name="page"]');
    if (pageField && !pageField.value) pageField.value = document.title;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      var btn = form.querySelector('button[type="submit"]');
      var data = {};
      new FormData(form).forEach(function (value, key) { data[key] = String(value || '').trim(); });

      if (!data.nom || !data.telephone || !data.ville) {
        if (msg) { msg.className = 'form-msg ko'; msg.textContent = 'Merci de renseigner votre nom, votre téléphone et votre ville.'; }
        return;
      }
      if (data._honey) return; // bot

      var projet = data.projet || 'Projet solaire';

      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Envoi en cours…'; }
      if (msg) { msg.className = 'form-msg'; msg.textContent = ''; }

      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 12000);

      fetch(SUPA_URL + '/rest/v1/solaire_leads', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'apikey': SUPA_KEY,
          'Authorization': 'Bearer ' + SUPA_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          nom: data.nom,
          telephone: data.telephone,
          ville: data.ville,
          projet: projet,
          facture: data.facture || '',
          message: data.message || '',
          page: data.page || window.location.href,
          source: 'solaire-errachidia'
        })
      }).then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.innerHTML = '<div class="thanks">' +
          '<h3>Merci, votre demande est bien envoyée ✅</h3>' +
          '<p>Un installateur partenaire de votre région vous recontacte sous 24 h ouvrées pour organiser une visite technique et établir un devis gratuit.</p>' +
          '<p class="small" style="margin-top:10px">Besoin d’une réponse plus rapide ? Écrivez-nous à <a href="mailto:' + OWNER_EMAIL + '" style="color:var(--sun);font-weight:700">' + OWNER_EMAIL + '</a>.</p>' +
          '</div>';
      }).catch(function () {
        clearTimeout(timer);
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Envoyer ma demande'; }
        var subject = 'Demande de devis solaire — ' + projet + ' — ' + data.ville;
        var mailto = 'mailto:' + OWNER_EMAIL +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(
            'Bonjour,\n\nJe souhaite recevoir un devis pour : ' + projet + '.\n\n' +
            'Nom : ' + data.nom + '\nTéléphone : ' + data.telephone + '\nVille : ' + data.ville +
            '\nFacture mensuelle : ' + (data.facture || 'non précisée') +
            '\nMessage : ' + (data.message || '') + '\n\nMerci !'
          );
        if (msg) {
          msg.className = 'form-msg ko';
          msg.innerHTML = 'L’envoi a échoué. <a href="' + esc(mailto) + '" style="text-decoration:underline;color:inherit">Cliquez ici pour envoyer votre demande par e-mail</a> ou réessayez.';
        }
      });
    });
  });

  /* ---------- Calculateur d'estimation solaire ---------- */
  var calc = document.getElementById('calc');
  if (calc) {
    var billInput = document.getElementById('calcBill');
    var billLabel = document.getElementById('calcBillLabel');
    var outKwc = document.getElementById('calcKwc');
    var outPrice = document.getElementById('calcPrice');
    var outSave = document.getElementById('calcSave');
    var outPayback = document.getElementById('calcPayback');

    function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    function update() {
      var bill = Number(billInput.value) || 800;
      billLabel.textContent = fmt(bill) + ' MAD / mois';
      var kwhMonth = bill / 1.3;
      var kwc = (kwhMonth / 30) / 4.6 * 0.78;
      kwc = Math.max(1.5, Math.min(12, Math.round(kwc * 2) / 2));
      var low = Math.round(kwc * 8500 / 1000) * 1000;
      var high = Math.round(kwc * 12000 / 1000) * 1000;
      var yearlyKwh = kwc * 1650 * 0.78;
      var saveLow = yearlyKwh * 1.15;
      var saveHigh = yearlyKwh * 1.45;
      var payback = ((low + high) / 2) / ((saveLow + saveHigh) / 2);
      outKwc.textContent = '≈ ' + String(kwc).replace('.', ',') + ' kWc';
      outPrice.textContent = fmt(low) + ' – ' + fmt(high) + ' MAD';
      outSave.textContent = fmt(saveLow) + ' – ' + fmt(saveHigh) + ' MAD / an';
      outPayback.textContent = '≈ ' + String(Math.round(payback * 10) / 10).replace('.', ',') + ' ans';
    }
    billInput.addEventListener('input', update);
    update();
  }
})();
