/* 首页渲染逻辑 */
$('#heroStats').innerHTML = D.brand.stats.map(s =>
  `<div class="hero-stat"><strong>${esc(s.value)}<small>${esc(s.unit)}</small></strong><span>${esc(s.label)}</span></div>`).join('');
$('#aboutIntro').textContent = D.brand.intro;
$('#primaryAddrTop').textContent = D.brand.primaryAddress;
$('#primaryAddrBottom').textContent = D.brand.primaryAddress;
$('#primaryAddrBanner').textContent = D.brand.primaryAddress;
$('#cultureList').innerHTML = D.culture.map(c =>
  `<div class="culture-item"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join('');
$('#fiveLines').innerHTML = D.fiveLines.map(l => {
  const sp = (D.spaces || []).find(s => s.name === l.name);
  return `<a class="line-card" href="${sp ? 'cases.html#space-' + esc(sp.key) : 'cases.html#spaces'}"><img src="${esc(l.img)}" alt="${esc(l.name)}" loading="lazy"><div class="body"><b>${esc(l.name)}</b><span>${esc(l.scene || sp?.scene || '')}</span></div></a>`;
}).join('');

// 四大入口 + 快捷入口
$('#portalGrid').innerHTML = D.portals.map((p, i) => `
  <a class="portal-card" href="${esc(p.href)}">
    <div class="pic"><img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">
      <span class="idx">0${i + 1}</span><span class="en">${esc(p.en)}</span></div>
    <div class="body">
      <h3 class="serif">${esc(p.title)}<span class="arrow">↗</span></h3>
      <div class="count">${esc(p.count)}</div>
      <div class="desc">${esc(p.desc)}</div>
      <div class="go"><span>进入对应专区</span><span>${esc(p.en)} →</span></div>
    </div></a>`).join('');
$('#quickStrip').innerHTML = D.quickLinks.map(q =>
  `<a class="quick-item" href="${esc(q.href)}"><b>${esc(q.title)}</b><span>${esc(q.desc)}</span></a>`).join('');

// 旗舰画册：点击进入独立详情页
$('#featureGrid').innerHTML = D.products.filter(p => p.cat === '旗舰画册').map((p, i) => {
  const idx = productIndexByName(p.name);
  return `<article class="feature-card" data-quick="${idx}">
    <div class="pic"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div>
    <div class="body"><span class="badge">0${i + 1} · 旗舰单品画册</span><h3 class="serif">${esc(p.name)}</h3>
    <div class="tagline">${esc(p.tagline || '')}</div>
    <ul>${(p.highlights || []).slice(0, 3).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
    <span class="cta">点击进入详情页 →</span></div></article>`;
}).join('');

// 产品中心
const cats = ['全部', '旗舰画册', '窗系列', '门系列'];
let activeCat = '全部', activeSub = '', keyword = '';
$('#catTabs').innerHTML = cats.map(c => `<button class="tab ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
function updateSubOptions() {
  const subs = [...new Set(D.products.filter(p => activeCat === '全部' || p.cat === activeCat).map(p => p.sub))];
  $('#subFilter').innerHTML = '<option value="">全部子系列</option>' + subs.map(s => `<option value="${esc(s)}" ${s === activeSub ? 'selected' : ''}>${esc(s)}</option>`).join('');
}
function renderProducts() {
  const kw = keyword.trim().toLowerCase();
  const list = D.products.map((p, idx) => ({p, idx})).filter(({p}) => {
    if (activeCat !== '全部' && p.cat !== activeCat) return false;
    if (activeSub && p.sub !== activeSub) return false;
    if (kw && !(p.name + ' ' + (p.highlights || []).join(' ') + ' ' + (p.raw || '') + ' ' + (p.tagline || '')).toLowerCase().includes(kw)) return false;
    return true;
  });
  $('#prodCount').textContent = `共 ${list.length} 款产品 / 系列（参数来源：${D.brand.name} 官方画册，点击进入独立详情页）`;
  $('#prodGrid').innerHTML = list.length ? list.map(({p, idx}) => productCard(p, idx)).join('')
    : '<div class="empty" style="grid-column:1/-1">没有匹配的产品，试试更换关键词或筛选条件</div>';
}
$('#catTabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  activeCat = b.dataset.cat; activeSub = '';
  $$('.tab').forEach(x => x.classList.toggle('active', x === b));
  updateSubOptions(); renderProducts();
});
$('#subFilter').addEventListener('change', e => { activeSub = e.target.value; renderProducts(); });
$('#prodSearch').addEventListener('input', e => { keyword = e.target.value; renderProducts(); });
updateSubOptions(); renderProducts();

// 6好橙心服务
$('#sixGrid').innerHTML = D.sixGood.map((s, i) =>
  `<div class="six-card"><div class="num">0${i + 1} / SIX GOOD</div><h3 class="serif">${esc(s.name)}</h3><p>${esc(s.desc)}</p></div>`).join('');
$('#sixStrip').innerHTML = [
  ['5大', '精细化门窗出厂检测流程'],
  ['9道', '现场预安装检测工序'],
  ['4场/年', '全国安装施工培训专场']
].map(x => `<div class="strip-item"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');

// 工艺、质保、流程
$('#craftList').innerHTML = D.qualityProcess.map(c =>
  `<div class="craft-item"><div class="num">${esc(c.num)}</div><div><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div></div>`).join('');
$('#warrantyBody').innerHTML = D.warranty.map(w => `<tr><td>${esc(w[0])}</td><td>${esc(w[1])}</td></tr>`).join('');
function renderFlow(key) {
  $('#flowList').innerHTML = (D[key] || []).map(f => `<div class="flow-item">${esc(f)}</div>`).join('');
}
$$('.flow-tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.flow-tabs button').forEach(x => x.classList.toggle('active', x === b));
  renderFlow(b.dataset.flow);
}));
renderFlow('serviceFlow');

// 工厂实拍视频与章节速览
const video = $('#factoryVideo');
const chapterSecs = [1, 13, 25, 37, 50, 97];
const chapters = (D.gallery || [])
  .filter(g => /^assets\/factory\/video-(\d+)s\.jpg$/.test(g.img))
  .map(g => ({ img: g.img, title: g.title, sec: +g.img.match(/video-(\d+)s/)[1] }))
  .filter(c => chapterSecs.includes(c.sec))
  .sort((a, b) => a.sec - b.sec);
$('#videoChapters').innerHTML =
  `<div class="chapters-label">精彩画面速览 · 点击跳转到视频对应位置</div>
   <div class="chapters-row">${chapters.map(c =>
     `<button type="button" class="chapter-chip" data-sec="${c.sec}">
        <img src="${esc(c.img)}" alt="${esc(c.title)}" loading="lazy">
        <span class="ch-time">${String(Math.floor(c.sec / 60)).padStart(2, '0')}:${String(c.sec % 60).padStart(2, '0')}</span>
        <span class="ch-title">${esc(c.title)}</span>
      </button>`).join('')}</div>`;
$$('.chapter-chip').forEach(b => b.addEventListener('click', () => {
  video.currentTime = +b.dataset.sec;
  video.play().catch(() => {});
  video.scrollIntoView({ behavior: 'smooth', block: 'center' });
}));
$('#videoFullBtn').addEventListener('click', () => {
  if (video.requestFullscreen) video.requestFullscreen();
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
});
$('#honorGrid').innerHTML = D.honors.map(h =>
  `<div class="honor-card" data-zoom="${esc(h.img)}" data-cap="${esc(h.title)}"><img src="${esc(h.img)}" alt="${esc(h.title)}" loading="lazy"><div><h4>${esc(h.title)}</h4><p>${esc(h.issuer)}</p></div></div>`).join('');

// 画册下载
$('#catalogGrid').innerHTML = D.catalogs.map(c =>
  `<div class="catalog-card"><div class="pic" data-zoom="${esc(c[2])}" data-cap="${esc(c[0])}"><img src="${esc(c[2])}" alt="${esc(c[0])}" loading="lazy"></div>
   <div class="body"><h4>${esc(c[0])}</h4><p>${esc(c[3])}</p>
   <a class="dl" href="${esc(c[1])}" download>下载 PDF 原版 <span>↓</span></a></div></div>`).join('');

// 服务网点
const provs = [...new Set(D.outlets.map(o => o[0].split(' · ')[0]))];
$('#provinceFilter').innerHTML = '<option value="">全部省份</option>' + provs.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
function renderOutlets() {
  const kw = $('#outletSearch').value.trim().toLowerCase(), pv = $('#provinceFilter').value;
  const list = D.outlets.filter(o => (!pv || o[0].startsWith(pv)) && (!kw || o.join(' ').toLowerCase().includes(kw)));
  $('#outletCount').textContent = `共 ${list.length} 个网点`;
  $('#outletBody').innerHTML = list.length ? list.map(o =>
    `<tr><td>${esc(o[0])}</td><td>${esc(o[1])}</td><td>${esc(o[2])}</td><td>${esc(o[3])}</td></tr>`).join('')
    : '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:30px">没有匹配的网点</td></tr>';
}
$('#outletSearch').addEventListener('input', renderOutlets);
$('#provinceFilter').addEventListener('change', renderOutlets);
renderOutlets();

// 品牌动态（首页显示最新 6 条，完整列表在 news.html）
$('#newsGrid').innerHTML = (D.news || []).slice(0, 6).map(n =>
  `<a class="news-card" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${esc(n.date)}</time><h4>${esc(n.title)}</h4><p>${esc(n.summary)}</p><span class="link">查看官网原文 →</span></a>`).join('');
const smartBox = $('#smartProduction');
if (smartBox && D.smartProduction) {
  const s = D.smartProduction;
  smartBox.innerHTML = `<div class="en">INTELLIGENT PRODUCTION</div><h3 class="serif">${esc(s.title)}</h3>
    <p>${esc(s.desc)}</p><div class="smart-points">${s.points.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
    <div class="source">资料来源：${esc(s.source)}</div>`;
}

// 旗舰卡片点击：打开快速预览弹层，同时提供独立详情页入口
document.addEventListener('click', e => {
  const f = e.target.closest('[data-quick]');
  if (f) openQuickDetail(Number(f.dataset.quick));
});
