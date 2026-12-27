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
    // Keep the original Markdown output intact until every story can be rendered.
    var original = section.querySelector('.original-issue');
    var content = original.cloneNode(true);
    var category = '';
    var stories = [];
    content.querySelectorAll('h2, a[id^="item-"]').forEach(function (node) {
      if (node.matches('h2')) {
        category = node.textContent.trim();
        return;
      }
      var story = collectStory(node);
      if (story) story.category = category;
      stories.push(story);
    });
    if (!stories.length || stories.some(function (story) { return !story; })) return;
    var grouped = new Set(stories.map(function (story) { return story.category; })).size > 1;

    var lead = section.querySelector('.action');
    var list = panel.querySelector('.story-list');
    var filters = panel.querySelector('.filters');
    var labels = panel.dataset;
    var rows = stories.map(function (story, i) {
      var row = document.createElement('details');
      row.className = 'story';
      row.id = story.id;
      var summary = document.createElement('summary');
      summary.append(
        element('span', 'rank', String(i + 1).padStart(2, '0')),
        element('strong', 'headline', story.title),
        element('span', 'source', story.source),
        element('span', 'score', story.score)
      );
      if (grouped && story.category) story.copy.prepend(element('strong', 'category', story.category));
      if (story.original) {
        var links = element('div', 'story-links', '');
        story.original.textContent = labels.original;
        story.original.appendChild(lead.querySelector('.arrow').cloneNode(true));
        links.appendChild(story.original);
        story.copy.appendChild(links);
      }
      row.append(summary, story.copy);
      list.appendChild(row);
      return row;
    });

    function filterBy(source) {
      var count = 0;
      rows.forEach(function (row, i) {
        row.hidden = !!source && stories[i].source !== source;
        if (row.hidden) row.open = false;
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
    filters.hidden = sources.size < 2;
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
    lead.hash = first.id;

    // Preserve existing links from feeds, bookmarks and the other language edition.
    function reveal(hash) {
      var target = document.getElementById(hash.slice(1));
      if (!target || !target.matches('.story') || !list.contains(target)) return;
      if (target.hidden) filterBy('');
      target.open = true;
      target.querySelector('summary').focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }

    filterBy('');
    original.remove();
    section.querySelector('.cover').hidden = false;
    panel.hidden = false;
    // A copied URL opens the current story without adding a history entry per click.
    list.addEventListener('toggle', function (event) {
      var row = event.target;
      if (!row.matches('.story')) return;
      if (!row.open && location.hash !== '#' + row.id) return;
      var url = new URL(location.href);
      url.hash = row.open ? row.id : '';
      history.replaceState(history.state, '', url);
    }, true);
    lead.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      reveal(lead.hash);
    });
    window.addEventListener('hashchange', function () { reveal(location.hash); });
    if (location.hash) reveal(location.hash);
  }

  renderIssue(document.querySelector('.issue'));
})();
