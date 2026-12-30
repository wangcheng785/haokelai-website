/* 专区页与产品独立详情页渲染 */
const page = document.body.dataset.page;
const portalTabs = `<div class="portal-tabs">
  <a href="windows.html" class="${page==='windows'?'active':''}">窗户系列</a>
  <a href="doors.html" class="${page==='doors'?'active':''}">门系列</a>
  <a href="glass.html" class="${page==='glass'?'active':''}">玻璃工艺</a>
  <a href="reports.html" class="${page==='reports'?'active':''}">检测报告</a>
  <a href="index.html#flagship">旗舰画册</a>
</div>`;

function productLibrary(items) {
  return `<div class="toolbar">
    <div class="tabs" id="subTabs"></div>
    <label class="search-box"><span>🔍</span><input id="zoneSearch" type="search" placeholder="搜索系列名 / 参数 / 卖点"></label>
  </div>
  <div class="prod-count" id="zoneCount"></div>
  <div class="prod-grid" id="zoneGrid"></div>`;
}
function bindLibrary(items, listElId, countElId) {
  const subs = [...new Set(items.map(x => x.p.sub))];
  let active = '', kw = '';
  const tabs = $('#subTabs');
  if (tabs) {
    tabs.innerHTML = `<button class="tab active" data-sub="">全部子系列</button>` + subs.map(s =>
      `<button class="tab" data-sub="${esc(s)}">${esc(s)}</button>`).join('');
    tabs.addEventListener('click', e => {
      const b = e.target.closest('.tab'); if (!b) return;
      active = b.dataset.sub;
      $$('.tab', tabs).forEach(x => x.classList.toggle('active', x === b));
      render();
    });
  }
  const inp = $('#zoneSearch');
  if (inp) inp.addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); render(); });
  function render() {
    const list = items.filter(({p}) => (!active || p.sub === active) &&
      (!kw || (p.name + ' ' + (p.highlights||[]).join(' ') + ' ' + (p.raw||'') + ' ' + (p.tagline||'')).toLowerCase().includes(kw)));
    $(countElId).textContent = `共 ${list.length} 款（参数来源：${D.brand.name} 官方画册，点击进入独立详情页）`;
    $(listElId).innerHTML = list.length ? list.map(({p, idx}) => productCard(p, idx)).join('')
      : '<div class="empty" style="grid-column:1/-1">没有匹配的产品，试试更换关键词或子系列</div>';
  }
  render();
}

/* ---------- 窗户专区 ---------- */
if (page === 'windows') {
  renderCrumb([{name: '窗户系列'}]);
  const flagship = D.products.map((p, idx) => ({p, idx})).filter(x => x.p.cat === '旗舰画册' && x.p.name !== '132侧压系统门');
  const windows = D.products.map((p, idx) => ({p, idx})).filter(x => x.p.cat === '窗系列');
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      ${portalTabs}
      <div class="sec-head"><div><div class="tag">FLAGSHIP WINDOWS</div><h2 class="serif">旗舰窗单品画册</h2>
      <p>4 本旗舰窗画册，含型材、五金、玻璃与性能参数表，点击进入独立详情页。</p></div></div>
      <div class="feature-grid" style="grid-template-columns:repeat(4,1fr)">${flagship.map(({p, idx}) => `
        <a class="feature-card" href="product.html?p=${idx}">
          <div class="pic"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div>
          <div class="body"><span class="badge">旗舰窗画册</span><h3 class="serif">${esc(p.name)}</h3>
          <div class="tagline">${esc(p.tagline||'')}</div>
          <ul>${(p.highlights||[]).slice(0,3).map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
          <span class="cta">进入详情页 →</span></div></a>`).join('')}</div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">WINDOW CATALOG</div><h2 class="serif">全系窗系列（25 款）</h2>
      <p>按子系列筛选或搜索玻璃配置、壁厚、卖点，点击任意产品进入独立详情页查看原版画册参数。</p></div></div>
      ${productLibrary(windows)}
    </div></section>
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">RELATED</div><h2 class="serif">窗的玻璃与检测依据</h2></div></div>
      <div class="feature-2col">
        <div class="info-card"><div class="en">GLASS</div><h3 class="serif">4SG 与中空玻璃配置</h3>
          <p>窗系列按型号提供 4+12A+4、5+12A+5、5+14A+5、5+15A+5、5+20A+5 等中空配置，以及 4SG 玻璃与双银 Low-E 充氩气方案。</p>
          <a class="btn btn-teal btn-sm" href="glass.html" style="margin-top:16px">进入玻璃工艺专区 →</a></div>
        <div class="info-card"><div class="en">TEST REPORT</div><h3 class="serif">铝合金窗第三方检验报告</h3>
          <p>报告编号 SDBZ-MC2303068，依据 GB/T 8478-2020，含抗风压 9 级、气密 8 级、水密 4 级、保温 8 级、空气声隔声 3 级检测结果。</p>
          <a class="btn btn-orange btn-sm" href="reports.html" style="margin-top:16px">查看检测报告原件 →</a></div>
      </div>
    </div></section>`;
  bindLibrary(windows, '#zoneGrid', '#zoneCount');
}

/* ---------- 门专区 ---------- */
if (page === 'doors') {
  renderCrumb([{name: '门系列'}]);
  const flagship = D.products.map((p, idx) => ({p, idx})).filter(x => x.p.name === '132侧压系统门');
  const doors = D.products.map((p, idx) => ({p, idx})).filter(x => x.p.cat === '门系列');
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      ${portalTabs}
      <div class="sec-head"><div><div class="tag">FLAGSHIP DOOR</div><h2 class="serif">132侧压系统门</h2>
      <p>侧压关闭，密封性能更加强悍；完整参数、五金与原版参数页见独立详情页。</p></div></div>
      <div class="feature-2col">${flagship.map(({p, idx}) => `
        <a class="feature-card" href="product.html?p=${idx}" style="flex-direction:row;align-items:stretch">
          <div class="pic" style="width:42%;height:auto;flex-shrink:0"><img src="${esc(p.img)}" alt="${esc(p.name)}"></div>
          <div class="body"><span class="badge">旗舰单品画册</span><h3 class="serif">${esc(p.name)}</h3>
          <div class="tagline">${esc(p.tagline||'')}</div>
          <ul>${(p.highlights||[]).slice(0,4).map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
          <span class="cta">进入详情页 →</span></div></a>`).join('')}
        <div class="info-card"><div class="en">DOOR GLASS</div><h3 class="serif">门系列玻璃与工艺</h3>
          <p>标配 8mm 超白玻起步，灰玻、超白玻、白油砂、灰油砂、超白油砂、超白长虹等多款常用玻璃双面不加钱；部分系列含 4+0.38EVA+4 夹胶玻璃与 60 款工艺玻璃免费。</p>
          <a class="btn btn-teal btn-sm" href="glass.html" style="margin-top:16px">查看玻璃配置明细 →</a></div>
      </div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">DOOR CATALOG</div><h2 class="serif">全系门系列（13 款）</h2>
      <p>平开门、推拉门、折叠门、极窄门等，点击任意产品进入独立详情页。</p></div></div>
      ${productLibrary(doors)}
    </div></section>`;
  bindLibrary(doors, '#zoneGrid', '#zoneCount');
}

/* ---------- 玻璃工艺专区 ---------- */
if (page === 'glass') {
  renderCrumb([{name: '玻璃工艺'}]);
  const g = D.glass;
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      ${portalTabs}
      <div class="sec-head"><div><div class="tag">GLASS CRAFT</div><h2 class="serif">玻璃决定通透、安全与热工表现</h2><p>${esc(g.intro)}</p></div></div>
      <div class="pillar-grid">${g.pillars.map(x => `
        <article class="pillar">
          <div class="pic" data-zoom="${esc(x.img)}" data-cap="${esc(x.title)}"><img src="${esc(x.img)}" alt="${esc(x.title)}" loading="lazy"></div>
          <div class="body"><div class="en">${esc(x.en)}</div><h3 class="serif">${esc(x.title)}</h3>
          <p>${esc(x.desc)}</p><div class="source">资料来源：${esc(x.source)}</div></div>
        </article>`).join('')}</div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">CONFIGURATION TABLE</div><h2 class="serif">原版画册玻璃配置对照</h2>
      <p>以下配置逐项整理自 2026 年门、窗系列画册与检验报告附页，实际交付以选型确认单为准。</p></div></div>
      ${g.tables.map(t => `<div style="margin-bottom:28px">
        <h3 class="block-title" style="margin-top:0">${esc(t.title)}</h3>
        <div class="table-wrap table-scroll"><table><thead><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      </div>`).join('')}
    </div></section>
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">WARRANTY &amp; INSURANCE</div><h2 class="serif">玻璃质保与保险保障</h2></div></div>
      <div class="feature-2col">
        <div class="info-card"><div class="en">WARRANTY</div>
          <div class="table-wrap"><table><tbody>${g.warranty.map(w=>`<tr><td>${esc(w[0])}</td><td>${esc(w[1])}</td></tr>`).join('')}</tbody></table></div>
          <p style="margin-top:14px">QUALITY ASSURANCE · 官方质保承诺书与产品手册标注</p></div>
        <div class="info-card"><div class="en">GALLERY</div><h3 class="serif">玻璃应用实景</h3>
          <div class="gallery-grid" style="grid-template-columns:repeat(2,1fr);margin-top:14px">
            ${g.gallery.map(x=>`<div class="gallery-item" data-zoom="${esc(x.src)}" data-cap="${esc(x.title)}"><img src="${esc(x.src)}" alt="${esc(x.title)}" loading="lazy"><span>${esc(x.title)}</span></div>`).join('')}
          </div></div>
      </div>
      <div style="margin-top:28px;text-align:center"><a class="btn btn-orange" href="reports.html">查看含玻璃配置的第三方检测报告 →</a></div>
    </div></section>`;
}

/* ---------- 检测报告专区 ---------- */
if (page === 'reports') {
  renderCrumb([{name: '检测报告'}]);
  const r = D.reports[0];
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      ${portalTabs}
      <div class="sec-head"><div><div class="tag">OFFICIAL TEST REPORT</div><h2 class="serif">第三方检验报告 · 编号 ${esc(r.no)}</h2>
      <p>检验机构：${esc(r.org)}（${esc(r.marks)}），报告原件三页完整展示，点击可放大查看全部细节。</p></div></div>
      <div class="report-hero">
        <div>
          <div class="info-card" style="padding:0;border:0;background:transparent">
            <div class="en">REPORT INFORMATION</div>
            <h3 class="serif" style="margin-bottom:16px">样品与检验信息</h3>
            <div class="report-meta">
              <div><b>报告编号</b>${esc(r.no)}</div>
              <div><b>检验机构</b>${esc(r.org)}</div>
              <div><b>样品名称</b>${esc(r.sample)}</div>
              <div><b>型号规格</b>${esc(r.model)}</div>
              <div><b>委托 / 生产单位</b>${esc(r.client)}</div>
              <div><b>检验类别 / 质量等级</b>${esc(r.type)} · ${esc(r.quality)}</div>
              <div><b>检验依据</b>${esc(r.standard)}</div>
              <div><b>检验项目</b>${esc(r.items)}</div>
            </div>
            <p style="font-size:12.5px;color:var(--muted)">${esc(r.date)}</p>
          </div>
          <div class="note-box" style="margin-top:18px">${esc(r.disclaimer)}</div>
        </div>
        <div class="report-pages">${r.images.map(im => `
          <div class="report-page" data-zoom="${esc(im.src)}" data-cap="${esc(im.title)}">
            <img src="${esc(im.src)}" alt="${esc(im.title)}" loading="lazy">
            <div class="cap">${esc(im.title)}</div>
          </div>`).join('')}</div>
      </div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">FIVE PERFORMANCE ITEMS</div><h2 class="serif">五性检测结论</h2>
      <p>按 GB/T 8478-2020《铝合金门窗》送检，以下为报告载明分级与实测值。</p></div></div>
      <div class="result-grid">${r.results.map(x => `
        <div class="result-card"><div class="grade">${esc(x.grade)}</div><b>${esc(x.name)}</b><span>${esc(x.std)}</span></div>`).join('')}</div>
      <div class="table-wrap table-scroll"><table><thead><tr><th>检验项目</th><th>分级</th><th>报告载明检验结果</th><th>判定依据</th></tr></thead>
      <tbody>${r.results.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.grade)}</td><td>${esc(x.detail)}</td><td>${esc(x.std)}</td></tr>`).join('')}</tbody></table></div>
    </div></section>
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">SAMPLE CONFIGURATION</div><h2 class="serif">送检样品配置明细</h2>
      <p>摘自检验报告附页，可与选购产品配置逐项对照。</p></div></div>
      <div class="table-wrap table-scroll"><table><thead><tr><th>项目</th><th>报告载明配置</th></tr></thead>
      <tbody>${r.config.map(c=>`<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td></tr>`).join('')}</tbody></table></div>
      <div class="honor-grid" style="margin-top:36px">${D.honors.map(h => `
        <div class="honor-card" data-zoom="${esc(h.img)}" data-cap="${esc(h.title)}"><img src="${esc(h.img)}" alt="${esc(h.title)}" loading="lazy">
        <div><h4>${esc(h.title)}</h4><p>${esc(h.issuer)}</p></div></div>`).join('')}</div>
      <div style="margin-top:30px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-teal" href="glass.html">查看玻璃工艺专区 →</a>
        <a class="btn btn-outline" href="index.html#craft">查看生产工艺与质保承诺</a>
      </div>
    </div></section>`;
}

/* ---------- 单品独立详情页 ---------- */
if (page === 'product') {
  const qs = new URLSearchParams(location.search);
  let idx = parseInt(qs.get('p'), 10);
  if (Number.isNaN(idx) || idx < 0 || idx >= D.products.length) idx = 0;
  const p = D.products[idx];
  const backHref = p.cat === '门系列' || p.name === '132侧压系统门' ? 'doors.html' : 'windows.html';
  document.title = p.name + '｜好克莱门窗 · 产品参数详情';
  renderCrumb([{name: '产品中心', href: backHref}, {name: p.name}]);
  const related = D.products.map((x, i) => ({x, i}))
    .filter(({x, i}) => i !== idx && (x.cat === p.cat || x.sub === p.sub)).slice(0, 4);
  $('#pageMain').innerHTML = `
    <section class="bg-white" style="padding-top:48px"><div class="wrap">
      <div class="detail-grid">
        <div class="detail-visual">
          <img id="mainProdImg" src="${esc(p.img)}" data-zoom="${esc(p.img)}" data-cap="${esc(p.name)}" alt="${esc(p.name)}">
          <div class="thumb-row">
            <div class="thumb active" data-src="${esc(p.img)}" data-cap="${esc(p.name)}"><img src="${esc(p.img)}" alt="${esc(p.name)}"></div>
            ${p.specImg ? `<div class="thumb" data-src="${esc(p.specImg)}" data-cap="${esc(p.name)} · 原版参数页"><img src="${esc(p.specImg)}" alt="参数页"></div>` : ''}
          </div>
          <p style="font-size:11.5px;color:var(--muted);margin-top:10px">原图按完整比例显示，点击图片可放大查看全部细节</p>
        </div>
        <div class="detail-title">
          <div><span class="chip">${esc(p.cat)}</span> <span class="chip orange">${esc(p.sub)}</span></div>
          <h1 class="serif">${esc(p.name)}</h1>
          <p style="color:var(--muted);font-size:14px">${esc(p.tagline || '')}</p>
          <p style="font-size:12px;color:var(--muted);margin-top:8px">资料来源：${esc(p.source || '')}</p>
          ${(p.highlights||[]).length ? `<ul style="list-style:none;display:grid;gap:8px;margin-top:20px">${p.highlights.map(h=>`<li style="font-size:13px;padding-left:16px;position:relative"><span style="position:absolute;left:0;color:var(--orange)">◆</span>${esc(h)}</li>`).join('')}</ul>` : ''}
          <div class="detail-actions">
            <a class="btn btn-orange" href="tel:${esc(D.brand.hotline)}">☎ 咨询 ${esc(D.brand.hotline)}</a>
            ${p.pdf ? `<a class="btn btn-teal" href="${esc(p.pdf)}" download>下载本系列 PDF ↓</a>` : ''}
            <button class="btn btn-outline" id="copyLinkBtn">复制本页链接</button>
          </div>
          <div class="note-box" style="margin-top:18px">经营地址：<b>${esc(D.brand.primaryAddress)}</b><br>产品参数以原版画册及实际合同为准；检测报告见 <a href="reports.html" style="color:var(--teal);font-weight:700;text-decoration:underline">检测报告专区</a>。</div>
        </div>
      </div>
    </div></section>
    <section><div class="wrap">
      ${p.specs && p.specs.length ? `<h2 class="block-title" style="margin-top:0">产品设计与配置参数</h2>
        <div class="spec-grid">${p.specs.map(s=>`<div class="spec-cell"><b>${esc(s[0])}</b>${esc(s[1])}</div>`).join('')}</div>` : ''}
      ${p.performance && p.performance.length ? `<h2 class="block-title">产品性能参数（画册标注）</h2>
        <div class="perf-grid">${p.performance.map(s=>`<div class="perf-cell"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}
      ${p.specImg ? `<h2 class="block-title">原版参数页（完整展示）</h2>
        <img class="spec-image" src="${esc(p.specImg)}" data-zoom="${esc(p.specImg)}" data-cap="${esc(p.name)} · 原版参数页" alt="${esc(p.name)}原版参数页">` : ''}
      ${p.sections && p.sections.length ? `<h2 class="block-title">画册完整参数与卖点</h2>
        ${p.sections.map(s=>`<div style="margin-bottom:16px"><b style="color:var(--teal);font-size:13.5px">${esc(s.label)}</b>
          <div class="raw-text" style="margin-top:6px">${esc(s.lines.join('\n'))}</div></div>`).join('')}`
        : (p.raw ? `<h2 class="block-title">画册完整参数与卖点</h2><div class="raw-text">${esc(p.raw)}</div>` : '')}
    </div></section>
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">BUYING CHECKLIST</div><h2 class="serif">选购核对 · 参数、玻璃、检测与质保</h2>
      <p>选定系列后，建议按下列四项逐项核对，避免只看外观忽略配置。</p></div></div>
      <div class="checklist">
        <a href="glass.html"><b>01 · 玻璃配置</b><span>核对中空 / Low-E / 4SG / 夹胶及原片来源，对照玻璃工艺专区原版画册配置表。</span><em>进入玻璃工艺专区 →</em></a>
        <a href="reports.html"><b>02 · 第三方检测</b><span>检验报告 SDBZ-MC2303068 载明五性结论，仅对应送检样品配置，选购时请核对实际型号。</span><em>查看检测报告原件 →</em></a>
        <a href="index.html#craft"><b>03 · 工艺与质保</b><span>68 道质检环节与官方质保承诺书（型材 10 年 / 玻璃 15 年 / 隔热条 20 年 / 终身维护）。</span><em>查看工艺与质保 →</em></a>
        <a href="cases.html#spaces"><b>04 · 空间适配</b><span>按卧室、客厅、厨卫、阳台、阳光房明确关注点，再与实际开启方式和尺寸一并确认。</span><em>查看五大空间选型 →</em></a>
      </div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">RELATED PRODUCTS</div><h2 class="serif">同类产品推荐</h2></div>
        <a class="link-more" href="${backHref}">返回${p.cat === '门系列' || p.name === '132侧压系统门' ? '门系列' : '窗户系列'} →</a></div>
      <div class="related-grid">${related.map(({x, i})=>productCard(x, i)).join('')}</div>
    </div></section>`;
  $$('.thumb').forEach(t => t.addEventListener('click', () => {
    $$('.thumb').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const img = $('#mainProdImg');
    img.src = t.dataset.src; img.dataset.zoom = t.dataset.src; img.dataset.cap = t.dataset.cap;
  }));
  const cb = $('#copyLinkBtn');
  if (cb) cb.addEventListener('click', () => {
    navigator.clipboard.writeText(location.href).then(() => { cb.textContent = '已复制链接 ✓'; setTimeout(() => cb.textContent = '复制本页链接', 2000); });
  });
}

/* ---------- 空间选型与案例鉴赏（原官网内容融合） ---------- */
if (page === 'cases') {
  renderCrumb([{name: '空间与案例'}]);
  $('#pageMain').innerHTML = `
    <section id="spaces" class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">FIVE LIVING SPACES</div><h2 class="serif">五大橙心人居空间 · 选型参考</h2>
      <p>依据原官网「产品一览」按使用场景整理，帮助您先明确各空间对门窗的关注点，再对应到窗户系列或门系列挑选具体型号。</p></div>
      <a class="link-more" href="index.html#products">浏览全部 43 款产品 →</a></div>
      <div class="note-box" style="margin-bottom:24px">说明：原官网五大空间为「场景分类」，并未与单一产品型号一一绑定；下列关注点来自原官网场景描述，具体型号与玻璃五金配置请按实际需求确认。</div>
      <div class="space-grid">${(D.spaces||[]).map(s => `
        <article class="space-card" id="space-${esc(s.key)}">
          <div class="pic" ${s.img ? `data-zoom="${esc(s.img)}" data-cap="${esc(s.name)} · 原官网场景图"` : ''}>
            ${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy">` : '<div class="no-img">场景配图待补充</div>'}
          </div>
          <div class="body">
            <div class="en">${esc(s.en)}</div>
            <h3 class="serif">${esc(s.name)}</h3>
            <div class="scene">适用空间：${esc(s.scene)}</div>
            <div class="feat">${esc(s.features)}</div>
            <p>${esc(s.desc)}</p>
            <div class="source">资料来源：${esc(s.source)}</div>
            <div style="margin-top:14px"><a class="btn btn-outline btn-sm" href="${esc(s.href)}">查看${s.href==='doors.html'?'门系列':'窗户系列'} →</a></div>
          </div>
        </article>`).join('')}</div>
    </div></section>
    <section id="cases"><div class="wrap">
      ${D.showroom?.casesBanner ? `<div class="section-banner" data-zoom="${esc(D.showroom.casesBanner)}" data-cap="别墅案例鉴赏 · 原官网横幅"><img src="${esc(D.showroom.casesBanner)}" alt="别墅案例鉴赏" loading="lazy"></div>` : ''}
      <div class="sec-head"><div><div class="tag">CASE APPRECIATION</div><h2 class="serif">别墅案例鉴赏</h2>
      <p>图片与文字按原官网「案例鉴赏」栏目逐条对应，完整画面不裁切，点击可放大查看原图。</p></div></div>
      <div class="case-grid">${(D.cases||[]).map(c => `
        <article class="case-card" data-zoom="${esc(c.img)}" data-cap="${esc(c.name)} · 原官网案例图">
          <div class="pic"><img src="${esc(c.img)}" alt="${esc(c.name)}" loading="lazy"></div>
          <div class="body"><h3 class="serif">${esc(c.name)}</h3><span>${esc(c.en)}</span><p>${esc(c.desc)}</p></div>
        </article>`).join('')}</div>
      <p style="font-size:12px;color:var(--muted);margin-top:16px">原官网注明「莱莱案例更新中，敬请期待」，后续新增案例将按实际项目补充。</p>
    </div></section>
    <section id="showroom" class="bg-white"><div class="wrap">
      ${D.showroom?.banner ? `<div class="section-banner" data-zoom="${esc(D.showroom.banner)}" data-cap="好克莱门窗体验馆 · 原官网横幅"><img src="${esc(D.showroom.banner)}" alt="好克莱门窗体验馆" loading="lazy"></div>` : ''}
      <div class="sec-head"><div><div class="tag">EXHIBITION HALL &amp; STORES</div><h2 class="serif">体验馆 · 展厅与专卖店</h2>
      <p>原官网「体验馆」栏目公开展厅鉴赏与专卖店风采，可到店实地体验产品与安装工艺。</p></div>
      <a class="btn btn-orange btn-sm" href="index.html#outlets">查询就近服务网点 →</a></div>
      <div class="showroom-grid">${(D.showroom?.gallery||[]).map(x => `
        <div class="gallery-item" data-zoom="${esc(x.src)}" data-cap="${esc(x.title)}"><img src="${esc(x.src)}" alt="${esc(x.title)}" loading="lazy"><span>${esc(x.title)}</span></div>`).join('')}</div>
      <div class="note-box" style="margin-top:24px">到店参观、测量与业务洽谈请前往经营地址：<b>${esc(D.brand.primaryAddress)}</b>；全国统一服务热线：<b>${esc(D.brand.hotline)}</b>。</div>
    </div></section>`;
}

/* ---------- 招商加盟（原官网 /23.html 原文融合） ---------- */
if (page === 'franchise') {
  renderCrumb([{name: '招商加盟'}]);
  const f = D.franchise;
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      ${D.showroom?.franchiseBanner ? `<div class="section-banner" data-zoom="${esc(D.showroom.franchiseBanner)}" data-cap="好克莱门窗招商加盟 · 原官网横幅"><img src="${esc(D.showroom.franchiseBanner)}" alt="好克莱门窗体验馆门头" loading="lazy"></div>` : ''}
      <div class="sec-head"><div><div class="tag">9 SUPPORT POLICIES</div><h2 class="serif">9 大帮扶政策支持</h2>
      <p>${esc(f.advantages)}</p></div></div>
      <div class="policy-grid">${f.policies.map((x, i) => `
        <div class="policy-card"><span class="num">${String(i+1).padStart(2,'0')}</span><p>${esc(x)}</p></div>`).join('')}</div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">3 TRAINING PROGRAMS</div><h2 class="serif">3 项新商培训 · 让帮扶真正落地</h2>
      <p>助您省心轻松经营，涵盖产品、销售、渠道、门店管理与运营思维。</p></div></div>
      <div class="train-grid">${f.trainings.map((t, i) => `
        <div class="info-card"><div class="en">TRAINING 0${i+1}</div><h3 class="serif">${esc(t.title)}</h3><p>${esc(t.desc)}</p></div>`).join('')}</div>
    </div></section>
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">PARTNER REQUIREMENTS</div><h2 class="serif">合伙人要求与审核</h2>
      <p>掘金门窗市场，共享蓝海机遇；以下为原官网公示的合伙人选择评定与审核标准。</p></div></div>
      <div class="train-grid">${f.partner.map((x, i) => `
        <div class="info-card"><div class="en">REVIEW 0${i+1}</div><h3 class="serif">${esc(x.title)}</h3>
        <ul style="padding-left:18px;margin-top:10px">${x.items.map(y=>`<li style="font-size:13px;line-height:1.9">${esc(y)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><div><div class="tag">JOIN FLOW</div><h2 class="serif">10 步加盟流程</h2>
      <p>一次选择，开启合作；从初步洽谈到开业运营全程有总部跟进。</p></div></div>
      <div class="join-flow">${f.flow.map((s, i) => `
        <div class="join-step"><b>${String(i+1).padStart(2,'0')}</b><span>${esc(s)}</span></div>`).join('')}</div>
      <div class="upload-banner" style="margin-top:36px">
        <div><h3 class="serif">预约考察 · 洽谈合作</h3>
          <p>经营地址：<b>${esc(D.brand.primaryAddress)}</b>　｜　全国统一服务热线：<b>${esc(D.brand.hotline)}</b></p></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn btn-orange" href="tel:${esc(D.brand.hotline)}">☎ 致电咨询</a>
          <a class="btn btn-ghost" href="index.html#outlets">查询服务网点 →</a>
        </div>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-top:14px">资料来源：${esc(f.source)}；具体合作政策以总部最新沟通确认为准。</p>
    </div></section>`;
}

/* ---------- 品牌动态（原官网新闻中心融合） ---------- */
if (page === 'news') {
  renderCrumb([{name: '品牌动态'}]);
  $('#pageMain').innerHTML = `
    <section class="bg-white"><div class="wrap">
      <div class="sec-head"><div><div class="tag">NEWS CENTER</div><h2 class="serif">全部动态（${D.news.length} 篇）</h2>
      <p>按发布时间倒序排列，点击卡片跳转原官网对应文章核实全文。</p></div></div>
      <div class="news-grid news-grid-full">${D.news.map(n => `
        <a class="news-card" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${esc(n.date)}</time><h4>${esc(n.title)}</h4><p>${esc(n.summary)}</p><span class="link">查看官网原文 →</span></a>`).join('')}</div>
      <p style="font-size:12px;color:var(--muted);margin-top:20px">原官网「新闻中心」持续更新，更多历史报道可访问 <a href="https://www.hkl-mc.com/18.html" target="_blank" rel="noopener" style="color:var(--teal);text-decoration:underline">hkl-mc.com/18.html</a> 查阅。</p>
    </div></section>`;
}
