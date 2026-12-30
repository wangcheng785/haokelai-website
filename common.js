/* 好克莱门窗 · 全站公共组件：页头、页脚、灯箱、产品卡片、地址统一 */
const D = window.SITE_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isHome = location.pathname.endsWith('/') || location.pathname.endsWith('/index.html');

function renderShell(active) {
  const head = $('#siteHeader');
  if (head) head.innerHTML = `
    <header class="site-head">
      <div class="wrap head-inner">
        <a class="logo" href="index.html" aria-label="好克莱门窗首页">
          <svg class="logo-mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <path d="M34 8A17 17 0 1 0 34 36" stroke="#0B473F" stroke-width="6" stroke-linecap="round"/>
            <path d="M34 12C38 15 39 20 36 25C34 28 31 30 29 31" stroke="#E58A2B" stroke-width="5" stroke-linecap="round"/>
          </svg>
          <span class="logo-txt"><b>好克莱门窗</b><span>装得好 · 才省心</span></span>
        </a>
        <nav class="main-nav">
          <a href="index.html" class="${active==='home'?'active':''}">首页</a>
          <div class="nav-drop"><a href="windows.html" class="${['windows','doors','glass'].includes(active)?'active':''}">产品中心 ▾</a>
            <div class="drop-panel">
              <a href="windows.html">窗户系列<span>25 款窗 · 4 本旗舰窗画册</span></a>
              <a href="doors.html">门系列<span>13 款门 · 132侧压系统门</span></a>
              <a href="glass.html">玻璃工艺<span>4SG / 中空 / Low-E / 夹胶</span></a>
              <a href="index.html#flagship">旗舰单品画册<span>5 本画册完整参数</span></a>
              <a href="index.html#products">全系产品检索<span>43 款逐项核对</span></a>
            </div>
          </div>
          <a href="reports.html" class="${active==='reports'?'active':''}">检测报告</a>
          <a href="cases.html" class="${active==='cases'?'active':''}">空间与案例</a>
          <a href="franchise.html" class="${active==='franchise'?'active':''}">招商加盟</a>
          <a href="news.html" class="${active==='news'?'active':''}">品牌动态</a>
          <div class="nav-drop"><a href="index.html#about">关于好克莱 ▾</a>
            <div class="drop-panel">
              <a href="index.html#about">品牌简介与文化<span>愿景 · 使命 · 价值观</span></a>
              <a href="index.html#service">6好橙心服务<span>装得好才省心</span></a>
              <a href="index.html#craft">生产工艺与质保<span>68 道质检 · 官方承诺</span></a>
              <a href="index.html#factory">工厂与展厅<span>实拍视频与资质</span></a>
              <a href="index.html#catalogs">原版资料下载<span>8 份官方 PDF</span></a>
              <a href="index.html#outlets">全国服务网点<span>20 个公示网点</span></a>
            </div>
          </div>
        </nav>
        <div class="head-actions">
          <span class="head-hotline">☎ ${esc(D.brand.hotline)}</span>
          <a class="btn btn-orange btn-sm" href="tel:${esc(D.brand.hotline)}">预约咨询</a>
          <button class="menu-btn" id="menuBtn" aria-label="打开菜单">☰</button>
        </div>
      </div>
    </header>
    <div class="mobile-nav" id="mobileNav">
      <div class="grp">产品与依据</div>
      <a href="windows.html">窗户系列</a><a href="doors.html">门系列</a>
      <a href="glass.html">玻璃工艺</a><a href="reports.html">检测报告</a>
      <a href="index.html#flagship">旗舰画册</a><a href="index.html#products">全系产品检索</a>
      <div class="grp">空间 · 合作 · 动态</div>
      <a href="cases.html#spaces">五大空间选型</a><a href="cases.html#cases">别墅案例鉴赏</a>
      <a href="cases.html#showroom">展厅与专卖店</a><a href="franchise.html">招商加盟</a>
      <a href="news.html">品牌动态</a>
      <div class="grp">公司与服务</div>
      <a href="index.html">首页</a><a href="index.html#about">品牌简介</a>
      <a href="index.html#service">6好橙心服务</a><a href="index.html#craft">工艺与质保</a>
      <a href="index.html#factory">实拍视频</a><a href="index.html#catalogs">原版资料下载</a>
      <a href="index.html#outlets">服务网点</a>
      <div style="margin-top:22px;color:var(--orange);font-weight:700">☎ ${esc(D.brand.hotline)}</div>
    </div>`;
  const foot = $('#siteFooter');
  if (foot) foot.innerHTML = `
    <footer class="site-foot">
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <h4>好克莱门窗</h4>
            <span class="hotline-big">${esc(D.brand.hotline)}</span>
            <p>全国统一服务热线</p>
            <p>官网：${esc(D.brand.website)} ｜ ${esc(D.brand.altWebsite)}</p>
          </div>
          <div>
            <h4>公司与基地</h4>
            <p>生产基地：${esc(D.brand.bases || '四川广汉、广东佛山')}</p>
            <p>经营地址：<span class="primary-addr">${esc(D.brand.primaryAddress)}</span></p>
            <p style="font-size:11.5px;opacity:.72">${esc(D.brand.legalAddressNote)}</p>
          </div>
          <div>
            <h4>快速导航</h4>
            <p><a href="windows.html">窗户系列</a> · <a href="doors.html">门系列</a> · <a href="glass.html">玻璃工艺</a> · <a href="reports.html">检测报告</a></p>
            <p><a href="cases.html#spaces">五大空间选型</a> · <a href="cases.html#cases">案例鉴赏</a> · <a href="cases.html#showroom">展厅专卖店</a></p>
            <p><a href="franchise.html">招商加盟</a> · <a href="news.html">品牌动态</a> · <a href="index.html#craft">工艺与质保</a></p>
            <p><a href="index.html#outlets" style="color:var(--orange);font-weight:700">服务网点与联系 →</a></p>
          </div>
          <div>
            <h4>主体信息</h4>
            <p>${esc(D.brand.legal)}</p>
            <p>统一社会信用代码：${esc(D.brand.creditCode)}</p>
            <p>资料来源</p>
            <p id="sourceList"></p>
          </div>
        </div>
        <div class="foot-bottom">
          <span>© 好克莱门窗 · 装得好，才省心　|　${esc(D.brand.icp || '蜀ICP备2023003205号')}</span>
          <span>内容依据用户提供画册与原官网公开信息整理，产品参数以原版画册及实际合同为准</span>
        </div>
      </div>
    </footer>
    <button class="back-top" id="backTop" aria-label="返回顶部">↑</button>`;
  const sl = $('#sourceList');
  if (sl) sl.innerHTML = (D.sources || []).map(s => `<span style="display:block;font-size:11px">· ${esc(s)}</span>`).join('');
  const mb = $('#menuBtn'), mn = $('#mobileNav');
  if (mb && mn) mb.addEventListener('click', () => mn.classList.toggle('open'));
  const bt = $('#backTop');
  if (bt) {
    window.addEventListener('scroll', () => bt.classList.toggle('show', window.scrollY > 600));
    bt.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  }
}

function renderCrumb(items) {
  const el = $('#siteCrumb');
  if (!el) return;
  el.innerHTML = `<div class="wrap"><a href="index.html">首页</a> ${items.map(x => ' / ' + (x.href ? `<a href="${esc(x.href)}">${esc(x.name)}</a>` : `<b>${esc(x.name)}</b>`)).join('')}</div>`;
}

/* 通用灯箱：任何带 data-zoom 的元素点击后查看完整原图 */
function initLightbox() {
  let box = $('#globalLightbox');
  if (!box) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal-mask lightbox" id="globalLightbox">
        <div class="light-inner">
          <button class="modal-close" onclick="closeLightbox()">×</button>
          <img id="lightImg" src="" alt="">
          <div class="light-bar"><span id="lightCap"></span><a id="lightOpen" href="#" target="_blank" rel="noopener">新窗口查看原图 ↗</a></div>
        </div>
      </div>`);
    box = $('#globalLightbox');
    box.addEventListener('click', e => { if (e.target.id === 'globalLightbox') closeLightbox(); });
  }
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (!z) return;
    const src = z.dataset.zoom || z.src;
    $('#lightImg').src = src;
    $('#lightCap').textContent = z.dataset.cap || z.alt || '';
    $('#lightOpen').href = src;
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}
function closeLightbox() {
  const box = $('#globalLightbox');
  if (box) box.classList.remove('open');
  document.body.style.overflow = '';
}

/* 统一产品卡片：点击进入独立详情页 product.html?p=序号 */
function productCard(p, idx) {
  return `<a class="prod-card" href="product.html?p=${idx}">
    <div class="pic"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div>
    <div class="body">
      <div class="meta"><span class="chip">${esc(p.cat)}</span><span class="chip orange">${esc(p.sub)}</span></div>
      <h3>${esc(p.name)}</h3>
      <div class="hl">${(p.highlights || []).slice(0, 5).map(h => esc(h)).join('<br>')}</div>
      <span class="more">进入详情页 →</span>
    </div></a>`;
}

function productIndexByName(name) {
  return D.products.findIndex(x => x.name === name);
}

/* 产品详情弹层（首页/专区页快速预览用，另提供独立详情页链接） */
function openQuickDetail(idx) {
  const p = D.products[idx]; if (!p) return;
  let html = `<button class="modal-close" onclick="closeQuickDetail()">×</button>
    <div class="modal-hero"><img src="${esc(p.img)}" alt="${esc(p.name)}">
      <div class="info"><span class="chip orange">${esc(p.cat)} · ${esc(p.sub)}</span>
      <h2>${esc(p.name)}</h2><p>${esc(p.tagline || p.source || '')}</p>
      <p style="margin-top:14px;font-size:12px;opacity:.7">资料来源：${esc(p.source || '')}</p></div></div>
    <div class="modal-body">`;
  if (p.specs && p.specs.length) html += `<h4>产品设计与配置参数</h4><div class="spec-grid">` +
    p.specs.map(s => `<div class="spec-cell"><b>${esc(s[0])}</b>${esc(s[1])}</div>`).join('') + '</div>';
  if (p.performance && p.performance.length) html += `<h4>产品性能参数（画册标注）</h4><div class="perf-grid">` +
    p.performance.map(s => `<div class="perf-cell"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('') + '</div>';
  if (p.specImg) html += `<h4>原版参数页</h4><img class="spec-image" src="${esc(p.specImg)}" data-zoom="${esc(p.specImg)}" data-cap="${esc(p.name)} · 原版参数页" alt="${esc(p.name)}参数页">`;
  if (p.sections && p.sections.length) html += `<h4>画册完整参数与卖点</h4>` + p.sections.map(s =>
    `<div style="margin-bottom:14px"><b style="color:var(--teal);font-size:13px">${esc(s.label)}</b>
     <div class="raw-text" style="margin-top:6px">${esc(s.lines.join('\n'))}</div></div>`).join('');
  else if (p.raw) html += `<h4>画册完整参数与卖点</h4><div class="raw-text">${esc(p.raw)}</div>`;
  html += `<div class="modal-actions">
    <a class="btn btn-orange" href="product.html?p=${idx}">打开独立详情页 →</a>
    ${p.pdf ? `<a class="btn btn-teal" href="${esc(p.pdf)}" download>下载本系列 PDF ↓</a>` : ''}
    <a class="btn btn-outline" href="tel:${esc(D.brand.hotline)}">咨询 ${esc(D.brand.hotline)}</a>
  </div></div>`;
  let box = $('#quickModal');
  if (!box) { document.body.insertAdjacentHTML('beforeend', '<div class="modal-mask" id="quickModal"><div class="modal" id="quickBox"></div></div>'); box = $('#quickModal'); }
  $('#quickBox').innerHTML = html;
  box.classList.add('open'); document.body.style.overflow = 'hidden';
  box.onclick = e => { if (e.target.id === 'quickModal') closeQuickDetail(); };
}
function closeQuickDetail() { const b = $('#quickModal'); if (b) b.classList.remove('open'); document.body.style.overflow = ''; }

document.addEventListener('DOMContentLoaded', () => {
  renderShell(document.body.dataset.page || '');
  initLightbox();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLightbox(); closeQuickDetail(); } });
});
