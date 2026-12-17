(()=>{
 const page=document.querySelector('#timeline'), track=page.querySelector('.ot-track'),ring=page.querySelector('.ot-ring');
 const names=['Gmail','Figma','Chrome','Slack','ChatGPT','Notion','Codex','Grok Bot','Claude','WhatsApp','Zoom','GitHub'];
 const data=document.getElementById('orbit-context-data');
 const context=data?JSON.parse(data.textContent):null;
 const events=context?.events||[
 [3,'09:05','交付前先预览','销售希望先让客户预览导出结果，再正式发布。'],
 [9,'09:22','查看客户跟进消息','客户想知道导出的时间按哪个时区显示。'],
 [0,'09:41','客户提出需求','导出文件要包含账号 ID 和时区。'],
 [1,'10:12','设计方案更新','设计稿已补上账号 ID 和时区两列。'],
 [2,'10:36','阅读字段说明','账号 ID 按文本导出，保留开头的零。'],
 [10,'11:00','查看会议记录','会上确认：先测样本，再用真实大账号验证。'],
 [6,'11:26','样本验证通过','48 行样本全部通过，但还没测过真实大账号。'],
 [11,'11:40','查看导出代码审查','账号 ID 和时区已实现，代码还在等待合并。'],
 [5,'14:08','发布前还差一项检查','发布清单上，真实大账号验证仍未勾选。'],
 [7,'14:22','接回工作线索','上次停在样本验证，接下来要核对大账号的导出结果。'],
 [8,'14:25','明确下一步','先验证真实大账号，再确认代码合并和部署状态。'],
 [4,'14:30','起草客户更新','导出字段已补齐，待大账号验证通过后再确认发布时间。']];
 const icons=names.map((name,i)=>{const b=document.createElement('button');b.type='button';b.className='ot-logo';b.setAttribute('aria-label',name);b.innerHTML=`<img draggable="false" alt="" src="orbit/${i}.png">`;b.addEventListener('click',()=>select(events.findIndex(e=>e[0]===i)));ring.append(b);return b});
 const rows=events.map(([app,time,label],i)=>{const b=document.createElement('button');b.type='button';b.className='ot-row';b.innerHTML=`<time>${time}</time><i></i><img alt="" src="orbit/${app}.png"><span><small>${names[app]}</small>${label}</span><em>当前记录</em>`;b.addEventListener('click',()=>select(i));track.append(b);return b});
 const detail=page.querySelector('.ot-detail');
 const widths=[70,60,68,68,132,68,92,63,68,65,65,63];
 icons.forEach((b,i)=>b.style.setProperty('--icon',widths[i]+'px'));
 rows.forEach((b,i)=>b.style.setProperty('--icon',widths[events[i][0]]+'px'));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'), step=Math.PI/6;
 let index=context?.start??7,angle=events[index][0]*step,from=angle,to=angle,elapsed=1000,frame=0,prev=0;
 function show(i){
  index=i;const [app,time,title,text]=events[i];
  rows.forEach((row,j)=>{row.setAttribute('aria-pressed',j===i);row.tabIndex=i===j?0:-1});
  icons.forEach((b,j)=>{b.setAttribute('aria-pressed',j===app);b.tabIndex=-1});
  if(track.contains(document.activeElement))rows[i].focus({preventScroll:true});
  track.style.transform=`translateY(${-Math.max(0,Math.min(6,i-2.5))*79}px)`;
  page.querySelector('.ot-count').textContent=String(i+1).padStart(2,'0')+' / 12';
  detail.innerHTML=`<small>${names[app]} · ${time}</small><h3>${title}</h3><p>${text}</p>`;
  detail.getAnimations().forEach(a=>a.cancel());
  if(!reduce.matches)detail.animate([{opacity:0,transform:'scale(.35)'},{opacity:1,transform:'scale(1)'}],{duration:570,easing:'cubic-bezier(.4,0,.2,1)'});
 }
 function select(i){
  show(i);from=angle;const delta=events[i][0]*step-angle;
  to=angle+Math.atan2(Math.sin(delta),Math.cos(delta));elapsed=0;
  if(reduce.matches){angle=from=to;paint()}
 }
 function paint(){icons.forEach((b,i)=>{
  const a=angle-i*step,z=Math.cos(a),x=800+534*Math.sin(a),y=299+257*z;
  if(i===events[index][0]){
   detail.style.left=x+'px';detail.style.top=Math.max(588,y+61)+'px';
  }
  const size=.89+.21*z,rot=[-6,8,-5,7,7,-6,8,-7,4,-8,3,-7][i]+Math.sin(a)*1.8;
  b.style.transform=`translate3d(${x-46}px,${y-46}px,0) scale(${size}) rotate(${rot}deg)`;
  b.style.zIndex=z<0?'1':'4';b.style.filter=`blur(${(6.2*Math.pow((1-z)/2,1.68)).toFixed(2)}px)`;
  b.style.opacity=(.75+.25*z).toFixed(3);
 })}
 function tick(now){const dt=prev?Math.min(60,now-prev):0;prev=now;elapsed+=dt;
  if(elapsed<820){const x=elapsed/820;angle=from+(to-from)*(x<.5?4*x**3:1-4*(1-x)**3)}else{
   angle=to+(elapsed-820)*.000041;
   const app=(Math.round(angle/step)%12+12)%12;
   if(app!==events[index][0])show(events.findIndex(e=>e[0]===app));
  }
  paint();frame=requestAnimationFrame(tick);
 }
 function refresh(){cancelAnimationFrame(frame);prev=0;if(page.hidden||document.hidden)return;paint();if(!reduce.matches)frame=requestAnimationFrame(tick)}
 page.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('button'))e.stopPropagation()});
 document.addEventListener('keydown',e=>{if(page.hidden||e.metaKey||e.altKey||e.ctrlKey||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();select((index+(e.key==='ArrowUp'?11:1))%12);rows[index].focus({preventScroll:true})});
 new MutationObserver(refresh).observe(page,{attributes:true,attributeFilter:['hidden']});
 document.addEventListener('visibilitychange',refresh);reduce.addEventListener('change',refresh);show(index);refresh();
})();
