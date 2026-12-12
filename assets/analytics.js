(() => {
  const id = 'G-EMS922XZCK';
  const key = 'analytics-consent';
  let choice;
  try { choice = localStorage.getItem(key); } catch (_) { choice = null; }
  let loaded = false;

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  const banner = document.createElement('div');
  banner.className = 'analytics-consent';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Analytics cookies');
  banner.innerHTML = '<p>May I use Google Analytics cookies to understand how this site is used? <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a>.</p><div><button type="button" data-accept>Accept</button><button type="button" data-reject>Reject</button></div>';
  document.body.appendChild(banner);
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Cookie settings';
  document.body.appendChild(settings);
  banner.hidden = !!choice;
  settings.addEventListener('click', () => { banner.hidden = false; });

  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    banner.hidden = true;
    if (value === 'accepted') {
      loadAnalytics();
    } else if (loaded) {
      window['ga-disable-' + id] = true;
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name === '_ga' || name.startsWith('_ga_')) {
          document.cookie = name + '=; Max-Age=0; path=/';
          document.cookie = name + '=; Max-Age=0; path=/; domain=kkugot.com';
        }
      }
      window.location.reload();
    }
  }
  banner.querySelector('[data-accept]').addEventListener('click', () => save('accepted'));
  banner.querySelector('[data-reject]').addEventListener('click', () => save('rejected'));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (choice === 'accepted' && link && link.href === 'https://cal.com/kkugot') {
      window.gtag('event', 'book_meeting_click', { transport_type: 'beacon' });
    }
  });
  if (choice === 'accepted') loadAnalytics();
})();
