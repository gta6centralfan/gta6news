(async function(){
  const feedEl = document.getElementById('feed');
  const skeleton = document.getElementById('skeleton');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  let NEWS = [];
  let currentTab = 'latest';

  function byTab(tab){
    if (tab === 'latest') return NEWS;
    return NEWS.filter(n => n.category === tab);
  }

  function formatDate(iso){
    try{
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
    }catch(e){ return iso; }
  }

  function card(item){
    const badgeColor = item.category === 'official' ? 'official' :
                       item.category === 'leaks' ? 'leaks' : 'community';
    const tagLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1);
    const src = item.image || 'assets/img/placeholders/placeholder-1.jpg';
    const safeSource = item.source?.name ? item.source.name : 'Source';
    const safeUrl = item.url || '#';

    return `
    <article class="card">
      <span class="tag ${badgeColor}">
        <span class="badge-dot ${badgeColor}"></span>${tagLabel}
      </span>
      <img class="thumb" src="${src}" alt="" loading="lazy">
      <h3 class="title">${item.title}</h3>
      <p class="source">${formatDate(item.date)} • ${safeSource}</p>
      <p class="excerpt">${item.excerpt || ''}</p>
      <div class="actions">
        <span class="badge">${item.readTime || '2 min'} read</span>
        <a class="btn readmore" href="${safeUrl}" target="_blank" rel="noopener">Read</a>
      </div>
    </article>`;
  }

  function render(){
    if (!feedEl) return;
    const items = byTab(currentTab);
    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.innerHTML = items.map(card).join('');
    feedEl.innerHTML = '';
    feedEl.appendChild(grid);
  }

  async function load(){
    try{
      const res = await fetch('data/news.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load news.json');
      const data = await res.json();
      NEWS = (data.items || []).sort((a,b)=> new Date(b.date) - new Date(a.date));
      skeleton.remove();
      render();
    }catch(e){
      console.error(e);
      if (skeleton) skeleton.remove();
      feedEl.innerHTML = '<div class="panel">Unable to load news. Add data/news.json or check path.</div>';
    }
  }

  document.addEventListener('route-change', (ev)=>{
    currentTab = ev.detail.tab || 'latest';
    render();
  });

  await load();
})();
