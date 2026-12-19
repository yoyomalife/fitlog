// 3D 근육 뷰어 (팝업 + 히트맵 공용). index.html 에서 처음 필요할 때 Three.js 와 muscle_model.js 를 불러온다.
// 모델: BodyParts3D (c) The Database Center for Life Science, CC Attribution 4.0 International (변환·단순화).
// 광배근·복직근은 BodyParts3D에 없어 피부 위 근사 영역으로 표시한다.
(function () {
  const LIBS = [
    ['https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js', 'sha384-vV17nr/rMaJqmeZkFUzXLpHdQ+ME5QHKdydaqqN+3Ga39RJlNrTatJxHwGV4ml2C'],
    ['https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js', 'sha384-I0DMsfimAPIqWT8lF+oA997gRgdUi3jhidoTq3fN0zmn35smXZukD01FLnsPRU9i'],
    ['muscle_model.js', null],
  ];
  const loadScript = (src, sri) => new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src;
    if (sri) { s.integrity = sri; s.crossOrigin = 'anonymous'; }
    s.onload = res; s.onerror = () => rej(new Error('불러오지 못함: ' + src)); document.head.appendChild(s);
  });
  let ready = null, geoms = null, muscleDB = null;
  const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

  async function init() {
    if (ready) return ready;
    ready = (async () => {
      for (const [src, sri] of LIBS) await loadScript(src, sri);
      const M = window.WF_MODEL, bin = Uint8Array.from(atob(M.gz), (c) => c.charCodeAt(0));
      const raw = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      geoms = new Map();
      for (const m of M.meta) {
        const q = new Int16Array(raw, m.vo, m.nv * 3), pos = new Float32Array(m.nv * 3), k = M.unit * 0.001;
        for (let i = 0; i < m.nv; i++) { pos[i * 3] = q[i * 3] * k; pos[i * 3 + 1] = q[i * 3 + 2] * k; pos[i * 3 + 2] = -q[i * 3 + 1] * k; } // BodyParts3D(z 위, -y 앞) → Three.js(Y 위, +Z 앞)
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.setIndex(new THREE.BufferAttribute(m.big ? new Uint32Array(raw, m.io, m.ni) : new Uint16Array(raw, m.io, m.ni), 1));
        g.computeVertexNormals();
        geoms.set(m.id, { g, meta: m });
      }
      muscleDB = window.WF_MUSCLES?.muscles || null;
    })();
    ready.catch(() => { ready = null; });
    return ready;
  }

  const style = document.createElement('style');
  style.textContent = `
  .m3-back { position: fixed; inset: 0; background: rgba(0,0,0,.55); z-index: 50; display: grid; place-items: center; padding: 16px; }
  .m3-dlg { background: var(--surface-1); color: var(--text-primary); border: 1px solid var(--border); border-radius: 16px; width: min(980px, 100%); max-height: calc(100vh - 32px); overflow: auto; padding: 18px 20px 16px; }
  .m3-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 10px; }
  .m3-head h2 { font-size: 17px; margin: 0; }
  .m3-body { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, 1fr); gap: 16px; }
  @media (max-width: 720px) { .m3-body { grid-template-columns: 1fr; } }
  .m3-view { position: relative; height: min(560px, 62vh); border-radius: 12px; background: var(--surface-0); border: 1px solid var(--border); overflow: hidden; touch-action: none; }
  .m3-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  @media (min-width: 721px) { #heat.m3-view { height: auto; min-height: 560px; } } /* 히트맵: 오른쪽 목록 높이만큼 늘어남 */
  .m3-tools { position: absolute; left: 8px; bottom: 8px; display: flex; gap: 6px; flex-wrap: wrap; }
  .m3-tip { position: absolute; right: 8px; top: 8px; font-size: 12px; background: var(--surface-1); border: 1px solid var(--border); border-radius: 8px; padding: 3px 8px; }
  .m3-side h3 { font-size: 13px; margin: 0 0 6px; color: var(--text-secondary); font-weight: 600; }
  .m3-side ul { list-style: none; padding: 0; margin: 0 0 14px; display: grid; gap: 4px; }
  .m3-side li { display: flex; align-items: center; gap: 8px; font-size: 14px; }
  .m3-sw { width: 12px; height: 12px; border-radius: 3px; flex: none; }
  .m3-bar { height: 6px; border-radius: 3px; display: inline-block; }
  .m3-note { font-size: 12px; color: var(--text-secondary); margin-top: 10px; line-height: 1.5; }
  .m3-loading { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-secondary); font-size: 13px; }
  `;
  document.head.appendChild(style);

  // 한 개의 3D 장면. mode: 근육 id → {role:'p'|'s'} 또는 {v:0..1}
  class Viewer {
    constructor(host, opts = {}) {
      this.host = host; this.state = new Map(); this.disposed = false;
      const w = host.clientWidth || 600, h = host.clientHeight || 500;
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve });
      this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.renderer.setSize(w, h, false);
      host.appendChild(this.renderer.domElement);
      this.renderer.domElement.setAttribute('role', 'img'); this.renderer.domElement.setAttribute('aria-label', opts.label || '3D 근육 모델');
      this.scene = new THREE.Scene();
      this.cam = new THREE.PerspectiveCamera(32, w / h, 0.05, 20);
      this.target = new THREE.Vector3(0, 0.78, 0);
      this.scene.add(new THREE.HemisphereLight(0xffffff, 0x667788, 0.85));
      const dl = new THREE.DirectionalLight(0xffffff, 0.8); dl.position.set(0.5, 1, 1.5); this.cam.add(dl); this.scene.add(this.cam);
      this.ctl = new THREE.OrbitControls(this.cam, this.renderer.domElement);
      this.ctl.target.copy(this.target); this.ctl.enableDamping = true; this.ctl.enablePan = false; this.ctl.minDistance = 0.8; this.ctl.maxDistance = 5;
      this.ctl.addEventListener('start', () => { this.touched = true; });
      this.meshes = new Map();
      for (const [id, { g, meta }] of geoms) {
        const mat = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.6, metalness: 0, transparent: true, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(g, mat); mesh.userData = { id, kind: meta.kind, label: meta.label };
        if (meta.kind === 'patch') { mat.side = THREE.FrontSide; mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -2; }
        this.meshes.set(id, mesh); this.scene.add(mesh);
      }
      this.view('front', false);
      const ray = new THREE.Raycaster(), p = new THREE.Vector2(); let down = null;
      const el = this.renderer.domElement;
      el.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
      el.addEventListener('pointerup', (e) => {
        if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4) return; down = null;
        const r = el.getBoundingClientRect(); p.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(p, this.cam);
        const hit = ray.intersectObjects([...this.meshes.values()].filter((m) => m.visible && m.userData.kind !== 'skin' && m.material.opacity > 0.3), false)[0];
        opts.onPick?.(hit ? hit.object.userData : null);
      });
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
      const loop = () => { if (this.disposed) return; this.ctl.update(); this.renderer.render(this.scene, this.cam); this.raf = requestAnimationFrame(loop); };
      loop();
    }
    resize() { const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return; this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (!this.touched) this.view(this.curView); }
    view(name, fit = true) { // 몸 전체가 화면 높이에 꽉 차도록 거리 계산
      this.curView = name || 'front'; this.touched = false;
      const t = Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
      const need = this.curView === 'side' ? 0.5 : 1.0; // 가로로 필요한 폭(m)
      const d = Math.max(1.92 / 2 / t, need / (2 * t * this.cam.aspect)), y = 0.78;
      const pos = { front: [0, y, d], back: [0, y, -d], side: [d, y, 0] }[this.curView];
      this.cam.position.set(...pos); this.ctl.target.copy(this.target); this.ctl.update();
    }
    // state: Map id → { p:1 } | { s:1 } | { v: 0..1 }
    apply(state, colors) {
      this.state = state;
      const lerp = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);
      for (const [id, mesh] of this.meshes) {
        const m = mesh.material, st = state.get(id), kind = mesh.userData.kind;
        m.depthWrite = true; mesh.renderOrder = 0;
        if (kind === 'skin') { m.color.set(0x9aa4ad); m.opacity = 0.08; m.depthWrite = false; mesh.renderOrder = 2; continue; }
        if (!st) {
          mesh.visible = kind !== 'patch';
          m.color.set(0x8c8c8c); m.opacity = 0.18; m.depthWrite = false; mesh.renderOrder = 1; continue;
        }
        mesh.visible = true;
        if (st.v != null) { m.color.copy(lerp(colors.low, colors.high, st.v)); m.opacity = 0.35 + 0.65 * st.v; m.depthWrite = st.v > 0.5; }
        else { m.color.set(st.p ? colors.primary : colors.secondary); m.opacity = st.p ? 1 : 0.85; }
        if (m.opacity < 1) mesh.renderOrder = 1;
        if (kind === 'patch') mesh.renderOrder = 3;
      }
    }
    dispose() { this.disposed = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.ctl.dispose(); this.renderer.dispose(); this.renderer.domElement.remove(); }
  }

  const themeColors = (css) => ({ primary: css('--c8') || '#ec4647', secondary: css('--c4') || '#f2a600', low: css('--c4') || '#f2a600', high: css('--c8') || '#ec4647' });
  const labelOf = (id) => window.WF_MUSCLES?.labels?.[id] || geoms?.get(id)?.meta.label || id;

  const toolsHtml = '<button class="chip" data-v="front">앞</button><button class="chip" data-v="back">뒤</button><button class="chip" data-v="side">옆</button>';
  function wireTools(root, viewer) { root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => viewer.view(b.dataset.v))); }
  const failMsg = (host, e) => { host.innerHTML = `<div class="m3-loading">3D 모델을 불러오지 못했어요. 인터넷 연결(Three.js)을 확인해 주세요.<br>${esc(e.message)}</div>`; };

  // ── 팝업: 운동 하나의 주동근/보조근
  let dlg = null, dlgViewer = null;
  async function open(exName, css) {
    close();
    const back = document.createElement('div'); back.className = 'm3-back';
    back.innerHTML = `<div class="m3-dlg" role="dialog" aria-modal="true" aria-label="${esc(exName)} 근육 3D">
      <div class="m3-head"><h2>${esc(exName)} <span class="muted">자극 근육</span></h2><button class="chip" id="m3x">닫기</button></div>
      <div class="m3-body"><div class="m3-view"><div class="m3-loading">3D 모델 불러오는 중…</div></div><div class="m3-side" aria-live="polite"></div></div></div>`;
    (document.querySelector('.viz-root') || document.body).appendChild(back); dlg = back;
    const byUser = () => { close(); window.WF_onMuscleClose?.(); };
    back.addEventListener('click', (e) => { if (e.target === back) byUser(); });
    back.querySelector('#m3x').onclick = byUser; back.querySelector('#m3x').focus();
    const host = back.querySelector('.m3-view'), side = back.querySelector('.m3-side');
    try { await init(); } catch (e) { failMsg(host, e); return; }
    if (dlg !== back) return;
    host.innerHTML = '';
    const info = muscleDB?.[exName];
    const col = themeColors(css);
    const st = new Map();
    (info?.primary || []).forEach((id) => st.set(id, { p: 1 }));
    (info?.secondary || []).forEach((id) => { if (!st.has(id)) st.set(id, { s: 1 }); });
    const tip = document.createElement('div'); tip.className = 'm3-tip'; tip.hidden = true; host.appendChild(tip);
    dlgViewer = new Viewer(host, { label: `${exName} 자극 근육 3D 모델`, onPick: (u) => { tip.hidden = !u; if (u) tip.textContent = u.kind === 'patch' ? `${u.label} (근사 영역)` : u.label; } });
    dlgViewer.apply(st, col);
    const tools = document.createElement('div'); tools.className = 'm3-tools'; tools.innerHTML = toolsHtml; host.appendChild(tools); wireTools(tools, dlgViewer);
    // 주동근이 뒤쪽에 있으면 뒤에서 시작
    const backIds = new Set(['lat', 'trap', 'rhomboid', 'rotator', 'erector', 'delt_r', 'triceps', 'gmax', 'gmed', 'hamstring', 'calf']);
    const first = [...(info?.primary || [])];
    if (first.length && first.every((id) => backIds.has(id))) dlgViewer.view('back');
    const list = (ids, cls, col_) => ids.map((id) => `<li><i class="m3-sw" style="background:${col_}"></i>${esc(labelOf(id))}${geoms.get(id)?.meta.kind === 'patch' ? ' <span class="muted">(근사)</span>' : ''}</li>`).join('');
    side.innerHTML = info
      ? `<h3>주동근</h3><ul>${list(info.primary, 'p', col.primary)}</ul>${info.secondary.length ? `<h3>보조근</h3><ul>${list(info.secondary, 's', col.secondary)}</ul>` : ''}
         <div class="m3-note">드래그로 회전, 근육을 누르면 이름이 보여요.</div>`
      : `<div class="m3-note">근육 정보 없음</div>`;
    side.insertAdjacentHTML('beforeend', `<div class="m3-note">모델 BodyParts3D, CC BY 4.0. 광배근·복직근은 근사 영역</div>`);
  }
  function close() { dlgViewer?.dispose(); dlgViewer = null; dlg?.remove(); dlg = null; }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dlg) { close(); window.WF_onMuscleClose?.(); } });

  // ── 히트맵: 근육별 값(0..1) 표시
  let heatViewer = null;
  async function heat(host, values, css) { // values: Map id → 0..1
    heatViewer?.dispose(); heatViewer = null;
    host.innerHTML = '<div class="m3-loading">3D 모델 불러오는 중…</div>';
    try { await init(); } catch (e) { failMsg(host, e); return; }
    if (!host.isConnected) return;
    host.innerHTML = '';
    heatViewer = new Viewer(host, { label: '근육별 자극 히트맵 3D 모델' });
    const st = new Map([...values].map(([id, v]) => [id, { v }]));
    heatViewer.apply(st, themeColors(css));
    const tools = document.createElement('div'); tools.className = 'm3-tools'; tools.innerHTML = toolsHtml; host.appendChild(tools); wireTools(tools, heatViewer);
    return heatViewer;
  }
  function heatDispose() { heatViewer?.dispose(); heatViewer = null; }
  window.WFMuscle = { open, close, heat, heatDispose, init, label: (id) => labelOf(id), db: () => muscleDB };
})();
