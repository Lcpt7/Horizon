(function () {
  'use strict';

  function remember(code) {
    try { localStorage.setItem('horizon-lang', code); } catch (e) { /* Storage is optional. */ }
  }

  function languageNav(nav, languages, current, onSelect) {
    if (languages.length < 2) return;
    languages.forEach(function (lang) {
      var active = current === lang.code;
      var link = document.createElement(active ? 'span' : lang.url ? 'a' : 'button');
      link.textContent = lang.code === 'en' ? 'EN' : lang.name;
      link.lang = lang.code;
      link.title = lang.name;
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else if (lang.url) {
        link.href = lang.url;
        link.hreflang = lang.code;
      } else {
        link.type = 'button';
        link.addEventListener('click', function () { onSelect(lang.code); });
      }
      nav.appendChild(link);
    });
  }

  function home(editions) {
    var languages = editions.map(function (edition) {
      return { code: edition.lang, name: edition.dataset.name };
    });
    function show(code) {
      var selected = editions.find(function (edition) { return edition.lang === code; }) || editions[0];
      document.documentElement.lang = selected.lang;
      document.documentElement.dir = selected.dir;
      editions.forEach(function (edition) { edition.hidden = edition !== selected; });
      return selected;
    }
    var saved;
    try { saved = localStorage.getItem('horizon-lang'); } catch (e) { /* Use the first edition. */ }
    show(saved);
    editions.forEach(function (edition) {
      languageNav(edition.querySelector('.languages'), languages, edition.lang, function (code) {
        remember(code);
        var active = show(code).querySelector('.languages [aria-current]');
        active.tabIndex = -1;
        active.focus({ preventScroll: true });
      });
    });
  }

  function issueLanguages(indexMeta) {
    var day = document.querySelector('meta[name="horizon-page-lang"]').dataset.day;
    var nav = document.querySelector('.languages');
    remember(document.documentElement.lang);
    fetch(indexMeta.content)
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (index) {
        if (!index) return;
        var versions = new Map();
        index.posts.forEach(function (row) {
          if (row[0] === day) versions.set(row[1], row[2]);
        });
        var choices = index.languages.filter(function (lang) { return versions.has(lang.code); });
        choices.forEach(function (lang) { lang.url = versions.get(lang.code); });
        languageNav(nav, choices, document.documentElement.lang);
        function keepAnchor() {
          nav.querySelectorAll('a').forEach(function (link) {
            link.hash = location.hash.startsWith('#item-') ? location.hash : '';
          });
        }
        keepAnchor();
        window.addEventListener('hashchange', keepAnchor);
        // Read the new fragment after the story's toggle handler has run.
        document.querySelector('.story-list').addEventListener('toggle', function () {
          requestAnimationFrame(keepAnchor);
        }, true);
      })
      .catch(function () { /* The current issue remains readable offline. */ });
  }

  function buildOutline(aside) {
    var headings = document.querySelectorAll('.manual article h2[id]');
    if (headings.length < 2) return;
    var list = aside.querySelector('ol');
    headings.forEach(function (heading) {
      var link = document.createElement('a');
      link.textContent = heading.textContent;
      link.href = '#' + encodeURIComponent(heading.id);
      var item = document.createElement('li');
      item.appendChild(link);
      list.appendChild(item);
    });
    aside.hidden = false;
  }

  var editions = Array.from(document.querySelectorAll('.edition'));
  if (editions.length) home(editions);
  var index = document.querySelector('meta[name="horizon-lang-index"]');
  if (index) issueLanguages(index);
  var outline = document.querySelector('.outline');
  if (outline) buildOutline(outline);
  document.addEventListener('click', function (event) {
    var link = event.target.closest('.languages a[hreflang]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) remember(link.hreflang);
  });
})();
