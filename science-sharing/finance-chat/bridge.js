(() => {
  const notes = JSON.parse(document.getElementById('bridge-case-notes').textContent);
  const currentNote = document.querySelector('[data-note]');
  const departments = [...document.querySelectorAll('.bridge-department')];
  const activeCase = page => page.querySelector('[data-fg-thread]:not([hidden])')?.dataset.bridgeCase;
  function render(page) {
    if (page.hidden) return;
    const id = activeCase(page);
    if (!id) return;
    page.querySelectorAll('[data-bridge-summary]').forEach(s => { s.hidden = s.dataset.bridgeSummary!==id; });
    currentNote.textContent = notes[id] || '';
  }
  for (const page of departments) {
    page.addEventListener('click', e => {
      if (e.target.closest('[data-fg-session]')) render(page);
      const jump=e.target.closest('[data-bridge-report-jump]');
      if (jump) {
        const pane=jump.closest('.fg-chat');
        const result=pane?.querySelector('.bridge-eval-panel');
        if (result) {
          const view=pane.getBoundingClientRect();
          pane.scrollTop+=(result.getBoundingClientRect().top-view.top)*pane.clientHeight/view.height-9;
          result.querySelector('summary').focus({preventScroll:true});
        }
      }
    });
    new MutationObserver(() => render(page)).observe(page,{attributes:true,attributeFilter:['hidden']});
  }
  const evidence=document.getElementById('unify');
  evidence?.addEventListener('keydown',e => {
    if (!e.target.closest('.bridge-source-detail')) return;
    if (e.key==='Enter'||e.key===' ') e.stopPropagation();
    if (e.key==='Escape') e.target.closest('.bridge-source-detail').open=false;
  });
  for (const detail of document.querySelectorAll('.bridge-chat details:has(.bridge-inline-body)')) {
    detail.addEventListener('toggle', () => {
      if (!detail.open || !detail.getClientRects().length) return;
      const pane=detail.closest('.fg-pane,.fg-topic-content');
      if (!pane) return;
      const bringIntoView=() => {
        if (!detail.open || !pane.clientHeight) return;
        const view=pane.getBoundingClientRect(), panel=detail.getBoundingClientRect();
        const scale=view.height/pane.clientHeight;
        if (panel.height>view.height) pane.scrollTop+=(panel.top-view.top)/scale-8;
        else if (panel.bottom>view.bottom) pane.scrollTop+=(panel.bottom-view.bottom)/scale+8;
      };
      bringIntoView();
      const image=detail.querySelector('.bridge-open-image');
      if (image&&!image.complete) image.addEventListener('load',bringIntoView,{once:true});
    });
  }
  // Optional direct links select a case without changing how the message list behaves.
  const requested = new URLSearchParams(location.search).get('case');
  const selected = requested && departments.flatMap(page => [...page.querySelectorAll('[data-fg-session]')]).find(b => b.dataset.bridgeCase===requested);
  if (selected) {
    const page=selected.closest('.bridge-department');
    const enter=() => {
      if (page.hidden) return;
      window.removeEventListener('hashchange',enter);
      selected.click();
      const list=page.querySelector('.bridge-sessions');
      const view=list.getBoundingClientRect(), target=selected.getBoundingClientRect();
      const scale=view.height/list.clientHeight;
      if (target.top<view.top) list.scrollTop+=(target.top-view.top)/scale;
      else if (target.bottom>view.bottom) list.scrollTop+=(target.bottom-view.bottom)/scale;
    };
    if (page.hidden) {
      window.addEventListener('hashchange',enter);
      location.hash=page.id;
    } else enter();
  } else departments.forEach(render);
})();
