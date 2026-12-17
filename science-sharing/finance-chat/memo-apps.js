(() => {
  const page=document.getElementById('memo-apps');
  if (!page) return;
  const q=s=>page.querySelector(s), surface=q('[data-ma-surface]'), title=q('[data-ma-window-title]');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const svg=(d,size=16)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const icons={
    play:'<path d="M8.5 5.5v13l10-6.5z"/>',
    doc:'<path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1zM14 3.5V8h4M9 12h6M9 16h4"/>',
    spark:'<path d="M12 3.5c.6 4.2 2.4 6 6.6 6.6-4.2.6-6 2.4-6.6 6.6-.6-4.2-2.4-6-6.6-6.6 4.2-.6 6-2.4 6.6-6.6ZM18.6 15.2c.3 2 1.1 2.8 3.1 3.1-2 .3-2.8 1.1-3.1 3.1-.3-2-1.1-2.8-3.1-3.1 2-.3 2.8-1.1 3.1-3.1Z"/>',
    clock:'<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6V12l3 1.9"/>',
    inbox:'<path d="M4 13.2 6.6 5h10.8L20 13.2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 13.2h5l1.2 2.6h3.6L15 13.2h5"/>',
    mail:'<rect x="3.2" y="5.2" width="17.6" height="13.6" rx="3"/><path d="m5 7.5 7 5 7-5"/>',
    folder:'<path d="M3.4 8a2.4 2.4 0 0 1 2.4-2.4h3.5l2.1 2.4h7a2.4 2.4 0 0 1 2.4 2.4v6.8a2.4 2.4 0 0 1-2.4 2.4H5.8a2.4 2.4 0 0 1-2.4-2.4z"/>',
    chart:'<path d="M4 19.5V4.5M4 19.5h16M8 15.5 11.5 11l3 2.5L20 7.5"/>',
    arrow:'<path d="M5 12h13.5M13 6.5 18.5 12 13 17.5"/>',
    check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    quote:'<path d="M9.5 6.5c-3 1-4.5 3.4-4.5 6.5v4h5v-5H7c0-1.8.9-3.1 2.5-3.8zM19 6.5c-3 1-4.5 3.4-4.5 6.5v4h5v-5h-3c0-1.8.9-3.1 2.5-3.8z"/>',
    board:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9 4.5v15M15 4.5v15"/>',
    cards:'<rect x="3.5" y="4.5" width="7.5" height="7" rx="2"/><rect x="13" y="4.5" width="7.5" height="7" rx="2"/><rect x="3.5" y="13.5" width="7.5" height="6" rx="2"/><rect x="13" y="13.5" width="7.5" height="6" rx="2"/>',
    table:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>'
  };
  const sources={
    clips:{label:'我的收藏与摘录',note:'用于账号研究、单篇拆解和选题',used:'社媒研究工作台',color:'amber',icon:'doc',rows:[['产品工作流观察','公开帖子','同类账号多用具体任务开场，先展示结果再解释过程。'],['从提问到任务回执','内容摘录','可把截图提单拆成问题、执行、回执三个镜头。']]},
    notes:{label:'会议与研究笔记',note:'用于补充选题背景和会后待办',used:'社媒研究工作台',color:'violet',icon:'spark',rows:[['周五访谈备忘','会议笔记','准备试产问题清单，区分常温与高温复测。'],['下周选题方向','研究笔记','分别研究账号更新规律和单篇内容结构。']]},
    inbox:{label:'授权的邮件与会话',note:'用于整理询盘、识别待跟进事项',used:'运营工作台',color:'green',icon:'mail',rows:[['采购合作 · 想了解打样流程','询盘会话','已归入合作询盘，试产目标与数量仍待确认。'],['内测用户 · 登录后连接不上','售后会话','需要补问设备序列号和出现时间。'],['物流进度 · 查询未签收包裹','客服会话','查到最后一条轨迹，未见签收回执。']]},
    keywords:{label:'关键词研究表',note:'用于比较搜索量、意图与竞争度',used:'关键词研究与搜索分析',color:'lime',icon:'chart',rows:[['personal agent','关键词','月搜索量 210，偏产品调研。'],['agent computer','关键词','月搜索量 210，偏解决方案调研。'],['agent workflow','关键词','月搜索量 140，偏使用教程。']]}
  };
  const keywords=[
    ['personal agent','personal agent',210,'10.37 USD',31,'产品调研'],
    ['agent computer','agent computer',210,'14.27 USD',84,'解决方案'],
    ['agent workflow','agent pc',140,'3.20 USD',28,'使用教程'],
    ['private ai workspace','personal agent',90,'2.53 USD',22,'产品调研'],
    ['agent computer interface','agent computer',20,'13.31 USD',18,'方案对比']
  ];
  const apps={social:'社媒研究工作台',operations:'运营工作台',keywords:'关键词研究与搜索分析'};
  const layouts={cards:'研究卡片',board:'待办看板',table:'分析表'};
  const socialMeta=[
    {source:'公开帖子',title:'产品工作流观察',desc:'同类账号多用具体任务开场，先展示结果再解释过程。',steps:['具体任务开场','先给结果','再讲过程'],proof:'依据：开场 12 秒内抛出具体任务，结尾直接给可复用的结果。',tone:'warm',when:'2 天前',from:'我的收藏与摘录'},
    {source:'内容摘录',title:'从提问到任务回执',desc:'可把截图提单拆成问题、执行、回执三个镜头。',steps:['问题','执行','回执'],proof:'依据：摘录里保留了原帖的分镜，每个镜头只讲一件事。',tone:'cool',when:'5 天前',from:'我的收藏与摘录'}
  ];
  const socialInsights=[
    ['78%','具体任务开场','高互动内容的开头方式',78],
    ['64%','先给结果','前 3 秒先把效果摆出来',64],
    ['42%','产品工作流','选题里出现最多的角度',42]
  ];
  const shots=[
    ['0–3s','问题','开头直接放报错截图，配一句「这个报错，谁来接？」',22],
    ['3–12s','执行','镜头跟着操作走：选人、填复现步骤、关联版本。',44],
    ['12–20s','回执','最后给工单号和复测条件，证明事情有下文。',34]
  ];
  const inboxRows=[
    {title:'采购合作 · 想了解打样流程',type:'询盘会话',when:'10:24',status:'待确认',tone:'amber',desc:'已归入合作询盘，试产目标与数量仍待确认。',facts:[['来源','询盘会话'],['待确认','试产目标、数量'],['下一步','补问并记录']],next:['回复打样流程，附上起订量与交期口径','补问试产目标数量，确认后标记跟进'],quote:'想先了解打样流程，后续考虑小批量试产。',draft:'您好，打样流程分评估、制样、确认三步。为了准备合适的方案，想先确认试产目标和预计数量。',log:[['10:24','收到询盘'],['10:25','归入合作询盘'],['待处理','确认后回复']]},
    {title:'内测用户 · 登录后连接不上',type:'售后会话',when:'昨天 17:40',status:'待补信息',tone:'blue',desc:'需要补问设备序列号和出现时间。',facts:[['来源','售后会话'],['待补充','序列号、出现时间'],['下一步','补问后再排查']],next:['补问设备序列号、出现时间与网络环境','按排查清单确认是否为固件版本问题'],quote:'更新之后一直显示已连接，但设备列表是空的。',draft:'您好，麻烦提供设备序列号、问题出现的时间，以及当前连接的 Wi-Fi 名称，我们按清单帮您排查。',log:[['昨天 17:40','收到售后会话'],['昨天 17:42','标记待补信息'],['待处理','补问后排查']]},
    {title:'物流进度 · 查询未签收包裹',type:'客服会话',when:'周一 09:15',status:'待回复',tone:'green',desc:'查到最后一条轨迹，未见签收回执。',facts:[['来源','客服会话'],['已核实','最后一条轨迹'],['下一步','回复并标记异常']],next:['按最新轨迹回复客户，并说明下次更新节点','标记为异常跟进，超时未更新时提醒'],quote:'麻烦帮我查下这个单号，客户在问什么时候能签收。',draft:'您好，包裹目前还在运输途中，暂无签收回执。我们会按节点跟进，有更新第一时间同步给您。',log:[['周一 09:15','收到物流查询'],['周一 09:18','核对最新轨迹'],['待处理','回复并标记异常']]}
  ];
  const saved=new Set();
  let active='social',mode='app',social='accounts',ops='overview',inbox=0,ascending=false,filter='',custom=null;
  const pressed=b=>String(b);
  const selector=(key,value,label,current)=>`<button type="button" data-ma-${key}="${value}" aria-pressed="${pressed(value===current)}">${label}</button>`;

  function tabs(current){return `<div class="ma-research-tabs">${selector('social','accounts','<em>01</em>账号研究',current)}${selector('social','posts','<em>02</em>单篇拆解',current)}</div>`;}

  function socialCard(i){
    const m=socialMeta[i];
    return `<article class="ma-item ma-scard">
      <div class="ma-scard-top">
        <div class="ma-thumb tone-${m.tone}">${svg(icons.play,20)}<small>${m.when}</small></div>
        <div class="ma-scard-head"><small class="ma-chip">${m.source}</small><h4>${m.title}</h4><p>${m.desc}</p></div>
      </div>
      <ul class="ma-steps" aria-label="结构拆解">${m.steps.map((x,k)=>`<li><i>${k+1}</i>${x}</li>`).join('')}</ul>
      <p class="ma-proof">${m.proof}</p>
      <div class="ma-scard-foot"><button type="button" data-ma-save="${i}" aria-pressed="${pressed(saved.has(i))}">${saved.has(i)?svg(icons.check,13)+'已选入选题库':'加入选题库'}</button><span>来源 · ${m.from}</span></div>
    </article>`;
  }

  function socialView(){
    const aside=`<aside><div class="ma-studio-logo"><i>${svg(icons.spark,20)}</i><div><strong>工作台</strong><small>RESEARCH STUDIO</small></div></div>${selector('social','accounts',svg(icons.play,14)+'内容研究',social==='posts'?'accounts':social)}${selector('social','saved',svg(icons.doc,14)+'选题库',social)}<div class="ma-local"><small>本地工作区</small><strong>${sources.clips.rows.length} 份摘录 · ${saved.size} 选题</strong><span>来自 我的收藏与摘录</span></div></aside>`;
    let body='';
    if (social==='saved'){
      const cards=[...saved].sort((a,b)=>a-b).map(i=>socialCard(i)).join('');
      body=`<h4 class="ma-sec">我的选题库<em>${saved.size} 个</em></h4>${cards?`<div class="ma-saved"><div class="ma-items">${cards}</div><aside class="ma-sidecard"><b>口播文案提纲</b><em>草稿 · 待你补充</em><ol class="ma-outline"><li><span>开头</span><p>报错截图 + 一句提问</p></li><li><span>过程</span><p>选人、填复现步骤、关联版本</p></li><li><span>结尾</span><p>工单号与复测条件</p></li><li><span>时长</span><p>约 20 秒讲完</p></li></ol><div class="ma-side-check"><b>开拍前确认</b><ul><li>${svg(icons.check,13)}开头 3 秒放报错截图</li><li>${svg(icons.check,13)}核对复测条件与口径</li><li>${svg(icons.check,13)}结尾给出工单号与回执</li></ul></div><small>还会引用 · 会议与研究笔记</small></aside></div><div class="ma-next"><i>${svg(icons.arrow,15)}</i><div><b>下一步：整理成口播文案草稿</b><span>沿用已选选题的结构，引用收藏里的原帖与摘录。</span></div></div>`:`<div class="ma-empty"><i>${svg(icons.doc,24)}</i><b>还没有选题</b><p>到「账号研究」或「单篇拆解」里，把值得写的摘录加入选题库。</p></div>`}`;
    } else if (social==='posts'){
      const m=socialMeta[1];
      body=`<h4 class="ma-sec">单篇拆解</h4>
      <div class="ma-break-grid">
        <article class="ma-item ma-break">
          <header><small class="ma-chip">${m.source}</small><h4>${m.title}</h4><p>一条内容拆成三个镜头：问题 → 执行 → 回执。</p></header>
          <ol class="ma-shots">${shots.map(([t,n,d,w])=>`<li><em>${t}</em><div><b>${n}</b><p>${d}</p><i class="ma-bar"><span style="width:${w}%"></span></i></div></li>`).join('')}</ol>
          <div class="ma-scard-foot"><button type="button" data-ma-save="1" aria-pressed="${pressed(saved.has(1))}">${saved.has(1)?svg(icons.check,13)+'已选入选题库':'加入选题库'}</button><span>来源 · 我的收藏与摘录</span></div>
        </article>
        <aside class="ma-quote"><i>${svg(icons.quote,20)}</i><p>先把问题摆出来，再让大家看到回执。</p><small>可复用的开头句式</small><ul><li>画面 · 报错截图特写</li><li>字幕 · 一句问题</li><li>节奏 · 20 秒内给回执</li></ul></aside>
      </div>`;
    } else {
      body=`<div class="ma-insights">${socialInsights.map(([v,t,n,w])=>`<div class="ma-insight"><strong>${v}</strong><b>${t}</b><span>${n}</span><i class="ma-bar"><span style="width:${w}%"></span></i></div>`).join('')}</div>
      ${tabs(social)}
      <h4 class="ma-sec">账号研究<em>${socialMeta.length} 条观察</em></h4>
      <div class="ma-items">${socialMeta.map((_,i)=>socialCard(i)).join('')}</div>
      <h4 class="ma-sec ma-sec-gap">可以写的方向<em>结合两处授权资料</em></h4>
      <div class="ma-directions">
        <div><i>01</i><div><b>报错截图怎么变成工单</b><small>结构：问题 → 执行 → 回执</small></div></div>
        <div><i>02</i><div><b>试产前要问清的几件事</b><small>来自 · 周五访谈备忘</small></div></div>
        <div><i>03</i><div><b>同类账号的更新规律</b><small>来自 · 下周选题方向</small></div></div>
      </div>
      <div class="ma-next"><i>${svg(icons.arrow,15)}</i><div><b>${saved.size?'下一步：把已选选题整理成口播文案草稿':'下一步：把值得写的摘录加入选题库'}</b><span>${saved.size?`已选 ${saved.size} 个选题，草稿会引用原帖、摘录和会议笔记。`:'选题会引用原帖、摘录和会议笔记，生成时标出每一条依据。'}</span></div></div>`;
    }
    return `<div class="ma-social">${aside}<div class="ma-research"><h3>研究内容为什么有效</h3><p>从我收藏的帖子和研究笔记，找到下一批值得写的选题。</p>${body}</div></div>`;
  }

  function opsView(){
    const tabs=`<nav class="ma-ops-tabs">${selector('ops','overview',svg(icons.chart,14)+'总览',ops)}${selector('ops','inbox',svg(icons.inbox,14)+'工作台',ops)}</nav>`;
    if (ops==='inbox'){
      const it=inboxRows[inbox];
      return `<div class="ma-ops">${tabs}<div class="ma-inbox">
        <div class="ma-inbox-list">${inboxRows.map((r,i)=>`<button type="button" data-ma-inbox="${i}" aria-pressed="${pressed(i===inbox)}"><span class="ma-inbox-row"><b>${r.title}</b><i class="ma-pill tone-${r.tone}">${r.status}</i></span><small>${r.type} · ${r.when}</small></button>`).join('')}</div>
        <article class="ma-item ma-detail">
          <header><i class="ma-pill tone-${it.tone}">${it.status}</i><span class="ma-detail-type">${it.type} · ${it.when}</span></header>
          <h4>${it.title}</h4><p>${it.desc}</p>
          <dl class="ma-facts">${it.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
          <b class="ma-sub">下一步</b><ul class="ma-checklist">${it.next.map(x=>`<li>${svg(icons.check,13)}${x}</li>`).join('')}</ul>
          <div class="ma-draft"><span class="ma-draft-tag">回复草稿 · 待你确认</span><p>${it.draft}</p></div>
          <div class="ma-log"><b class="ma-sub">处理记录</b><ol>${it.log.map(([t,x],k)=>`<li><time>${t}</time><span>${x}</span>${k<it.log.length-1?'<i></i>':''}</li>`).join('')}</ol></div>
          <blockquote class="ma-quote-src">「${it.quote}」<small>来源 · 我的授权邮件与会话</small></blockquote>
        </article>
      </div></div>`;
    }
    return `<div class="ma-ops">${tabs}<div class="ma-ops-body">
      <h3>总览</h3><p>把授权邮件与会话按处理状态归在一起。</p>
      <div class="ma-metrics">${[['3','已归集会话','询盘 · 售后 · 物流','green',100],['2','等待补充信息','缺序列号或数量','amber',66],['1','待回复询盘','今天内回复','blue',33]].map(([n,l,s,tone,w])=>`<article class="ma-status tone-${tone}"><i></i><strong>${n}</strong><span>${l}</span><small>${s}</small><em class="ma-bar"><i style="width:${w}%"></i></em></article>`).join('')}</div>
      <div class="ma-ops-grid">
        <article class="ma-item ma-dist"><h4>事项分布</h4>${[['合作询盘',1,'33%','#d98a3d'],['售后排查',1,'33%','#4a7fd4'],['物流查询',1,'34%','#3c9169']].map(([x,n,p,c])=>`<div><span>${x}</span><i class="ma-bar"><span style="width:${p};background:${c}"></span></i><b>${n}</b></div>`).join('')}<small class="ma-dist-note">共 3 个会话 · 来自我的授权邮件与会话</small></article>
        <article class="ma-item ma-priority"><h4>优先处理</h4>${[0,2].map(i=>{const r=inboxRows[i];return `<button type="button" data-ma-ops="inbox" data-ma-inbox="${i}"><span><b>${r.title}</b><small>${r.type} · ${r.when}</small></span><i class="ma-pill tone-${r.tone}">${r.status}</i></button>`}).join('')}</article>
      </div>
      <button type="button" class="ma-primary" data-ma-ops="inbox">打开会话工作台${svg(icons.arrow,14)}</button>
      <div class="ma-next"><i>${svg(icons.arrow,15)}</i><div><b>今天先做：2 条待补信息补问，1 条待回复询盘答复</b><span>回复草稿由 Memo 准备，发送或改状态前都需要你确认。</span></div></div>
    </div></div>`;
  }

  const diff=v=>v<=30?['低','low']:v<=60?['中','mid']:['高','high'];
  function keywordRows(){
    const list=keywords.filter(row=>row[0].includes(filter.toLowerCase())).sort((a,b)=>ascending?a[2]-b[2]:b[2]-a[2]);
    return list.map(row=>{const [d,tone]=diff(row[4]);return `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td><div class="ma-vol"><b>${row[2]}</b><i class="ma-bar"><span style="width:${row[2]/210*100}%"></span></i></div></td><td>${row[3]}</td><td><span class="ma-diff is-${tone}">${row[4]} · ${d}</span></td><td><span class="ma-intent">${row[5]}</span></td></tr>`}).join('');
  }
  function keywordsView(){
    const total=keywords.reduce((n,k)=>n+k[2],0), avgVol=Math.round(total/keywords.length);
    const avgCpc=(keywords.reduce((n,k)=>n+parseFloat(k[3]),0)/keywords.length).toFixed(2);
    const low=keywords.filter(k=>k[4]<=30).length;
    const rows=keywordRows();
    return `<div class="ma-keywords"><aside><div class="ma-signal"><i>${svg(icons.chart,19)}</i><div><strong>Signal Desk</strong><small>KEYWORD RESEARCH</small></div></div><h4>查询历史</h4><div class="ma-history"><span>personal agent</span><span>agent computer</span><span>agent pc</span></div><small>来源 · 我的关键词研究表</small><div class="ma-local soft"><small>工作方式</small><span>只比较授权表里的历史查询结果，保留月搜索量、CPC 与难度。</span></div></aside><div class="ma-keyword-main"><small class="ma-crumb">Memo / 查询详情</small><h3>3 个种子词 · 相关关键词</h3><p>在我的历史查询结果里筛选和比较。</p><div class="ma-kstats"><div><small>相关关键词</small><b>${keywords.length}</b></div><div><small>平均月搜索量</small><b>${avgVol}</b></div><div><small>平均 CPC</small><b>${avgCpc} USD</b></div><div><small>低难度词</small><b>${low} 个</b></div></div><div class="ma-keyword-actions"><input type="search" placeholder="筛选关键词…" aria-label="筛选关键词" data-ma-keyword-filter value="${esc(filter)}"><button type="button" data-ma-sort>月搜索量 ${ascending?'↑':'↓'}</button></div><div class="ma-tablewrap"><table><thead><tr><th>相关关键词</th><th>来源种子词</th><th>月搜索量</th><th>CPC</th><th>SEO 难度</th><th>意图</th></tr></thead><tbody data-ma-keyword-rows>${rows}</tbody></table></div><p class="ma-empty-row" data-ma-keyword-empty${rows?' hidden':''}>没有匹配的关键词。</p><div class="ma-next"><i>${svg(icons.arrow,15)}</i><div><b>优先写哪篇：agent computer 适合先做选型对比</b><span>月搜索量 210、CPC 最高；agent pc 难度 28，可先做使用教程带出对比页。</span></div></div></div></div>`;
  }

  function contextView(){
    const total=Object.values(sources).reduce((n,s)=>n+s.rows.length,0);
    return `<div class="ma-context"><h3>我的授权资料</h3><p>选择你愿意给应用使用的记录。没有选中的资料，不会出现在应用里。</p><div class="ma-ctx-stats">${[['4','类授权资料'],[''+total,'条可用记录'],['3','个应用在用'],['仅本人','授权与查看']].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div><div class="ma-source-grid">${Object.entries(sources).map(([key,s])=>`<article class="ma-item ma-ctx-card"><div class="ma-ctx-head"><i class="ma-ico tone-${s.color}">${svg(icons[s.icon],18)}</i><div><h4>${s.label}</h4><p>${s.note}</p></div><span class="ma-count">${s.rows.length} 条</span></div><ul class="ma-ctx-rows">${s.rows.map(r=>`<li>${r[0]}</li>`).join('')}</ul><div class="ma-ctx-use">已用于<i>${s.used}</i></div></article>`).join('')}</div><div class="ma-context-foot"><button type="button" data-ma-build class="ma-primary">用这些资料搭应用${svg(icons.arrow,14)}</button><span>应用只读取这里勾选授权的资料。</span></div></div>`;
  }

  function buildView(){
    const preview={cards:icons.cards,board:icons.board,table:icons.table};
    return `<div class="ma-form"><h3>搭建我的应用</h3><p>先选它要用的资料，再选你平时怎么看这些内容。</p><form class="ma-form-grid" data-ma-form>
      <div class="ma-form-main"><div class="ma-form-fields"><label>应用名称<input name="name" value="我的工作台" maxlength="24" aria-required="true"></label></div><fieldset class="ma-layouts"><legend>展示方式</legend><div class="ma-layout-cards">${Object.entries(layouts).map(([k,v],i)=>`<label class="ma-layout"><input type="radio" name="layout" value="${k}"${i===0?' checked':''}><span class="ma-layout-vis">${svg(preview[k],26)}</span><b>${v}</b><small>${k==='cards'?'一屏看多张研究卡片':k==='board'?'按资料分成任务列':'逐行对照来源与字段'}</small></label>`).join('')}</div></fieldset><fieldset class="ma-picks"><legend>使用这些资料</legend><div class="ma-source-grid">${Object.entries(sources).map(([key,s],i)=>`<label class="ma-source-pick"><input type="checkbox" name="source" value="${key}"${i===0?' checked':''}><i class="ma-ico tone-${s.color}">${svg(icons[s.icon],16)}</i><span><b>${s.label}</b><small>${s.note} · ${s.rows.length} 条</small></span></label>`).join('')}</div></fieldset><div class="ma-form-actions"><button type="submit" class="ma-primary">创建工作台</button><span role="status" data-ma-form-error></span></div></div>
      <aside class="ma-form-side"><small>将生成的应用</small><div class="ma-preview" data-ma-preview><div class="ma-preview-head"><i class="ma-preview-ico" data-ma-preview-ico>${svg(icons.cards,18)}</i><div><b data-ma-preview-name>我的工作台</b><span data-ma-preview-meta>研究卡片 · 1 个来源 · 2 条记录</span></div></div><div class="ma-preview-mock is-cards" data-ma-preview-mock></div></div><ul class="ma-build-notes"><li>${svg(icons.check,13)}只读取勾选的授权资料</li><li>${svg(icons.check,13)}未勾选的记录不会出现在应用里</li><li>${svg(icons.check,13)}可以随时回来调整资料来源</li></ul></aside>
    </form></div>`;
  }
  function updatePreview(){
    const form=q('[data-ma-form]'); if(!form) return;
    const fd=new FormData(form);
    const name=String(fd.get('name')||'').trim()||'我的工作台';
    const layout=Object.hasOwn(layouts,fd.get('layout'))?String(fd.get('layout')):'cards';
    const chosen=fd.getAll('source').filter(k=>Object.hasOwn(sources,k));
    const count=chosen.reduce((n,k)=>n+sources[k].rows.length,0);
    q('[data-ma-preview-name]').textContent=name;
    q('[data-ma-preview-meta]').textContent=`${layouts[layout]} · ${chosen.length||0} 个来源 · ${count} 条记录`;
    q('[data-ma-preview-ico]').innerHTML=svg({cards:icons.cards,board:icons.board,table:icons.table}[layout],18);
    const mock=q('[data-ma-preview-mock]');
    mock.className=`ma-preview-mock is-${layout}`;
    mock.innerHTML=layout==='cards'?'<i></i><i></i><i></i><i></i>':layout==='board'?'<div><i></i><i></i><i></i></div><div><i></i><i></i></div>':'<i></i><i></i><i></i><i></i>';
  }

  function customView(){
    const rows=custom.sources.flatMap(key=>sources[key].rows.map(row=>[...row,key]));
    const table=`<div class="ma-tablewrap"><table><thead><tr><th>记录</th><th>类型</th><th>说明</th><th>来源</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td><span class="ma-intent">${esc(sources[r[3]].label)}</span></td></tr>`).join('')}</tbody></table></div>`;
    const cards=`<div class="ma-source-grid">${rows.map(r=>`<article class="ma-item ma-ccard"><small class="ma-chip">${esc(sources[r[3]].label)}</small><h4>${esc(r[0])}</h4><p>${esc(r[2])}</p><span class="ma-ccard-type">${esc(r[1])}</span></article>`).join('')}</div>`;
    const board=`<div class="ma-live-board">${custom.sources.map(k=>`<article class="ma-item"><header><i class="ma-ico tone-${sources[k].color}">${svg(icons[sources[k].icon],14)}</i><b>${sources[k].label}</b><span class="ma-count">${sources[k].rows.length}</span></header><ul>${sources[k].rows.map(r=>`<li><b>${esc(r[0])}</b><small>${esc(r[1])}</small></li>`).join('')}</ul></article>`).join('')}</div>`;
    return `<div class="ma-context ma-custom"><small class="ma-crumb">${layouts[custom.layout]} · 我的应用</small><h3>${esc(custom.name)}</h3><p>由 ${custom.sources.length} 个授权资料来源的 ${rows.length} 条记录组成。</p><div class="ma-custom-tags">${custom.sources.map(k=>`<span class="ma-intent">${sources[k].label}</span>`).join('')}<span class="ma-intent">仅使用授权的资料</span></div>${custom.layout==='table'?table:custom.layout==='board'?board:cards}</div>`;
  }

  function render(){
    const names={app:apps[active]||custom?.name,context:'我的 Context',build:'搭建我的应用'};
    title.textContent=names[mode];
    q('[data-ma-app="custom"]').hidden=!custom;
    q('[data-ma-custom-name]').textContent=custom?.name||'我的应用';
    page.querySelectorAll('[data-ma-app]').forEach(b=>b.setAttribute('aria-pressed',pressed(mode==='app'&&b.dataset.maApp===active)));
    page.querySelectorAll('[data-ma-shell]').forEach(b=>b.setAttribute('aria-pressed',pressed(b.dataset.maShell===(mode==='build'?'context':mode))));
    surface.innerHTML=mode==='context'?contextView():mode==='build'?buildView():({social:socialView,operations:opsView,keywords:keywordsView,custom:customView}[active])();
    if (mode==='build') updatePreview();
    surface.scrollTop=0;
  }

  page.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if (!b||b.type==='submit') return;
    if ('maBuild' in b.dataset) {mode='build';render();q('input[name="name"]').focus({preventScroll:true});return;}
    let key='',value='';
    if (b.dataset.maApp) {active=b.dataset.maApp;mode='app';key='maApp';value=active;}
    else if (b.dataset.maShell) {mode=b.dataset.maShell;key='maShell';value=mode;}
    else if (b.dataset.maSocial) {social=b.dataset.maSocial;key='maSocial';value=social;}
    else if ('maSave' in b.dataset) {key='maSave';value=b.dataset.maSave;const i=Number(value);if(saved.has(i))saved.delete(i);else saved.add(i);}
    else if (b.dataset.maOps) {ops=b.dataset.maOps;key='maOps';value=ops;if('maInbox' in b.dataset){inbox=Number(b.dataset.maInbox);key='maInbox';value=b.dataset.maInbox;}}
    else if ('maInbox' in b.dataset) {inbox=Number(b.dataset.maInbox);key='maInbox';value=b.dataset.maInbox;}
    else if ('maSort' in b.dataset) {ascending=!ascending;key='maSort';value='';}
    else return;
    render();
    const again=[...page.querySelectorAll('button')].find(n=>n.dataset[key]===value);
    again?.focus({preventScroll:true});
  });
  page.addEventListener('input',e=>{
    if (e.target.closest('[data-ma-form]')) {updatePreview();return;}
    if (!e.target.matches('[data-ma-keyword-filter]')) return;
    filter=e.target.value;
    const rows=keywordRows();
    q('[data-ma-keyword-rows]').innerHTML=rows;
    q('[data-ma-keyword-empty]').hidden=!!rows;
  });
  page.addEventListener('change',e=>{
    if (e.target.closest('[data-ma-form]')) updatePreview();
  });
  page.addEventListener('submit',e=>{
    if (!e.target.matches('[data-ma-form]')) return;
    e.preventDefault();
    const form=new FormData(e.target), chosen=form.getAll('source').filter(k=>Object.hasOwn(sources,k));
    const name=String(form.get('name')||'').trim(),layout=String(form.get('layout'));
    if (!name||!chosen.length||!Object.hasOwn(layouts,layout)) {q('[data-ma-form-error]').textContent='请填应用名称，至少选择一个资料来源。';return;}
    custom={name,sources:chosen,layout};active='custom';mode='app';render();q('[data-ma-app="custom"]').focus();
  });
  page.addEventListener('keydown',e=>{
    if (e.target.closest('input,select,textarea')||((e.key==='Enter'||e.key===' ')&&e.target.closest('button'))) e.stopPropagation();
  });
  render();
})();
