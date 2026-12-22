/* =============================================================
 * STRIPE STUDIO · 三条纹智选 —— 应用逻辑
 * 纯本地检索 / 规则引擎，不依赖网络与第三方 SDK，保证运行稳定可复现
 * ============================================================= */
(function(){
'use strict';

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const delay = ms => new Promise(r => setTimeout(r, ms));
const ico = (id, cls='') => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;

let toastTimer;
function toast(msg, ok=true){
  const el = $('#toast');
  el.innerHTML = (ok ? ico('check') : ico('info')) + esc(msg);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('show'), 2400);
}

/* ---------------- 导航 ---------------- */
function go(view){
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-'+view));
  $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.nav === view));
  window.scrollTo({top:0, behavior:'smooth'});
}
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]');
  if(nav){ e.preventDefault(); go(nav.dataset.nav); }
});

/* ---------------- 转人工弹窗 ---------------- */
function openHuman(issue){
  const m = $('#humanModal');
  m.classList.add('show'); m.setAttribute('aria-hidden','false');
  $('#humanDone').hidden = true;
  if(issue) $('#hIssue').value = issue;
}
function closeHuman(){
  const m = $('#humanModal');
  m.classList.remove('show'); m.setAttribute('aria-hidden','true');
}
['#headerHuman','#qaHuman','#footerHuman'].forEach(id => $(id).addEventListener('click', ()=>openHuman()));
$('#humanClose').addEventListener('click', closeHuman);
$('#humanModal').addEventListener('click', e => { if(e.target.id === 'humanModal') closeHuman(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeHuman(); });
$('#humanSubmit').addEventListener('click', () => {
  const issue = $('#hIssue').value.trim();
  if(!issue){ toast('先写一句问题摘要，方便真人同事接手', false); $('#hIssue').focus(); return; }
  const ticket = 'SS-' + new Date().toISOString().slice(2,10).replace(/-/g,'') + '-' + Math.floor(1000+Math.random()*9000);
  const d = $('#humanDone');
  d.hidden = false;
  d.innerHTML = `<b>${ico('check')} 工单已生成（演示）</b>
    <p>称呼：${esc($('#hName').value.trim() || '（未填写）')}　·　响应级别：${esc($('#hLevel').value)}<br>
    问题已摘要记录。真实环境中会转交品牌官方客服或门店同事；本演示不会保存或提交任何信息。</p>
    <span class="ticket">${ticket}</span>`;
  toast('转人工工单已生成');
});

/* =============================================================
 * 一、知识库浏览器
 * ============================================================= */
function initKB(){
  $('#kbCount').textContent = KB.length;
  $('#kbVersion').textContent = KB_META.version;
  $('#kbDisclaimer').textContent = KB_META.disclaimer;
  const cats = Array.from(new Set(KB.map(k=>k.cat)));
  $('#kbCatCount').textContent = cats.length + ' 个分类';
  $('#kbFilters').innerHTML = `<button class="active" data-cat="all">全部 ${KB.length}</button>` +
    cats.map(c=>`<button data-cat="${c}">${c} ${KB.filter(k=>k.cat===c).length}</button>`).join('');
  renderKBList('all');
  $('#kbFilters').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if(!b) return;
    $$('#kbFilters button').forEach(x=>x.classList.toggle('active', x===b));
    renderKBList(b.dataset.cat);
  });
  $('#kbList').addEventListener('click', e => {
    const it = e.target.closest('.kb-item'); if(!it) return;
    it.classList.toggle('open');
  });
}
function renderKBList(cat){
  const list = cat === 'all' ? KB : KB.filter(k=>k.cat===cat);
  $('#kbList').innerHTML = list.map(k => `
    <div class="kb-item" data-id="${k.id}">
      <div class="ki-top"><span class="ki-id">${k.id}</span><span class="ki-cat">${k.cat}</span></div>
      <div class="ki-title">${esc(k.title)}</div>
      <div class="ki-body">${esc(k.content)}
        <span class="ki-src">来源：${esc(k.source)}</span>
        ${k.url ? `<a href="${k.url}" target="_blank" rel="noopener">查看公开来源 ${ico('external')}</a>` : ''}
      </div>
    </div>`).join('');
}

/* =============================================================
 * 二、智能问答：意图 → 护栏 → 检索 → 组织 → 诚信收口
 * ============================================================= */
const SUGGESTED = [
  'BOOST 和 PRIMEKNIT 分别是什么？',
  '新手跑者该怎么选第一双跑鞋？',
  'Samba 为什么从足球鞋变成穿搭款？',
  '三叶草和三条纹标志有什么区别？',
  'adidas 在环保材质上做了什么？',
  '尺码偏小吗？官方怎么说明？',
  '现在这双鞋多少钱、有货吗？',
  'Yeezy 椰子鞋还能推荐吗？'
];
const QUICK = ['BOOST 和 PRIMEKNIT 分别是什么？','新手跑者该怎么选第一双跑鞋？','尺码偏小吗？官方怎么说明？','现在这双鞋多少钱、有货吗？'];

function initQA(){
  $('#quickRow').innerHTML = `<span class="qr-label">试试问：</span>` + QUICK.map((q,i)=>
    `<button data-q="${esc(q)}"${i===3?' style="border-style:dashed"':''}>${esc(q)}</button>`).join('');
  $('#quickRow').addEventListener('click', e=>{
    const b=e.target.closest('button[data-q]'); if(b) submitQA(b.dataset.q);
  });
  $('#qaSend').addEventListener('click', ()=>submitQA($('#qaInput').value));
  $('#qaInput').addEventListener('keydown', e=>{
    if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); submitQA($('#qaInput').value); }
  });
  $('#qaInput').addEventListener('input', function(){ this.style.height='auto'; this.style.height=Math.min(this.scrollHeight,110)+'px'; });
  $('#qaClear').addEventListener('click', ()=>{ $('#chatLog').innerHTML=''; welcome(); toast('对话已清空'); });
  $('#chatLog').addEventListener('click', e=>{
    const chip = e.target.closest('.src-chip');
    if(chip){
      const bubble = chip.closest('.bubble');
      const old = bubble.querySelector('.src-detail[data-id="'+chip.dataset.kid+'"]');
      if(old){ old.remove(); return; }
      bubble.querySelectorAll('.src-detail').forEach(x=>x.remove());
      const k = KB.find(x=>x.id===chip.dataset.kid);
      if(!k) return;
      const d = document.createElement('div');
      d.className='src-detail'; d.dataset.id=k.id;
      d.innerHTML = `<b>${k.id} · ${esc(k.title)}</b>${esc(k.content)}
        <span class="src-origin">来源：${esc(k.source)} · ${KB_META.version}</span>
        ${k.url?`<a href="${k.url}" target="_blank" rel="noopener">查看公开来源 ${ico('external')}</a>`:''}`;
      chip.closest('.src-wrap').appendChild(d);
      return;
    }
    const f = e.target.closest('.followups button');
    if(f) submitQA(f.dataset.q);
    const h = e.target.closest('.js-human');
    if(h) openHuman(h.dataset.issue || '');
  });
  welcome();
}

function appendUser(text){
  $('#chatLog').insertAdjacentHTML('beforeend',
    `<div class="msg user"><div class="msg-avatar"><svg></svg></div><div class="msg-body"><div class="bubble">${esc(text)}</div></div></div>`);
  scrollChat();
}
function scrollChat(){ const l=$('#chatLog'); l.scrollTop = l.scrollHeight; }
function botWrap(inner){
  return `<div class="msg"><div class="msg-avatar">${ico('stripes')}</div><div class="msg-body">${inner}</div></div>`;
}
function welcome(){
  $('#chatLog').insertAdjacentHTML('beforeend', botWrap(`
    <div class="bubble">
      <p class="lead">你好，我是条纹顾问。每条结论都标依据，超出范围我会直说。</p>
      <p>品牌历史、产品科技、系列定位、选购思路、环保材质、会员规则都能问；价格、库存、鉴定与医疗类问题我会说明边界，不硬凑答案。</p>
      <div class="followups">${SUGGESTED.slice(0,3).map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <div class="honest-note">${ico('info')}<span>本服务为概念作品演示，非 adidas 官方产品；信息以官方渠道为准。</span></div>
    </div>`));
  scrollChat();
}

/* --- 检索：中文 2-gram + 关键词 + 同义词扩展 --- */
function tokenize(q){
  const s = q.toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9\s]/g,' ').trim();
  const parts = s.split(/\s+/).filter(Boolean);
  const out = new Set();
  parts.forEach(t=>{
    out.add(t);
    if(/[\u4e00-\u9fa5]/.test(t) && t.length>=2)
      for(let i=0;i<t.length-1;i++) out.add(t.slice(i,i+2));
  });
  return Array.from(out);
}
function expand(terms){
  const set = new Set(terms);
  terms.forEach(t => { if(SYNONYMS[t]) SYNONYMS[t].forEach(x=>set.add(String(x).trim())); });
  Object.keys(SYNONYMS).forEach(k=>{ if(terms.some(t=>t.includes(k)&&k.length>=2)) SYNONYMS[k].forEach(x=>set.add(String(x).trim())); });
  return Array.from(set).filter(Boolean);
}
function retrieve(q){
  // 原始词权重 1，同义词扩展降权至 0.45，避免泛化联想盖过问题主体
  const raw = tokenize(q), rawSet = new Set(raw);
  const terms = expand(raw).map(t => ({t, w: rawSet.has(t) ? 1 : 0.45}));
  const scored = KB.map(k=>{
    const key = k.keywords.join(' ').toLowerCase();
    const title = k.title.toLowerCase();
    const body = k.content.toLowerCase();
    let s = 0, hits = 0;
    terms.forEach(({t,w})=>{
      if(t.length < 1) return;
      if(key.includes(t)){ s += (4 + (t.length>=3?1:0)) * w; hits += w; }
      if(title.includes(t)){ s += 3*w; hits += w; }
      if(body.includes(t)){ s += (t.length>=3?1.6:0.8) * w; }
    });
    if(/(怎么选|如何选|选购|推荐|选哪|适合我|第一双|入门)/.test(q) && k.cat==='场景选购') s += 2.5;
    if(/(历史|创立|标志|logo|文化)/.test(q) && k.cat==='品牌历史') s += 1.5;
    if(/(科技|中底|鞋面|材质|原理|是什么)/.test(q) && k.cat==='产品科技') s += 1.5;
    return {k, s, hits};
  }).sort((a,b)=>b.s-a.s);
  return {top:scored[0], list:scored};
}
function firstSentence(s){
  const m = String(s).split(/(?<=[。；])/);
  return m[0].length > 95 ? m[0].slice(0,95)+'…' : m[0];
}
function relatedQuestions(cat){
  const pool = SUGGESTED.filter(q=>q!=='现在这双鞋多少钱、有货吗？');
  const map = {
    '产品科技':['BOOST 和 PRIMEKNIT 分别是什么？','新手跑者该怎么选第一双跑鞋？'],
    '经典系列':['Samba 为什么从足球鞋变成穿搭款？','三叶草和三条纹标志有什么区别？'],
    '品牌历史':['三叶草和三条纹标志有什么区别？','adidas 在环保材质上做了什么？'],
    '场景选购':['新手跑者该怎么选第一双跑鞋？','BOOST 和 PRIMEKNIT 分别是什么？'],
    '可持续':['adidas 在环保材质上做了什么？','三叶草和三条纹标志有什么区别？'],
    '会员与服务':['尺码偏小吗？官方怎么说明？','adiClub 会员是什么？'],
    '诚信边界':['Yeezy 椰子鞋还能推荐吗？','尺码偏小吗？官方怎么说明？']
  };
  return (map[cat] || pool.slice(0,2)).slice(0,2);
}
function srcChips(items){
  return `<div class="src-wrap"><div class="src-label">${ico('quote')} 依据来源（点击查看原文）</div>
    <div class="src-chips">${items.map(({k})=>`<button class="src-chip" data-kid="${k.id}">${k.id} · ${esc(k.title)} ${ico('external')}</button>`).join('')}</div></div>`;
}
function honestNote(){ return `<div class="honest-note">${ico('shield')}<span>以上依据品牌公开知识库整理，不构成购买建议；价格、库存与售后以 adidas 官方渠道为准。</span></div>`; }
function followups(list){ return `<div class="followups">${list.map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`; }
function refuseBlock(rule, extra){
  return `<div class="refuse-card">
    <div class="refuse-tag">${ico('shield')} 安全拒答 · ${esc(rule ? rule.label : '知识库暂无可靠依据')}</div>
    <p>${esc(extra || (rule ? rule.reply : '我没有在知识库里找到足够相关的条目，不想用猜测来凑一个听起来像样的答案。'))}</p>
    ${rule ? `<p class="refuse-tip">${esc(rule.tip)}</p>` : '<p class="refuse-tip">换个品牌、科技或选购场景类的问题，或直接交给真人同事。</p>'}
    <div class="refuse-actions">
      <button class="js-human" data-issue="${esc(extra||'')}">${ico('headset')} 一键转人工</button>
      <button class="alt js-kb">${ico('layers')} 看看知识库有什么</button>
    </div>
  </div>` + (rule && rule.id==='S01' ? srcChips([{k:KB.find(k=>k.id==='K20')},{k:KB.find(k=>k.id==='K24')}]) : honestNote());
}
document.addEventListener('click', e=>{
  if(e.target.closest('.js-kb')){
    const p = $('.kb-panel');
    p.scrollIntoView({behavior:'smooth', block:'center'});
    p.style.transition='box-shadow .3s'; p.style.boxShadow='0 0 0 3px rgba(0,87,216,.25)';
    setTimeout(()=>p.style.boxShadow='',1400);
  }
});

function buildAnswer(q, r){
  const best = r.top;
  if(!best || best.s < 5 || best.hits === 0){
    return botWrap(refuseBlock(null, '关于「'+q.slice(0,40)+'」，我没有在知识库里找到足够相关的条目。')) +
      '';
  }
  const show = r.list.filter(x=>x.s>0 && x.s>=best.s*0.42).slice(0,3);
  const extras = show.slice(1);
  let html = `<div class="bubble"><p class="lead">${esc(best.k.content)}</p>`;
  if(extras.length){
    html += `<ul>${extras.map(x=>`<li>${esc(firstSentence(x.k.content))}</li>`).join('')}</ul>`;
  }
  html += srcChips(show) + honestNote() + followups(relatedQuestions(best.k.cat)) + `</div>`;
  return botWrap(html);
}

let busy = false;
async function submitQA(raw){
  if(busy) return;
  const q = String(raw||'').trim();
  if(!q){
    const s = $('.input-shell'); s.classList.add('shake');
    setTimeout(()=>s.classList.remove('shake'),400);
    toast('先输入一个问题吧', false); return;
  }
  if(q.length > 200){ toast('问题有点长，精简到 200 字以内更准', false); return; }
  busy = true;
  $('#qaInput').value = ''; $('#qaInput').style.height='auto';
  appendUser(q);

  // 分步加载提示：意图 → 护栏 → 检索 → 组织
  const steps = ['识别问题意图与同义词','执行安全护栏检查','检索知识库并加权排序','组织答案与来源引用'];
  $('#chatLog').insertAdjacentHTML('beforeend', `<div class="loading-msg" id="loadingMsg">
    <div class="msg-avatar">${ico('stripes')}</div>
    <div class="loading-box"><div class="lt">${ico('refresh')} 正在检索品牌知识库…</div>
      <div class="load-steps">${steps.map((s,i)=>`<span data-i="${i}"><i></i>${s}</span>`).join('')}</div>
      <div class="load-bar"><i></i></div></div></div>`);
  scrollChat();
  for(let i=0;i<steps.length;i++){
    const el = $(`.loading-msg .load-steps span[data-i="${i}"]`);
    if(i>0) $('.loading-msg .load-steps span[data-i="'+(i-1)+'"]').className='done';
    if(el) el.className='on';
    $('.loading-msg .load-bar i').style.width = ((i+1)/steps.length*100)+'%';
    await delay(230);
  }
  await delay(160);
  $('#loadingMsg').remove();

  const rule = SAFE_RULES.find(r=>r.test.test(q));
  if(rule){
    $('#chatLog').insertAdjacentHTML('beforeend', botWrap(refuseBlock(rule)) + `<div class="msg"><div class="msg-avatar">${ico('stripes')}</div><div class="msg-body">${followups(['BOOST 和 PRIMEKNIT 分别是什么？','新手跑者该怎么选第一双跑鞋？'])}</div></div>`);
  } else {
    const r = retrieve(q);
    $('#chatLog').insertAdjacentHTML('beforeend', buildAnswer(q, r));
  }
  scrollChat();
  busy = false;
}

/* =============================================================
 * 三、个性化推荐
 * ============================================================= */
const recoState = {scene:null, feel:[], style:null};
function initReco(){
  $$('.chip-group').forEach(g=>{
    g.addEventListener('click', e=>{
      const c = e.target.closest('.chip'); if(!c) return;
      const group = g.dataset.group, val = c.dataset.val, max = Number(g.dataset.max||1);
      if(max === 1){
        $$('.chip',g).forEach(x=>x.classList.toggle('active', x===c));
        recoState[group] = c.classList.contains('active') ? val : null;
      } else {
        if(c.classList.contains('active')) c.classList.remove('active');
        else if($$('.chip.active',g).length >= max){ toast('最多选 '+max+' 项，先取消一项', false); return; }
        else c.classList.add('active');
        recoState[group] = $$('.chip.active',g).map(x=>x.dataset.val);
      }
    });
  });
  $('#recoGo').addEventListener('click', doReco);
  $('#recoResult').addEventListener('click', e=>{
    const b = e.target.closest('[data-ask]');
    if(b){ go('qa'); submitQA(b.dataset.ask); }
    const s = e.target.closest('[data-src]');
    if(s){
      go('qa');
      const item = $('.kb-item[data-id="'+s.dataset.src+'"]');
      if(item){ item.classList.add('open'); item.scrollIntoView({behavior:'smooth',block:'center'}); }
    }
  });
}
function doReco(){
  const {scene,feel,style} = recoState;
  if(!scene){ toast('先选一个使用场景，我再开始匹配', false); $('.chip-group[data-group="scene"]').scrollIntoView({behavior:'smooth',block:'center'}); return; }
  const maxPossible = 4 + feel.length*3 + (style?2.5:0);
  const ranked = PRODUCTS.map(p=>{
    let s=0; const hit=[];
    if(p.tags.includes(scene)){ s+=4; hit.push(scene); }
    feel.forEach(f=>{ if(p.tags.includes(f)){ s+=3; hit.push(f); } });
    if(style && p.tags.includes(style)){ s+=2.5; hit.push(style); }
    return {p, s, pct: Math.round(Math.min(100, s/maxPossible*100)), hit};
  }).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,3);
  const label = k => ({scene:'场景',feel:'脚感/取向',style:'风格'})[k];
  const summary = `场景「${scene}」${feel.length?' · '+feel.join('/'):''}${style?' · '+style:''}`;
  let html = `<div class="result-head"><div><h3>你的智选清单 · Top ${ranked.length}</h3><p>依据 ${summary} 与知识库系列定位标签匹配得出</p></div>
    <span class="stamp">${ico('shield')} 无价格 / 无库存承诺</span></div>`;
  if(!ranked.length){
    html += `<div class="empty-state"><span class="empty-ico">${ico('search')}</span><h3>这次没匹配上</h3><p>这组偏好在现有 8 个系列定位里重合度太低。我不硬凑一个「差不多」的推荐，换个场景或去问顾问都行。</p>
      <div class="empty-chips"><span>换个场景</span><span>问条纹顾问</span></div></div>`;
  } else {
    ranked.forEach((x,i)=>{
      html += `<div class="reco-card" style="animation-delay:${i*.08}s">
        <div class="rank"><b>0${i+1}</b><span>MATCH</span></div>
        <div>
          <h4>${esc(x.p.name)}</h4><div class="reco-line">${esc(x.p.line)}</div>
          <p class="reco-desc">${esc(x.p.desc)}</p>
          <div class="reco-why"><b>为什么匹配：</b>你选的「${x.hit.map(esc).join('、')}」与该系列在知识库中的定位标签重合；推荐依据来自公开产品分类思路，不含报价与促销。</div>
          <div class="reco-foot"><div class="score-bar"><i style="width:${x.pct}%"></i></div><span class="score-num">${x.pct}%</span>
            ${x.p.refs.slice(0,2).map(id=>`<button class="btn-mini" data-src="${id}">${id} 依据</button>`).join('')}
            <button class="btn-mini" data-ask="关于 ${esc(x.p.name)}，它适合什么场景？">${ico('chat')} 去问顾问</button>
          </div>
        </div></div>`;
    });
    html += `<div class="reco-summary">${ico('info')}<div><b>还需要真人帮忙？</b><p>尺码、售后、订单与价格类问题不在我的知识范围。点右上角「转人工」，或直接前往 adidas 官方商城 / App 查看实时信息。</p></div></div>`;
  }
  $('#recoResult').innerHTML = html;
  toast('已生成 '+ranked.length+' 条可溯源建议');
}

/* =============================================================
 * 四、文案工坊
 * ============================================================= */
function initCopy(){
  $('#copyProduct').innerHTML = PRODUCTS.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  $('#copyScene').innerHTML = Object.keys(COPY_SCENES).map(s=>`<option>${s}</option>`).join('');
  $('#copyTone').innerHTML = Object.keys(COPY_TONES).map(t=>`<option>${t}</option>`).join('');
  // 合规护栏演示开关
  const sw = document.createElement('label');
  sw.className = 'stress-switch';
  sw.innerHTML = `<input type="checkbox" id="stressTest"><span>注入夸大词，测试合规护栏</span>`;
  $('.copy-layout .form-card .form-note').before(sw);
  $('#copyGo').addEventListener('click', doCopy);
  $('#copyResult').addEventListener('click', e=>{
    const b = e.target.closest('[data-copy]'); if(!b) return;
    const card = b.closest('.copy-card');
    const text = card.querySelector('.copy-title').textContent + '\n\n' + card.querySelector('.copy-text').textContent + '\n\n' + card.querySelector('.copy-cta').textContent;
    navigator.clipboard?.writeText(text).then(()=>toast('文案已复制')).catch(()=>toast('复制失败，可手动选中文本', false));
  });
}
function complianceScan(text, stress){
  let out = text, hits = [];
  if(stress){
    out = out.replace('。', '，全网最低价，绝对第一，100% 有效，错过再无。', 1);
  }
  BANNED_WORDS.forEach(w=>{
    if(out.includes(w)){ hits.push(w); out = out.split(w).join('〔已删除夸大表述〕'); }
  });
  return {text:out, hits};
}
function doCopy(){
  const p = PRODUCTS.find(x=>x.id===$('#copyProduct').value);
  const scene = $('#copyScene').value, tone = $('#copyTone').value;
  const audience = $('#copyAudience').value, len = $('#copyLen').value;
  const stress = $('#stressTest').checked;
  const s = COPY_SCENES[scene];
  const tones = [tone, ...Object.keys(COPY_TONES).filter(t=>t!==tone)].slice(0,3);
  const ctaMap = {'潜在新客':'先了解产品线，再决定要不要出发','adiClub 会员':'查看会员专属内容与活动','复购老客':'对照上次的脚感，看看新选择','校园 / 跑团':'把这份选购思路分享给队友'};
  let totalHits = 0;
  const cards = tones.map((t, i)=>{
    const T = COPY_TONES[t];
    const fact = KB.find(k=>k.id===p.refs[0]);
    const hook = s.hook[i % s.hook.length];
    let title = `${hook}，${p.name.split(' ')[0]} 陪你把这一步走稳`;
    let body = `${T.adj[i % T.adj.length]}。${s.benefit}：${p.desc}`;
    if(len !== 'short') body += `\n${fact ? '公开资料里能查到的是：'+fact.title+'。' : ''}我们把依据摆在下面，选择交给你。`;
    if(len === 'long') body += `\n从 1949 年三条纹诞生到今天的材料与中底科技，品牌一直围着「使用者的真实反馈」迭代产品；这也是这份文案只讲可核实事实、不喊口号的原因。`;
    if(len === 'short') body = `${T.adj[i % T.adj.length]} ${s.benefit}。`;
    const scan = complianceScan(title + '|' + body, stress);
    const [st, sb] = scan.text.split('|');
    totalHits += scan.hits.length;
    return `<div class="copy-card" style="animation-delay:${i*.09}s">
      <div class="copy-card-top"><span class="copy-tag">版本 ${String.fromCharCode(65+i)}</span>
        <span class="tone-name">${esc(t)}</span><span class="voice">${esc(T.voice)}</span>
        <button class="copy-btn" data-copy="1">${ico('copy')} 复制</button></div>
      <div class="copy-title">${esc(st)}</div>
      <div class="copy-text">${esc(sb)}</div>
      <div class="copy-cta">${esc(ctaMap[audience])} →</div>
      <div class="copy-meta">
        <span class="ok">${ico('check')} ${scan.hits.length ? '合规已处理' : '合规校验通过'}</span>
        ${scan.hits.length?`<span class="warn">拦截 ${scan.hits.length} 处夸大表述：${esc(scan.hits.slice(0,3).join('、'))}</span>`:''}
        <span>依据：${p.refs.join(' / ')}</span><span>受众：${esc(audience)}</span><span>概念作品 · 非官方文案</span>
      </div>
    </div>`;
  }).join('');
  $('#copyResult').innerHTML = `<div class="result-head"><div><h3>三版候选文案</h3><p>${esc(scene)} × ${esc(p.name)} × ${esc(audience)}</p></div>
      <span class="stamp">${ico('shield')} 事实来自知识库</span></div>` + cards +
    `<div class="compliance">${ico('shield')}<div><b>合规护栏报告</b>
      已扫描 ${BANNED_WORDS.length} 个绝对化 / 夸大 / 限时施压类违禁词，${totalHits?`共拦截并替换 <strong>${totalHits}</strong> 处命中表述`:'未发现命中'}。
      文案仅使用知识库中可核实的产品定位与科技事实，不生成价格、折扣、疗效与「必买」类催促；所有版本均标注「非官方文案」与依据编号。
      ${stress?'<br><em>本次为护栏演示：故意注入夸大词后已被逐条删除，说明规则确实在工作。</em>':''}
    </div></div>`;
  toast('已生成 3 版文案并完成合规校验');
}

/* =============================================================
 * 五、评论情感洞察
 * ============================================================= */
function analyzeLine(line){
  const raw = line.trim();
  const merged = Object.assign({}, SENTIMENT.pos, SENTIMENT.neg);
  const words = Object.keys(merged).sort((a,b)=>b.length-a.length);
  let work = raw, score = 0, hits = [];
  words.forEach(w=>{
    let idx = work.indexOf(w);
    if(idx < 0) return;
    let v = merged[w];
    const before = work.slice(Math.max(0,idx-3), idx);
    // 否定词翻转
    if(SENTIMENT.negator.some(n=>before.endsWith(n))) v = -v * 0.85;
    // 程度副词加权
    let deg = 1;
    Object.keys(SENTIMENT.degree).forEach(d=>{ if(before.endsWith(d)) deg = SENTIMENT.degree[d]; });
    score += v * deg;
    hits.push({w, v: +(v*deg).toFixed(1)});
    work = work.slice(0,idx) + '　'.repeat(w.length) + work.slice(idx+w.length);
  });
  const aspects = Object.keys(SENTIMENT.aspects).filter(a => SENTIMENT.aspects[a].some(k=>raw.includes(k)));
  const label = score >= 1.5 ? 'pos' : (score <= -1.5 ? 'neg' : 'neu');
  return {text:raw, score:+score.toFixed(1), label, hits, aspects};
}
function initInsight(){
  $('#loadSample').addEventListener('click', ()=>{ $('#reviewInput').value = REVIEW_SAMPLES; toast('已载入 9 条示例评论'); });
  $('#insightGo').addEventListener('click', doInsight);
}
function doInsight(){
  const lines = $('#reviewInput').value.split('\n').map(x=>x.trim()).filter(Boolean);
  if(!lines.length){ toast('先粘贴几行评论，或点「载入示例」', false); $('#reviewInput').focus(); return; }
  if(lines.length > 60){ toast('一次最多分析 60 条，已截取前 60 条', false); }
  const arr = lines.slice(0,60).map(analyzeLine);
  const cnt = {pos:0,neu:0,neg:0};
  arr.forEach(a=>cnt[a.label]++);
  const n = arr.length;
  const pct = k => Math.round(cnt[k]/n*100);
  const allWords = {};
  arr.forEach(a=>a.hits.forEach(h=>{ allWords[h.w] = (allWords[h.w]||0)+1; }));
  const cloud = Object.entries(allWords).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const aspectCount = {};
  arr.forEach(a=>a.aspects.forEach(x=>{ aspectCount[x]=(aspectCount[x]||0)+1; }));
  const aspectRows = Object.entries(aspectCount).sort((a,b)=>b[1]-a[1]);
  const negAspects = {};
  arr.filter(a=>a.label==='neg').forEach(a=>a.aspects.forEach(x=>negAspects[x]=(negAspects[x]||0)+1));
  const topNeg = Object.entries(negAspects).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const advice = [];
  if(topNeg.includes('尺码') || allWords['偏小'] || allWords['偏大']) advice.push('尺码类反馈集中：在商品页前置官方版型／尺码表入口（K17），并把「以详情页尺码表为准」写进导购话术。');
  if(topNeg.includes('质量')) advice.push('质量类负评需在 24h 内进入售后流程，同时在知识库补充官方护理与退换条件（K18、K23），减少信息不对称。');
  if(topNeg.includes('物流/服务')) advice.push('服务响应是主要失分点：把高频问题沉淀为可溯源问答，并保留一键转人工入口，避免机器人反复兜圈。');
  if(cnt.pos >= cnt.neg) advice.push('正面反馈里提到的科技与外观词可直接回灌文案工坊作为事实槽，但需过一遍违禁词校验，不做夸大转述。');
  if(!advice.length) advice.push('样本里没有明显负面集中项，建议扩大评论量并按尺码 / 舒适度 / 质量分维度持续监测。');

  const tagName = {pos:'正面',neu:'中性',neg:'负面'};
  let html = `<div class="result-head" style="margin-top:22px"><div><h3>洞察结果 · ${n} 条评论</h3><p>规则词典 + 否定 / 程度副词修正 · 示例数据，非真实用户评论</p></div>
    <span class="stamp">${ico('shield')} 纯本地分析，不上传</span></div>
    <div class="insight-summary">
      <div class="mini-card"><h3>${ico('pulse')} 情感分布</h3>
        <div class="senti-bar"><i class="sp" style="width:${pct('pos')}%"></i><i class="sn" style="width:${pct('neu')}%"></i><i class="sg" style="width:${pct('neg')}%"></i></div>
        <div class="senti-legend"><span><i style="background:var(--pos)"></i>正面 ${cnt.pos} (${pct('pos')}%)</span><span><i style="background:#9A9A93"></i>中性 ${cnt.neu} (${pct('neu')}%)</span><span><i style="background:var(--neg)"></i>负面 ${cnt.neg} (${pct('neg')}%)</span></div>
        <div class="keyword-cloud" style="margin-top:18px">${cloud.map(([w,c],i)=>`<span class="${i<3?'hot':''}">${esc(w)} ×${c}</span>`).join('')}</div>
      </div>
      <div class="mini-card"><h3>${ico('layers')} 维度归因</h3>
        <div class="aspect-list">${aspectRows.length?aspectRows.map(([a,c])=>`<div class="aspect-row"><b>${esc(a)}</b><div class="bar"><i style="width:${Math.round(c/n*100)}%"></i></div><small>${c} 条</small></div>`).join(''):'<p style="font-size:12px;color:var(--muted)">未命中预设维度词</p>'}</div>
        <p style="font-size:11px;color:var(--muted2);margin-top:14px">维度词表覆盖尺码、舒适度、外观、质量、价格、物流/服务六类，可随品牌词库扩展。</p>
      </div>
    </div>
    <div class="review-table">${arr.map((a,i)=>`<div class="review-row" style="animation-delay:${Math.min(i*.04,.5)}s">
      <div><div class="rv-text">${esc(a.text)}</div><div class="rv-aspects">${a.aspects.length?'维度：'+a.aspects.map(esc).join(' / '):'—'}${a.hits.length?' · 命中：'+a.hits.slice(0,4).map(h=>esc(h.w)).join('、'):''}</div></div>
      <span class="senti-tag ${a.label}">${tagName[a.label]}</span><span class="rv-score">${a.score>0?'+':''}${a.score}</span>
    </div>`).join('')}</div>
    <div class="action-box"><h3>${ico('spark')} 可行动洞察</h3><ul>${advice.map((t,i)=>`<li><b>0${i+1}</b><span>${esc(t)}</span></li>`).join('')}</ul></div>`;
  $('#insightResult').innerHTML = html;
  toast('已完成 '+n+' 条评论的情感归因');
}

/* =============================================================
 * 六、品牌与商业模块渲染
 * ============================================================= */
function initBiz(){
  const principles = [
    ['来源可溯','每条结论挂 K 编号与公开来源，可点开核对原文'],
    ['超范围拒答','检索分数不足或命中安全规则时明说边界，不硬凑'],
    ['不编价格','不生成折扣码、库存承诺、价格预测'],
    ['不推停产联名','Yeezy 合作已于 2022 年终止，不作推荐对象'],
    ['数据透明','示例评论、商业测算、非官方身份均显式标注'],
    ['人在回路','一键转人工工单，真人兜底复杂与售后问题']
  ];
  $('#principleGrid').innerHTML = principles.map(([b,s])=>`<div class="principle">${ico('shield')}<div><b>${b}</b><span>${s}</span></div></div>`).join('');
  $('#revenueTable tbody').innerHTML = BUSINESS.revenue.map(r=>`<tr>
    <td>${esc(r.name)}<br><span style="font-size:10.5px;color:var(--muted2);font-weight:600">${esc(r.type)}</span></td>
    <td>${esc(r.who)}</td><td>${esc(r.model)}</td><td>${esc(r.assumption)}</td><td class="amount">${esc(r.year)}</td></tr>`).join('') +
    `<tr style="background:#F1F1ED"><td>合计</td><td colspan="3">四条收入线 · 首年测算</td><td class="amount">¥108.4 万</td></tr>`;
  $('#costList').innerHTML = BUSINESS.cost.map(c=>`<div class="mini-row"><div><b>${esc(c.name)}</b><small>${esc(c.note)}</small></div><span class="val">${esc(c.year)}</span></div>`).join('') +
    `<div class="mini-row" style="border-top:1px solid var(--line);margin-top:4px;padding-top:14px"><div><b>合计</b><small>首年固定成本</small></div><span class="val">¥84.0 万</span></div>`;
  $('#channelList').innerHTML = BUSINESS.channels.map(c=>`<div class="mini-row"><div><b>${esc(c.name)}</b><small>${esc(c.note)}</small></div><span class="cac">${esc(c.cac)}</span></div>`).join('') +
    `<p style="font-size:11px;color:var(--muted2);margin-top:12px;line-height:1.7">CAC 为示意获客成本区间；按 MAU 50,000、付费率 3% 估算，单个付费用户获客成本约 ¥120，低于 ¥168 年费，单位经济模型成立。</p>`;
}

/* ---------------- 启动 ---------------- */
initKB();
initQA();
initReco();
initCopy();
initInsight();
initBiz();
})();
