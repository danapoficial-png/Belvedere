/* La fecha de retirada se configura en data-expires (primer día sin aviso).
   Se usa la fecha de Suiza aunque el visitante esté en otro país. */
(() => {
  'use strict';
  const notice = document.getElementById('holidayHours');
  if (!notice || !notice.dataset.expires) return;
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  function updateVisibility() {
    const parts = Object.fromEntries(formatter.formatToParts(new Date())
      .filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
    const today = parts.year + '-' + parts.month + '-' + parts.day;
    notice.hidden = today >= notice.dataset.expires;
  }
  updateVisibility();
  document.addEventListener('visibilitychange', updateVisibility);
  window.setInterval(updateVisibility, 60000);
})();
