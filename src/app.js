import { resources, needs, references } from './data.js';

const main = document.querySelector('#main');
const $ = (s, el = document) => el.querySelector(s);
const bySlug = (slug) => resources.find(r => r.slug === slug);
const escapeHtml = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tagLabel = (tag) => ({ 'self-compassion':'Self-compassion', 'self-awareness':'Self-awareness', 'self-criticism':'Self-criticism', 'self-management':'Self-management' }[tag] || tag.replace(/\b\w/g, x => x.toUpperCase()));

function meta(resource) {
  return `<div class="meta"><span>◷ ${resource.time}</span><span>${resource.format}</span><span>${resource.category}</span></div>`;
}

function resourceCard(r) {
  return `<article class="resource-card accent-${r.accent}">
    <div class="card-top"><span class="eyebrow">${escapeHtml(r.category)}</span><span class="format-chip">${escapeHtml(r.format)}</span></div>
    <h3><a href="#resource/${r.slug}">${escapeHtml(r.title)}</a></h3>
    <p>${escapeHtml(r.description)}</p>${meta(r)}
    <a class="text-link" href="#resource/${r.slug}">Explore resource <span aria-hidden="true">→</span></a>
  </article>`;
}

function intro() {
  return `<section class="hero">
    <div class="hero-copy"><p class="eyebrow">A free, growing library for adults</p><h1>Tools for the <em>inside</em> of everyday life.</h1>
      <p class="hero-lede">Practical, evidence-informed resources to help you understand emotions, manage everyday challenges, and build emotional well-being.</p>
      <div class="button-row"><a class="button button-dark" href="#library">Explore the library <span aria-hidden="true">→</span></a><a class="button button-quiet" href="#needs">I need help with…</a></div>
      <p class="microcopy">No account. No pressure. Start wherever you are.</p>
    </div>
    <div class="hero-shape" aria-hidden="true"><div class="hero-orb orb-one"></div><div class="hero-orb orb-two"></div><div class="hero-note">A small next step<br/>still counts.</div></div>
  </section>
  <section class="warm-intro section-shell"><p class="eyebrow">A place to begin</p><h2>You do not have to have the right words before you start.</h2><p>This library offers short, self-guided tools for everyday moments: when you feel stretched thin, stuck, self-critical, or simply curious about what is going on inside. Use one tool, adapt it, and come back when useful.</p></section>`;
}

function needsSection(limit = false) {
  const entries = limit ? needs.slice(0, 6) : needs;
  return `<section id="needs" class="section-shell needs-section"><div class="section-heading"><div><p class="eyebrow">Browse by need</p><h2>What feels most present?</h2></div><p>Choose a starting point. You can change direction any time.</p></div>
  <div class="need-grid">${entries.map(n => `<a class="need-card" href="#library?need=${encodeURIComponent(n.id)}"><span class="need-icon" aria-hidden="true">${n.icon}</span><span><strong>${n.label}</strong><small>${n.text}</small></span><span class="need-arrow" aria-hidden="true">→</span></a>`).join('')}</div>
  ${limit ? '<a class="text-link all-needs" href="#needs">See all ways to start <span aria-hidden="true">→</span></a>' : ''}</section>`;
}

function featured() {
  const picks = ['emotional-first-aid','decision-fatigue','boundary-scripts'];
  return `<section class="section-shell featured"><div class="section-heading"><div><p class="eyebrow">A few places to begin</p><h2>Featured resources</h2></div><a class="text-link" href="#library">View all 12 resources <span aria-hidden="true">→</span></a></div><div class="card-grid">${picks.map(s => resourceCard(bySlug(s))).join('')}</div></section>`;
}

function aboutBlock() {
  return `<section id="about" class="about-block section-shell"><div><p class="eyebrow">About this library</p><h2>Learning skills for being human.</h2></div><div><p>Social and emotional learning (SEL) is about the practical skills that help us notice what we feel, care for ourselves, relate to others, and make choices with intention. Adult SEL matters because everyday life asks a lot of those skills.</p><p>These resources are designed for learning, reflection, and everyday well-being. They are not a substitute for professional medical or mental-health care. If you are experiencing significant or persistent distress, consider reaching out to a qualified professional or appropriate support service.</p><a class="text-link" href="#about">How to use this library <span aria-hidden="true">→</span></a></div></section>`;
}

function homePage() { return `${intro()}${needsSection(true)}${featured()}${aboutBlock()}`; }

function libraryPage(query = '') {
  const params = new URLSearchParams(query);
  const selectedNeed = params.get('need') || '';
  return `<section class="library-hero section-shell"><p class="eyebrow">The full collection</p><h1>Find a tool that meets you where you are.</h1><p>Search by a word, then narrow by need, format, or time. There is no “right” starting point.</p></section>
  <section class="library-shell section-shell" aria-label="Resource library">
    <div class="search-wrap"><label for="resource-search">Search the library</label><input id="resource-search" type="search" placeholder="Try “overwhelmed”, “work”, or “energy”" autocomplete="off" /></div>
    <div class="filter-layout"><aside class="filters" aria-label="Filter resources">
      <div class="filter-heading"><h2>Filter</h2><button class="link-button" id="clear-filters" type="button">Clear all</button></div>
      ${filterGroup('Need', ['emotions','stress','energy','decisions','relationships','self-compassion','coping','reflection','boundaries'], selectedNeed)}
      ${filterGroup('Format', ['toolkit','workbook','cards','flowchart','planner','worksheets','scripts','guide'])}
      ${filterGroup('Time', ['5 minutes','10–15 minutes','20–30 minutes','longer / self-paced'])}
    </aside><div class="library-results"><div class="results-bar" aria-live="polite"><strong id="results-count">12 resources</strong><span id="active-filter"></span></div><div class="card-grid" id="resource-results"></div><p class="empty-state" id="empty-state" hidden>No resources match those filters yet. Try a different word or clear a filter.</p></div></div>
  </section>`;
}
function filterGroup(title, values, preselected = '') {
  return `<fieldset><legend>${title}</legend>${values.map(v => { const check = preselected && (v === preselected || (v === 'stress' && preselected === 'drained')) ? ' checked' : ''; return `<label class="check-label"><input type="checkbox" value="${v}" data-filter="${title.toLowerCase()}"${check}><span>${tagLabel(v)}</span></label>`; }).join('')}</fieldset>`;
}

function activity(a) {
  if (a.type === 'steps') return `<section class="activity"><h3>${a.title}</h3><ol class="step-list">${a.steps.map(s => `<li><strong>${s[0]}</strong><p>${s[1]}</p></li>`).join('')}</ol></section>`;
  if (a.type === 'checklist') return `<section class="activity"><h3>${a.title}</h3><div class="checklist">${a.items.map((x,i) => `<label><input type="checkbox" data-save="${i}"><span>${x}</span></label>`).join('')}</div></section>`;
  if (a.type === 'inputs') return `<section class="activity worksheet"><h3>${a.title}</h3>${a.prompts.map((p,i) => `<label>${p}<textarea rows="2" placeholder="Write here…" data-save="input-${i}"></textarea></label>`).join('')}</section>`;
  if (a.type === 'menu') return `<section class="activity"><h3>${a.title}</h3><div class="menu-grid">${a.groups.map(g => `<div><h4>${g[0]}</h4><ul>${g[1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
  if (a.type === 'emotionCards') return `<section class="activity"><div class="activity-title-row"><h3>${a.title}</h3><label class="mini-search">Filter cards <input type="search" id="emotion-search" placeholder="e.g. calm"></label></div><div class="emotion-filters" role="group" aria-label="Filter emotions"><button data-emotion-filter="all" class="selected" type="button">All</button><button data-emotion-filter="pleasant" type="button">Pleasant</button><button data-emotion-filter="unpleasant" type="button">Unpleasant</button><button data-emotion-filter="high" type="button">High energy</button><button data-emotion-filter="low" type="button">Low energy</button></div><div class="emotion-grid">${a.cards.map(c => `<details class="emotion-card" data-emotion="${c[5]} ${c[6]}"><summary><span>${c[0]}</span><small>${c[5]} · ${c[6]} energy</small></summary><p>${c[1]}</p><dl><dt>May feel like</dt><dd>${c[2]}</dd><dt>Might point toward</dt><dd>${c[3]}</dd><dt>Try asking</dt><dd>${c[4]}</dd></dl></details>`).join('')}</div></section>`;
  if (a.type === 'compare') return `<section class="activity compare"><h3>${a.title}</h3><div><label>${a.left}<textarea rows="4" placeholder="Write here…"></textarea></label><span aria-hidden="true">→</span><label>${a.right}<textarea rows="4" placeholder="Write here…"></textarea></label></div></section>`;
  if (a.type === 'modules') return `<section class="activity"><h3>${a.title}</h3><div class="module-grid">${a.modules.map((m,i) => `<div><span>0${i+1}</span><h4>${m[0]}</h4><p>${m[1]}</p></div>`).join('')}</div></section>`;
  if (a.type === 'energy') return `<section class="activity energy"><h3>${a.title}</h3><p>Mark the level that feels closest today. There is no score to achieve.</p>${['Physical energy','Mental energy','Emotional energy','Social energy','Environmental energy'].map((x,i) => `<fieldset><legend>${x}</legend>${['Low','Medium','High'].map(v => `<label><input type="radio" name="energy-${i}" value="${v}">${v}</label>`).join('')}</fieldset>`).join('')}</section>`;
  if (a.type === 'flowchart') return `<section class="activity flow"><h3>${a.title}</h3><label for="flow-select">I feel…</label><select id="flow-select"><option value="">Choose one</option>${Object.keys(a.flows).map(k => `<option>${k}</option>`).join('')}</select><div id="flow-result" aria-live="polite"><p>Choose a feeling to see a gentle path forward.</p></div></section>`;
  if (a.type === 'coping') return `<section class="activity"><div class="activity-title-row"><h3>${a.title}</h3><label class="mini-search">Search strategies <input type="search" id="coping-search" placeholder="e.g. movement"></label></div><div class="coping-list">${a.strategies.map(s => `<article data-strategy="${s.join(' ').toLowerCase()}"><div><h4>${s[0]}</h4><span>${s[1]} · ${s[2]}</span></div><p>${s[3]}</p><footer><span>◷ ${s[4]}</span><span>${s[5]}</span></footer></article>`).join('')}</div></section>`;
  if (a.type === 'scripts') return `<section class="activity scripts"><h3>${a.title}</h3>${a.scripts.map(s => `<details><summary>${s[0]}</summary><dl><dt>Gentle</dt><dd>“${s[1]}”</dd><dt>Direct</dt><dd>“${s[2]}”</dd><dt>Professional</dt><dd>“${s[3]}”</dd><dt>Text message</dt><dd>“${s[4]}”</dd></dl></details>`).join('')}</section>`;
  if (a.type === 'tabs') return `<section class="activity tabs"><h3>${a.title}</h3><div role="tablist" aria-label="Reflection formats">${Object.keys(a.tabs).map((k,i) => `<button type="button" role="tab" aria-selected="${i===0}" data-tab="${k}">${k}</button>`).join('')}</div>${Object.entries(a.tabs).map(([k, prompts],i) => `<div class="tab-panel" data-panel="${k}" ${i ? 'hidden' : ''}>${prompts.map(p => `<label>${p}<textarea rows="2" placeholder="Write here…"></textarea></label>`).join('')}</div>`).join('')}</section>`;
  return '';
}

function detailPage(resource) {
  if (!resource) return notFound();
  const related = resource.related.map(bySlug).filter(Boolean);
  const isSaved = JSON.parse(localStorage.getItem('openWithinSaved') || '[]').includes(resource.slug);
  return `<article class="detail-page"><div class="detail-hero accent-${resource.accent}"><div class="section-shell"><a class="breadcrumb" href="#library">← Back to library</a><p class="eyebrow">${resource.category} · ${resource.format}</p><h1>${resource.title}</h1><p>${resource.description}</p>${meta(resource)}<button class="save-button" type="button" data-save-resource="${resource.slug}" aria-pressed="${isSaved}">${isSaved ? '♥ Saved for later' : '♡ Save for later'}</button></div></div>
  <div class="detail-layout section-shell"><aside class="detail-aside"><nav aria-label="On this page"><a href="#what">What is this?</a><a href="#when">When might this help?</a><a href="#try">Try this</a><a href="#reflect">Reflection</a></nav><button class="print-button" type="button" onclick="window.print()">Print / save as PDF</button><a class="text-link" href="#library">Return to library →</a></aside>
  <div class="detail-content"><section id="what"><p class="eyebrow">What is this?</p><h2>A gentle, practical place to start.</h2><p>${resource.intro}</p></section><section id="when"><p class="eyebrow">When might this help?</p><h2>It may be useful when…</h2><ul class="when-list">${resource.when.map(x => `<li>${x}</li>`).join('')}</ul></section><section id="try"><p class="eyebrow">Try this</p><h2>Use what fits. Leave what does not.</h2>${resource.activities.map(activity).join('')}</section><section id="reflect"><p class="eyebrow">Optional reflection</p><h2>Pause and notice.</h2><div class="reflection-list">${resource.reflection.map(q => `<details><summary>${q}</summary><textarea rows="3" placeholder="Write here, if useful…"></textarea></details>`).join('')}</div></section>
  <section class="support-note"><h2>A note about support</h2><p>These resources are for learning, reflection, and everyday well-being. They are not a replacement for professional care. If distress feels severe, persistent, or hard to manage alone, consider contacting a qualified professional or an appropriate support service.</p></section></div></div>
  <section class="related section-shell"><div class="section-heading"><div><p class="eyebrow">Keep exploring</p><h2>Useful next resources</h2></div></div><div class="card-grid">${related.map(resourceCard).join('')}</div></section>`;
}
function notFound() { return `<section class="not-found section-shell"><p class="eyebrow">Not found</p><h1>That resource is not here yet.</h1><p>Try the full library to find a useful place to begin.</p><a class="button button-dark" href="#library">Explore the library</a></section>`; }
function aboutPage() { return `<section class="about-page section-shell"><p class="eyebrow">About Open Within</p><h1>Practical resources, made to be used.</h1><div class="prose"><h2>What SEL means</h2><p>Social and emotional learning is the ongoing practice of noticing emotions, managing ourselves, relating to others, and making thoughtful choices. These are learnable, everyday skills—not personality traits people either have or lack.</p><h2>How to use the library</h2><p>Start with a feeling, a situation, or a resource that catches your eye. Pick one small activity. Adapt the words and exercises to your culture, circumstances, and energy. Return whenever it is useful.</p><h2>Sources and learning</h2><p>This library is educational, non-diagnostic, and informed by established well-being and SEL guidance. Explore these starting points:</p><ul>${references.map(x => `<li><a href="${x[1]}" target="_blank" rel="noreferrer">${x[0]} <span class="sr-only">(opens in a new tab)</span></a></li>`).join('')}</ul><h2>Important note</h2><p>These resources do not diagnose or treat mental-health conditions, and they are not a substitute for professional medical or mental-health care. If you are experiencing significant or persistent distress, consider reaching out to a qualified professional or appropriate support service.</p></div></section>`; }

function render() {
  const hash = location.hash.slice(1) || 'home';
  const [path, query = ''] = hash.split('?');
  if (path === 'home') main.innerHTML = homePage();
  else if (path === 'library') main.innerHTML = libraryPage(query);
  else if (path === 'needs') main.innerHTML = `<section class="needs-page">${needsSection()}</section>`;
  else if (path === 'about') main.innerHTML = aboutPage();
  else if (path.startsWith('resource/')) main.innerHTML = detailPage(bySlug(path.replace('resource/', '')));
  else main.innerHTML = notFound();
  wireInteractions();
  main.focus({preventScroll:true});
  window.scrollTo({top:0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}

function wireInteractions() {
  const search = $('#resource-search');
  if (search) {
    const checkboxes = [...document.querySelectorAll('[data-filter]')];
    const apply = () => {
      const text = search.value.toLowerCase().trim();
      const selected = Object.fromEntries(['need','format','time'].map(k => [k, checkboxes.filter(c => c.dataset.filter === k && c.checked).map(c => c.value)]));
      const found = resources.filter(r => {
        const hay = `${r.title} ${r.description} ${r.category} ${r.format} ${r.tags.join(' ')}`.toLowerCase();
        const needMatch = !selected.need.length || selected.need.some(n => r.tags.includes(n) || r.category.toLowerCase() === n || (n === 'stress' && r.tags.includes('burnout')) || (n === 'relationships' && r.tags.includes('relationships')));
        const formatMatch = !selected.format.length || selected.format.includes(r.format.toLowerCase());
        const timeMatch = !selected.time.length || selected.time.includes(r.time.toLowerCase());
        return hay.includes(text) && needMatch && formatMatch && timeMatch;
      });
      $('#resource-results').innerHTML = found.map(resourceCard).join('');
      $('#results-count').textContent = `${found.length} resource${found.length === 1 ? '' : 's'}`;
      $('#empty-state').hidden = found.length > 0;
      const active = [...selected.need, ...selected.format, ...selected.time];
      $('#active-filter').textContent = active.length ? `Filtered by ${active.map(tagLabel).join(', ')}` : '';
    };
    search.addEventListener('input', apply); checkboxes.forEach(c => c.addEventListener('change', apply)); $('#clear-filters').addEventListener('click', () => { search.value=''; checkboxes.forEach(c => c.checked=false); apply(); }); apply();
  }
  const emotionSearch = $('#emotion-search');
  if (emotionSearch) { const cards=[...document.querySelectorAll('.emotion-card')]; const buttons=[...document.querySelectorAll('[data-emotion-filter]')]; let filter='all'; const apply=()=>cards.forEach(c=>c.hidden=!(c.textContent.toLowerCase().includes(emotionSearch.value.toLowerCase()) && (filter==='all'||c.dataset.emotion.includes(filter)))); emotionSearch.addEventListener('input',apply); buttons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.emotionFilter;buttons.forEach(x=>x.classList.toggle('selected',x===b));apply();})); }
  const flow = $('#flow-select'); if (flow) { const data = resources.find(r=>r.slug==='when-i-feel').activities.find(a=>a.type==='flowchart').flows; flow.addEventListener('change', () => { const steps=data[flow.value]; $('#flow-result').innerHTML=steps ? `<ol>${steps.map((x,i)=>`<li><strong>${['Notice','Name & need','Choose'][i]}</strong><p>${x}</p></li>`).join('')}</ol>` : '<p>Choose a feeling to see a gentle path forward.</p>'; }); }
  const coping = $('#coping-search'); if (coping) coping.addEventListener('input',()=>document.querySelectorAll('[data-strategy]').forEach(x=>x.hidden=!x.dataset.strategy.includes(coping.value.toLowerCase())));
  document.querySelectorAll('[role="tab"]').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('[role="tab"]').forEach(x=>x.setAttribute('aria-selected',x===tab)); document.querySelectorAll('.tab-panel').forEach(p=>p.hidden=p.dataset.panel!==tab.dataset.tab); }));
  document.querySelectorAll('[data-save-resource]').forEach(b => b.addEventListener('click', () => { const saved=JSON.parse(localStorage.getItem('openWithinSaved')||'[]'); const slug=b.dataset.saveResource; const has=saved.includes(slug); localStorage.setItem('openWithinSaved', JSON.stringify(has ? saved.filter(x=>x!==slug) : [...saved,slug])); b.setAttribute('aria-pressed',String(!has)); b.textContent=has?'♡ Save for later':'♥ Saved for later'; }));
}

window.addEventListener('hashchange', render);
render();
