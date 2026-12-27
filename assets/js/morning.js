(function () {
  'use strict';

  var sourceNames = {
    github: 'GitHub', hackernews: 'Hacker News', hn: 'Hacker News', telegram: 'Telegram',
    rss: 'RSS', reddit: 'Reddit', twitter: 'X', openbb: 'OpenBB', ossinsight: 'OSS Insight',
    gdelt: 'GDELT', google_news: 'Google News'
  };

  function element(tag, className, text) {
    var node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  // Use the digest's own anchors and rendered markup, including primary text,
  // discussion links, RTL isolation, references and any custom profile blocks.
  function collectStory(anchor) {
    var marker = anchor.parentElement && anchor.parentElement.matches('p') ? anchor.parentElement : anchor;
    var heading = marker.nextElementSibling;
    if (!heading || !heading.matches('h2,h3')) return null;

    var parts = heading.textContent.match(/^([\s\S]+?)\s*⭐\uFE0F?\s*(\d+(?:\.\d+)?)\/10\s*$/);
    var title = (parts ? parts[1] : heading.textContent).trim();
    if (!title) return null;

    var copy = element('div', 'story-copy', '');
    var source = '';
    var summary = '';
    var node = heading.nextElementSibling;
    while (node && !node.matches('hr,h2,h3,a[id^="item-"]') && !node.querySelector('a[id^="item-"]')) {
      var next = node.nextElementSibling;
      var text = node.textContent.trim();
      var match = text.match(/^([a-z_]+)\s*·/i);
      if (match) {
        node.classList.add('source-line');
        source = sourceNames[match[1].toLowerCase()] || match[1];
      } else if (node.matches('p') && !summary && !source) {
        summary = text;
      }
      copy.appendChild(node);
      node = next;
    }

    return { id: anchor.id, title: title, score: parts ? parts[2] : '', summary: summary,
      source: source, copy: copy, original: heading.querySelector('a[href]') };
  }

  function renderIssue(section) {
    var panel = section.querySelector('.stories');
    if (!panel) return;
    var content = panel.querySelector('template').content;
    var stories = Array.from(content.querySelectorAll('a[id^="item-"]'), collectStory).filter(Boolean);
    if (!stories.length) return; // Keep the dated full-issue link for other formats.

    var lead = section.querySelector('.read-lead');
    var list = panel.querySelector('.story-list');
    var filters = panel.querySelector('.filters');
    var labels = panel.dataset;
    var rows = stories.map(function (story, i) {
      var row = document.createElement('details');
      row.className = 'story';
      var summary = document.createElement('summary');
      summary.append(
        element('span', 'rank', String(i + 1).padStart(2, '0')),
        element('strong', 'headline', story.title),
        element('span', 'source', story.source),
        element('span', 'score', story.score)
      );
      var links = element('div', 'story-links', '');
      if (story.original) {
        story.original.textContent = labels.original + ' ↗';
        links.appendChild(story.original);
      }
      var permalink = element('a', 'permalink', labels.story + ' ↗');
      permalink.href = lead.href + '#' + story.id;
      links.appendChild(permalink);
      story.copy.appendChild(links);
      row.append(summary, story.copy);
      list.appendChild(row);
      return row;
    });

    function filterBy(source) {
      var count = 0;
      rows.forEach(function (row, i) {
        row.hidden = !!source && stories[i].source !== source;
        if (!row.hidden) count++;
      });
      filters.querySelectorAll('button').forEach(function (button) {
        button.setAttribute('aria-pressed', button.dataset.source === source);
      });
      panel.querySelector('.total').textContent = count;
    }

    var sources = new Set(stories.map(function (story) { return story.source; }).filter(Boolean));
    sources.forEach(function (source) {
      var button = element('button', '', source);
      button.type = 'button';
      button.dataset.source = source;
      filters.appendChild(button);
    });
    filters.hidden = !sources.size;
    filters.addEventListener('click', function (event) {
      var next = event.target;
      if (!next.matches('button') || next.getAttribute('aria-pressed') === 'true') return;
      var current = filters.querySelector('[aria-pressed="true"]');
      var dx = current.offsetTop === next.offsetTop ? current.offsetLeft - next.offsetLeft : 0;
      next.style.setProperty('--slide', dx + 'px');
      filterBy(next.dataset.source);
    });

    var first = stories[0];
    section.querySelector('.cover h1').textContent = first.title;
    var intro = section.querySelector('.cover p');
    var sentence = first.summary.match(/^.+?(?:[。！？]|[.!?؟](?=\s|$))/);
    intro.textContent = sentence ? sentence[0] : first.summary;
    intro.hidden = !first.summary;
    lead.querySelector('span').textContent = labels.read;
    lead.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (rows[0].hidden) filterBy('');
      rows[0].open = true;
      rows[0].querySelector('summary').focus({ preventScroll: true });
      rows[0].scrollIntoView({ block: 'start' });
    });

    filterBy('');
    panel.hidden = false;
  }

  document.querySelectorAll('.lang-section').forEach(renderIssue);
})();
