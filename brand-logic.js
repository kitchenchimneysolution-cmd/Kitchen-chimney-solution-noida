(function () {
  'use strict';

  var brands = [
    { name: 'Häfele', key: 'hafele', terms: ['hafele', 'haefele', 'häfele'] },
    { name: 'Siemens', key: 'siemens', terms: ['siemens'] },
    { name: 'KAFF', key: 'kaff', terms: ['kaff'] },
    { name: 'Faber', key: 'faber', terms: ['faber'] },
    { name: 'Elica', key: 'elica', terms: ['elica'] },
    { name: 'CATA', key: 'cata', terms: ['cata'] }
  ];

  var params = new URLSearchParams(window.location.search);
  var rawKeyword = params.get('keyword') || params.get('utm_term') || params.get('search_term') || '';
  var keyword = rawKeyword.toLowerCase().replace(/[+_-]+/g, ' ').trim();
  var brandParam = (params.get('brand') || '').toLowerCase().trim();
  var selected = brands.find(function (brand) {
    return brand.key === brandParam || brand.terms.some(function (term) {
      return new RegExp('(^|[^a-z])' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)', 'i').test(keyword);
    });
  });

  if (!selected) return;

  var pageTitle = selected.name + ' Chimney Cleaning & Repair Service in Noida | Kitchen Chimney Solution';
  document.title = pageTitle;

  var meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.content = selected.name + ' chimney cleaning, repair, gas stove and hob service enquiries in Noida. Share your appliance model and issue with Kitchen Chimney Solution.';
  }

  var homeHeading = document.querySelector('.billboard-message h1');
  if (homeHeading) homeHeading.textContent = selected.name.toUpperCase() + ' CHIMNEY SERVICE';

  var areaHeading = document.querySelector('main .hero h1');
  if (areaHeading) {
    var originalHeading = areaHeading.textContent.trim();
    if (!/^' + 'PLACEHOLDER' + '$/.test(originalHeading)) {
      areaHeading.textContent = selected.name + ' ' + originalHeading.replace(/^.*?(?=Chimney|Kitchen)/i, '');
    }
  }

  document.querySelectorAll('.brand-pill').forEach(function (el) {
    if (el.textContent.toLowerCase().indexOf(selected.key) !== -1) {
      el.style.borderColor = '#ff8a32';
      el.style.background = '#fff5ec';
      el.setAttribute('aria-current', 'true');
    }
  });

  var host = document.querySelector('.billboard-screen') || document.querySelector('.hero .tag');
  if (host && !document.querySelector('.dynamic-brand-chip')) {
    var chip = document.createElement('span');
    chip.className = 'dynamic-brand-chip';
    chip.textContent = selected.name + ' selected';
    chip.setAttribute('aria-label', selected.name + ' selected brand');
    chip.style.cssText = 'display:inline-flex;position:relative;z-index:5;margin:5px auto;padding:5px 13px;border:1px solid #ffbf91;border-radius:7px;background:#fff;color:#101c35;font:800 14px Arial,sans-serif';
    host.appendChild(chip);
  }

  // Pass the detected brand and keyword into enquiry forms and booking actions.
  document.querySelectorAll('form').forEach(function (form) {
    [['brand', selected.name], ['keyword', rawKeyword]].forEach(function (entry) {
      var field = form.querySelector('[name="' + entry[0] + '"]');
      if (!field) {
        field = document.createElement('input');
        field.type = 'hidden';
        field.name = entry[0];
        form.appendChild(field);
      }
      field.value = entry[1];
    });
  });

  document.querySelectorAll('[data-book]').forEach(function (button) {
    button.dataset.brand = selected.name;
    button.dataset.keyword = rawKeyword;
  });

  // Keep the detected brand on internal area links so the destination page stays brand-specific.
  document.querySelectorAll('a[href^="/noida/"], a[href="/"], a[href^="/areas/"]').forEach(function (link) {
    try {
      var target = new URL(link.href, window.location.origin);
      if (target.origin !== window.location.origin) return;
      target.searchParams.set('brand', selected.key);
      if (rawKeyword) target.searchParams.set('keyword', rawKeyword);
      link.href = target.pathname + target.search + target.hash;
    } catch (error) {}
  });

  // Save a small attribution record locally and emit an analytics event when GA4 is installed.
  var record = {
    brand: selected.name,
    brand_key: selected.key,
    keyword: rawKeyword,
    landing_page: window.location.pathname,
    detected_at: new Date().toISOString()
  };

  try {
    sessionStorage.setItem('kcs_selected_brand', selected.name);
    sessionStorage.setItem('kcs_matched_keyword', rawKeyword);
    localStorage.setItem('kcs_last_brand_attribution', JSON.stringify(record));
  } catch (error) {}

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'kcs_brand_detected',
    brand: selected.name,
    brand_key: selected.key,
    search_keyword: rawKeyword,
    landing_page: window.location.pathname
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'brand_landing_detected', {
      brand: selected.name,
      search_keyword: rawKeyword,
      page_path: window.location.pathname
    });
  }

  document.documentElement.setAttribute('data-kcs-brand', selected.key);
})();