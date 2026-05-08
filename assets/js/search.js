(function() {
  'use strict';

  const input = document.getElementById('dictionary-search');
  const results = document.getElementById('search-results');
  const counter = document.getElementById('search-counter');
  if (!input || !results) return;

  let index = null;
  let indexLoading = null;

  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (indexLoading) return indexLoading;
    indexLoading = fetch('search-index.json')
      .then(r => r.json())
      .then(data => { index = data; return data; })
      .catch(err => { console.error('Search index load failed:', err); return []; });
    return indexLoading;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function highlight(headword, query) {
    const safe = escapeHtml(headword);
    if (!query) return safe;
    const q = escapeHtml(query);
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function search(query) {
    query = query.trim();
    if (!query || query.length < 2) {
      results.innerHTML = '';
      if (counter) counter.textContent = '';
      return;
    }
    loadIndex().then(idx => {
      const q = query.toLowerCase();
      // First: entries that START with the query (priority); then: entries that contain it
      const starts = [];
      const contains = [];
      for (const e of idx) {
        const lh = e.h.toLowerCase();
        if (lh.startsWith(q)) starts.push(e);
        else if (lh.includes(q)) contains.push(e);
      }
      const matches = starts.concat(contains).slice(0, 100);
      if (matches.length === 0) {
        results.innerHTML = '<p style="color:#6a737d;font-style:italic;margin:0;">No matches found.</p>';
        if (counter) counter.textContent = '0 matches';
        return;
      }
      const html = '<ul class="search-results-list">' + matches.map(m =>
        '<li><a href="' + escapeHtml(m.f) + '#' + escapeHtml(m.a) + '">' +
        highlight(m.h, query) + '</a></li>'
      ).join('') + '</ul>';
      results.innerHTML = html;
      const total = starts.length + contains.length;
      if (counter) counter.textContent = total + (total === 1 ? ' match' : ' matches') + (total > 100 ? ' (showing 100)' : '');
    });
  }

  let debounceTimer;
  input.addEventListener('input', function(e) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => search(e.target.value), 80);
  });

  // Pre-load index on focus to make first keystroke feel instant
  input.addEventListener('focus', loadIndex, { once: true });
})();
