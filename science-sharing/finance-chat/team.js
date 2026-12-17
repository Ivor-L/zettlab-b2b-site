(() => {
  'use strict';
  const data = JSON.parse(document.querySelector('#fg-doc-data').textContent);
  const dialog = document.querySelector('.fg-dialog');
  function toggleRoster(thread, visible, focus = false) {
    const button = thread.querySelector('[data-fg-members]');
    thread.querySelector('[data-fg-roster]').hidden = !visible;
    button.setAttribute('aria-expanded', String(visible));
    if (focus) (visible ? thread.querySelector('[data-fg-close-roster]') : button).focus();
  }
  const topicTriggers = new WeakMap();
  function closeTopic(thread, restoreFocus = false) {
    if (!thread.classList.contains('fg-topic-open')) return;
    thread.classList.remove('fg-topic-open');
    thread.querySelectorAll('.fg-topic-panel').forEach(panel => { panel.hidden = true; });
    const trigger = topicTriggers.get(thread);
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({preventScroll:true});
      topicTriggers.delete(thread);
    }
  }
  function openTopic(thread, panel, trigger) {
    closeTopic(thread);
    toggleRoster(thread,false);
    panel.hidden = false;
    thread.classList.add('fg-topic-open');
    topicTriggers.set(thread, trigger);
    trigger.setAttribute('aria-expanded', 'true');
    panel.querySelector('.fg-topic-content').scrollTop = 0;
    panel.querySelector('[data-fg-close-topic]').focus({preventScroll:true});
  }
  const visitedPackages = new WeakSet();
  function showLatestPackage(thread) {
    const chat = thread.querySelector('.fg-chat:not([hidden])');
    if (!chat?.clientHeight || !chat.querySelector('.fg-package') || visitedPackages.has(chat)) return;
    chat.scrollTop = chat.scrollHeight;
    visitedPackages.add(chat);
  }
  for (const page of document.querySelectorAll('.fg-slide')) {
    const threads = [...page.querySelectorAll('[data-fg-thread]')];
    const sessions = [...page.querySelectorAll('[data-fg-session]')];
    const rail = [...page.querySelectorAll('.fg-rail [data-fg-tab]')];
    const active = () => threads.find(t => !t.hidden);
    const syncRail = thread => {
      const selected = thread.querySelector('[data-fg-tab][aria-pressed=true]').dataset.fgTab;
      rail.forEach(toggle => toggle.setAttribute('aria-pressed', String(toggle.dataset.fgTab===selected)));
    };
    showLatestPackage(active());
    new MutationObserver(() => {
      if (!page.hidden) showLatestPackage(active());
    }).observe(page,{attributes:true,attributeFilter:['hidden']});
    page.querySelectorAll('.fg-package details').forEach(details => details.addEventListener('toggle', () => {
      if (!details.open || !details.getClientRects().length) return;
      const chat=details.closest('.fg-chat'), viewport=chat.getBoundingClientRect();
      const extra=details.getBoundingClientRect().bottom-viewport.bottom;
      if (extra>0) chat.scrollTop+=extra*chat.clientHeight/viewport.height+9;
    }));
    page.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const thread = b.closest('[data-fg-thread]') || active();
      const {fgTab:tab, fgSession:session} = b.dataset;
      if (session) {
        toggleRoster(thread,false);
        closeTopic(thread);
        threads.forEach(t => {t.hidden = t.dataset.fgThread!==session;});
        sessions.forEach(s => s.setAttribute('aria-pressed', String(s===b)));
        syncRail(active());
        showLatestPackage(active());
      } else if (tab) {
        thread.querySelectorAll('[data-fg-pane]').forEach(p => {p.hidden=p.dataset.fgPane!==tab;});
        thread.querySelectorAll('[data-fg-tab]').forEach(p => p.setAttribute('aria-pressed', String(p.dataset.fgTab===tab)));
        thread.querySelector('.fg-compose').hidden = tab!=='chat';
        toggleRoster(thread,false);
        closeTopic(thread);
        syncRail(thread);
        showLatestPackage(thread);
      } else if ('fgMembers' in b.dataset) {
        closeTopic(thread);
        toggleRoster(thread,b.getAttribute('aria-expanded')==='false',true);
      } else if ('fgCloseRoster' in b.dataset) {
        toggleRoster(thread,false,true);
      } else if ('fgCloseTopic' in b.dataset) {
        closeTopic(thread,true);
      } else if ('fgPackage' in b.dataset) {
        const panel = [...thread.querySelectorAll('[data-fg-package-panel]')].find(p => p.dataset.fgPackagePanel===b.dataset.fgPackage);
        if (!panel) return;
        panel.querySelector('[data-fg-package-result]').textContent = b.dataset.fgPackageHeading;
        panel.querySelector('[data-fg-package-result-text]').textContent = b.dataset.fgPackageText;
        openTopic(thread,panel,b);
      } else if ('fgDoc' in b.dataset) {
        const panel = [...thread.querySelectorAll('[data-fg-topic]')].find(p => p.dataset.fgTopic===b.dataset.fgDoc);
        if (panel) { openTopic(thread,panel,b); return; }
        const doc = data[page.id][thread.dataset.fgThread][Number(b.dataset.fgDoc)];
        dialog.querySelector('#fg-doc-title').textContent = doc.title;
        for (const k of ['type','desc','body']) dialog.querySelector(`[data-fg-${k}]`).textContent=doc[k];
        dialog.showModal();
      }
    });
    page.addEventListener('keydown', e => {
      if ([' ','Enter'].includes(e.key) && e.target.closest('button,summary,.fg-departments a,.fg-topic-content')) e.stopPropagation();
      if (e.key==='Escape') {
        const thread = active();
        if (thread.classList.contains('fg-topic-open')) closeTopic(thread,true);
        else if (!thread.querySelector('[data-fg-roster]').hidden) toggleRoster(thread,false,true);
      }
    });
  }
  dialog.querySelector('[data-fg-dismiss]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', e => e.stopPropagation());
})();
