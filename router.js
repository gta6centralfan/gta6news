(function(){
  // Simple hash-based tab routing: #latest, #official, #leaks, #community
  const defaultTab = 'latest';
  function setActiveFromHash(){
    const hash = location.hash.replace('#','') || defaultTab;
    const buttons = document.querySelectorAll('.tabs .tab');
    buttons.forEach(b => b.classList.toggle('active', b.dataset.tab === hash));
    document.dispatchEvent(new CustomEvent('route-change', { detail: { tab: hash } }));
    // smooth scroll to feed if a tab is selected
    const feed = document.getElementById('feed');
    if (feed) feed.scrollIntoView({ behavior:'smooth', block:'start' });
  }
  window.addEventListener('hashchange', setActiveFromHash);
  window.addEventListener('DOMContentLoaded', setActiveFromHash);
})();
