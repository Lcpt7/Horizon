(function () {
  'use strict';

  function renderHighlights(edition) {
    var section = edition.querySelector('.highlights');
    var toc = section.querySelector('template').content;
    var links = toc.querySelectorAll('a[href^="#item-"]');
    if (!links.length) return;

    var action = edition.querySelector('.front .action');
    var overview = toc.querySelector('blockquote');
    if (overview) section.querySelector('header span').textContent = overview.textContent.trim();
    var list = section.querySelector('ol');
    Array.from(links).slice(0, 5).forEach(function (link) {
      var item = document.createElement('li');
      var headline = document.createElement('a');
      headline.href = action.href + link.getAttribute('href');
      headline.textContent = link.textContent.trim();
      headline.appendChild(action.querySelector('.arrow').cloneNode(true));
      item.appendChild(headline);
      list.appendChild(item);
    });
    section.hidden = false;
  }

  // Dates are publication dates, independent of the visitor's time zone.
  function renderCalendar(edition) {
    var archive = edition.querySelector('.archive');
    var dates = archive.querySelector('.issue-dates');
    var select = archive.querySelector('select');
    var months = new Map();
    dates.querySelectorAll('time').forEach(function (time) {
      var key = time.dateTime.slice(0, 7);
      if (!months.has(key)) months.set(key, new Map());
      months.get(key).set(Number(time.dateTime.slice(8)), time.parentElement.href);
    });
    if (!months.size) return;

    var locale = edition.lang.split(/[-_]/)[0];
    if (!/^[a-z]{2,3}$/i.test(locale)) locale = 'en';
    var monthLabel = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long' });
    var weekday = new Intl.DateTimeFormat(locale, { weekday: locale === 'en' ? 'short' : 'narrow' });
    var fullDate = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
    var table = document.createElement('table');
    var head = table.createTHead().insertRow();
    for (var i = 0; i < 7; i++) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = weekday.format(new Date(2024, 0, 1 + i)); // Monday first.
      head.appendChild(th);
    }
    var body = table.createTBody();

    function draw(key) {
      var year = Number(key.slice(0, 4));
      var month = Number(key.slice(5)) - 1;
      var issues = months.get(key);
      var offset = (new Date(year, month, 1).getDay() + 6) % 7;
      var last = new Date(year, month + 1, 0).getDate();
      table.setAttribute('aria-label', select.selectedOptions[0].text);
      body.replaceChildren();
      var row;
      for (var slot = 0; slot < offset + last; slot++) {
        if (slot % 7 === 0) row = body.insertRow();
        var cell = row.insertCell();
        var day = slot - offset + 1;
        if (day < 1) continue;
        if (!issues.has(day)) {
          cell.textContent = day;
          continue;
        }
        var link = document.createElement('a');
        link.href = issues.get(day);
        link.textContent = day;
        link.setAttribute('aria-label', fullDate.format(new Date(year, month, day)));
        cell.appendChild(link);
      }
    }

    months.forEach(function (_, key) {
      select.add(new Option(monthLabel.format(new Date(key + '-01T12:00:00')), key));
    });
    select.disabled = months.size === 1;
    select.addEventListener('change', function () { draw(select.value); });
    draw(select.value);
    dates.replaceWith(table);
    select.hidden = false;
    archive.querySelector('.legend').hidden = false;
  }

  document.querySelectorAll('.edition').forEach(function (edition) {
    if (!edition.querySelector('.issue-index')) return;
    renderHighlights(edition);
    renderCalendar(edition);
  });
})();
