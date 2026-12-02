/* pwarsvibe — UI: hash router + renderers for Home / Batch / Subject */
(function () {
  "use strict";

  const root = document.getElementById("app");
  let busy = false;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function money(n) {
    if (n == null) return "—";
    return "₹" + Number(n).toLocaleString("en-IN");
  }
  function subjectIcon(sub) {
    const name = (sub.subject || "").toLowerCase();
    const map = {
      science: "🔬", mathematics: "📐", social: "🌍", hindi: "📝",
      english: "📖", sanskrit: "ॐ", computer: "💻", notices: "📋"
    };
    for (const k in map) if (name.indexOf(k) !== -1) return map[k];
    return "📚";
  }
  function show(html) { root.innerHTML = html; window.scrollTo(0, 0); }
  function err(msg) {
    show(`<div class="card empty"><h2>⚠️ Couldn't load</h2><p>${esc(msg)}</p>
      <a class="btn" href="#/">Back to home</a></div>`);
  }

  async function guard() {
    if (busy) return;
    busy = true;
    show(`<div class="card empty"><div class="spinner"></div><p>Loading…</p></div>`);
    try {
      await route();
    } catch (e) {
      console.error(e);
      err(e.message || "Something went wrong");
    } finally {
      busy = false;
    }
  }

  function header() {
    return `<header class="topbar">
      <a class="brand" href="#/">
        <span class="logo">⚡</span><span class="brand-text">PW<em>Vibe</em></span>
      </a>
      <nav><a href="#/">All Batches</a></nav>
    </header>`;
  }

  /* ── Home / catalog ─────────────────────────────────────────────────── */
  async function home(page) {
    page = page || 1;
    const c = await API.catalogPage(page);
    const cards = c.batches.map(batchCard).join("");
    if (c.batches.length === 0) {
      show(header() + `<div class="card empty"><h2>No batches found</h2></div>`);
      return;
    }
    const nav = c.totalPages > 1
      ? `<div class="pager">
          ${page > 1 ? `<a class="btn ghost" href="#/page/${page - 1}">← Prev</a>` : "<span></span>"}
          <span class="pager-info">Page ${page} of ${c.totalPages} · ${c.total} batches · source: ${esc(c.source)}</span>
          ${page < c.totalPages ? `<a class="btn ghost" href="#/page/${page + 1}">Next →</a>` : "<span></span>"}
        </div>` : `<div class="pager"><span class="pager-info">${c.batches.length} batches · source: ${esc(c.source)}</span></div>`;
    show(header() + `
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-badge">PW Learning Platform · Full course catalog</div>
          <h1>Learn with the best.<br><span class="grad">Every batch, one place.</span></h1>
          <p>Browse live batches across JEE, NEET, school boards, GATE, banking and more.
             Detailed subjects, chapters, lectures, notes and practice sheets for every course.</p>
        </div>
      </section>
      <div class="container">
        <h2 class="section-title">All Batches</h2>
        <div class="grid">${cards}</div>
        ${nav}
      </div>`);
  }

  function batchCard(b) {
    return `<a class="card batch-card" href="#/batch/${esc(b._id)}">
      <div class="thumb">
        ${b.previewImage
          ? `<img src="${esc(b.previewImage)}" alt="${esc(b.name)}" loading="lazy" onerror="this.style.display='none'">`
          : `<div class="thumb-fallback">${esc((b.name || "PW").slice(0, 2))}</div>`}
        <span class="badge lang">${esc(b.language || "PW")}</span>
      </div>
      <div class="batch-body">
        <h3>${esc(b.name)}</h3>
        <p class="muted">${esc(b.byName || "")}</p>
        <div class="meta">
          <span>🗓 ${esc(b.startDate)}</span>
          <span class="fee">${money(b.feeTotal)}</span>
        </div>
      </div>
    </a>`;
  }

  /* ── Batch detail ───────────────────────────────────────────────────── */
  async function batch(id) {
    const b = await API.batchSyllabus(id);
    const subjects = (b.subjects || []).slice();
    const totalLectures = subjects.reduce(function (a, s) { return a + (s.lectureCount || 0); }, 0);
    const totalChapters = subjects.reduce(function (a, s) { return a + ((s.chapters || []).length); }, 0);

    const subjectCards = subjects.map(function (s) {
      const ch = s.chapters || [];
      const totalItems = ch.reduce(function (a, c) {
        return a + (c.videos || 0) + (c.notes || 0) + (c.exercises || 0);
      }, 0);
      return `<a class="card subject-card" href="#/subject/${esc(b._id)}/${esc(s._id)}">
        <div class="sub-head">
          <span class="sub-icon">${subjectIcon(s)}</span>
          <div class="sub-info">
            <h3>${esc(s.subject)}</h3>
            <p class="muted">${esc((s.teachers || []).map(function (t) { return t.name; }).join(", ")) || "PW Faculty"}</p>
          </div>
        </div>
        <div class="sub-stats">
          <span><b>${ch.length}</b> chapters</span>
          <span><b>${s.lectureCount || 0}</b> lectures</span>
          <span><b>${totalItems}</b> resources</span>
        </div>
      </a>`;
    }).join("");

    show(header() + `
      <section class="hero batch-hero" style="--img:url('${esc(b.previewImage || "")}')">
        <div class="hero-inner">
          <a class="back" href="#/">← All batches</a>
          <div class="hero-badge">${esc(b.language || "")} · ${esc(b.class ? b.class + "th" : "")}</div>
          <h1>${esc(b.name)}</h1>
          <p class="muted">${esc(b.byName || "")}</p>
          ${b.fee ? `<div class="fee-tag">${money(b.fee.total != null ? b.fee.total : b.fee.amount)}
            ${b.fee.discount ? `<s>${money(b.fee.price)}</s> · ${b.fee.discount}% off` : ""}</div>` : ""}
          <div class="hero-stats">
            <span>🗓 ${esc(b.startDate || "")}</span>
            <span>📚 ${subjects.length} subjects</span>
            <span>📖 ${totalChapters} chapters</span>
            <span>🎬 ${totalLectures} lectures</span>
          </div>
        </div>
      </section>
      <div class="container">
        ${b.shortDescription ? `<div class="card"><h2 class="section-title">Overview</h2><p>${esc(b.shortDescription)}</p></div>` : ""}
        ${b.description ? `<details class="card"><summary>Full batch description</summary><p>${esc(b.description).replace(/\n/g, "<br>")}</p></details>` : ""}
        <h2 class="section-title">Subjects &amp; Syllabus</h2>
        <div class="grid single">${subjectCards}</div>
      </div>`);
  }

  /* ── Subject detail (chapters) ──────────────────────────────────────── */
  async function subject(batchId, subjectId) {
    const b = await API.batchDetails(batchId);
    const subs = (b.subjects || []).filter(function (s) { return s._id === subjectId; });
    if (subs.length === 0) { err("Subject not found in this batch."); return; }
    const sub = subs[0];
    const chapters = await API.subjectChapters(batchId, subjectId);

    const rows = chapters.map(function (c) {
      const items = [];
      if (c.videos) items.push(`<span class="tag video">🎬 ${c.videos} video${c.videos > 1 ? "s" : ""}</span>`);
      if (c.notes) items.push(`<span class="tag note">📄 ${c.notes} note${c.notes > 1 ? "s" : ""}</span>`);
      if (c.exercises) items.push(`<span class="tag dpp">✏️ ${c.exercises} DPP${c.exercises > 1 ? "s" : ""}</span>`);
      const has = items.length > 0;
      return `<div class="card chapter">
        <div class="ch-head">
          <h3>${esc(c.name)}</h3>
          ${has ? `<div class="ch-tags">${items.join("")}</div>` : `<span class="ch-pending">Chapter scheduled</span>`}
        </div>
      </div>`;
    }).join("");

    const teacherHtml = (sub.teachers || []).map(function (t) {
      return `<div class="teacher">
        ${t.imageUrl ? `<img src="${esc(t.imageUrl)}" alt="" onerror="this.style.display='none'">` : `<span class="teacher-fallback">👨‍🏫</span>`}
        <div><b>${esc(t.name)}</b>${t.qualification ? `<div class="muted">${esc(t.qualification)}</div>` : ""}
        ${t.experience ? `<div class="muted">${esc(t.experience)} experience</div>` : ""}</div>
      </div>`;
    }).join("");

    const side = (b.subjects || []).map(function (s) {
      return `<a class="side-item ${s._id === subjectId ? "active" : ""}" href="#/subject/${esc(batchId)}/${esc(s._id)}">
        <span>${subjectIcon(s)} ${esc(s.subject)}</span>
        <b>${s.lectureCount || 0}</b>
      </a>`;
    }).join("");

    show(header() + `
      <div class="container">
        <a class="back" href="#/batch/${esc(batchId)}">← ${esc(b.name)}</a>
        <div class="subject-header">
          <span class="sub-icon big">${subjectIcon(sub)}</span>
          <div>
            <h1>${esc(sub.subject)}</h1>
            <p class="muted">${esc(b.name)}</p>
          </div>
        </div>
        <div class="layout">
          <div class="main-col">
            <h2 class="section-title">Chapters &amp; Resources</h2>
            <p class="muted">${chapters.length} chapters · ${sub.lectureCount || 0} lectures ·
               ${chapters.reduce(function (a, c) { return a + (c.notes || 0); }, 0)} notes ·
               ${chapters.reduce(function (a, c) { return a + (c.exercises || 0); }, 0)} practice sheets</p>
            <div class="chapters">${rows}</div>
          </div>
          <aside class="side-col">
            <div class="card">
              <h3>Subjects</h3>
              ${side}
            </div>
            ${teacherHtml ? `<div class="card"><h3>Faculty</h3>${teacherHtml}</div>` : ""}
            <div class="card note-card">
              <h3>Note</h3>
              <p class="muted">Chapter-level lecture and resource lists are gated by the PW backend.
              This clone shows the full syllabus with per-chapter counts, rendered from the public course API.</p>
            </div>
          </aside>
        </div>
      </div>`);
  }

  /* ── Router ──────────────────────────────────────────────────────────── */
  async function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts.length === 0 || parts[0] === "page") {
      await home(parseInt(parts[1], 10) || 1);
    } else if (parts[0] === "batch" && parts[1]) {
      await batch(parts[1]);
    } else if (parts[0] === "subject" && parts[1] && parts[2]) {
      await subject(parts[1], parts[2]);
    } else {
      await home(1);
    }
  }

  window.addEventListener("hashchange", guard);
  guard();
})();
