// All actions start as working links. The visit preferences only change the editable
// WhatsApp draft. It never reserves a time or sends anything on the visitor's behalf.
const behavior = `
(function () {
  if (window.none32Ready) return;
  window.none32Ready = true;
  function syncRequest(control) {
    const home = control.closest('.n32');
    const day = home.querySelector('#visit-day');
    const topic = home.querySelector('#visit-interest');
    const es = home.lang === 'es';
    home.querySelectorAll('[data-estimate]').forEach(function (copy) {
      copy.hidden = copy.dataset.estimate !== topic.value;
    });
    let draft = day.value;
    if (topic.value !== 'visit') {
      const treatment = topic.selectedOptions[0].textContent.toLowerCase();
      const date = day.selectedOptions[0].textContent;
      const when = day.selectedIndex === 0 ? '' : es ? ' para el ' + date.toLowerCase() : ' on ' + date;
      const text = es
        ? 'Hola, NONE32. Vi su página y me interesa una valoración para ' + treatment + '. ¿Qué horarios tienen disponibles' + when + ' y cuál sería el costo de la consulta?'
        : 'Hi NONE32, I saw your website and would like a consultation for ' + treatment + '. What times are available' + when + ' and what would the consultation cost?';
      draft = day.value.split('?')[0] + '?text=' + encodeURIComponent(text);
    }
    home.querySelectorAll('a[data-visit]').forEach(function (action) {
      if (action.closest('.n32-fee')) action.href = day.value;
      else if (topic.selectedIndex || day.selectedIndex || !action.dataset.visit) action.href = draft;
      else action.href = action.dataset.visit;
    });
  }
  document.addEventListener('change', function (event) {
    if (event.target.matches('.n32-request select')) syncRequest(event.target);
  });
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.n32-request #visit-day').forEach(syncRequest);
  });
  document.addEventListener('click', function (event) {
    const menu = document.querySelector('.n32-menu[open]');
    if (menu && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
  });
  document.addEventListener('keydown', function (event) {
    const menu = document.querySelector('.n32-menu[open]');
    if (event.key === 'Escape' && menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
`;

export function ClinicBehavior() {
  return <script id="clinic-behavior" dangerouslySetInnerHTML={{ __html: behavior }} />;
}
