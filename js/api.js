/* pwarsvibe — PW Studio course site
   Data layer: tries the official PenPencil API (token-free endpoints),
   falls back to the bundled offline seed (data/seed.json). */
(function () {
  "use strict";

  const PW_API = "https://api.penpencil.co";
  const LEARNX = "https://www.learnxpw.site/api";
  const CLIENT_ID = "5eb393ee95fab7468a79d189";

  let seedPromise = null;
  function seed() {
    if (!seedPromise) {
      seedPromise = fetch("data/seed.json")
        .then(function (r) { return r.json(); })
        .catch(function () { return null; });
    }
    return seedPromise;
  }

  async function getJSON(url, opts) {
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const j = await res.json();
    if (j && j.success === false) throw new Error(j.message || "upstream error");
    return j;
  }

  function ppHeaders() {
    return {
      "client-id": CLIENT_ID,
      "client-type": "WEB",
      "Accept": "application/json, text/plain, */*"
    };
  }

  /* ── Catalog: full batch list (images, fees, dates) ─────────────────── */
  async function catalogPage(page) {
    page = page || 1;
    try {
      const j = await getJSON(`${LEARNX}/AllBatches?page=${page}`);
      if (j && Array.isArray(j.batches)) {
        return {
          batches: j.batches.map(normalizeCatalog),
          totalPages: j.totalPages || 1,
          total: j.total || j.batches.length,
          source: "live"
        };
      }
    } catch (e) { /* fall back to seed */ }
    const s = await seed();
    const all = (s && s.batches) ? s.batches : [];
    return {
      batches: all.slice((page - 1) * 18, page * 18),
      totalPages: 1,
      total: all.length,
      source: "seed"
    };
  }

  function normalizeCatalog(b) {
    return {
      _id: b._id,
      name: b.name,
      byName: b.byName || "",
      language: b.language || "Hinglish",
      startDate: b.startDate || "",
      endDate: b.endDate || "",
      feeTotal: b.feeTotal != null ? b.feeTotal : 0,
      previewImage: b.previewImage || "",
      type: b.type || "E_BATCH",
      slug: b.slug || ""
    };
  }

  /* ── Batch details + subjects (v3 details, token-free) ─────────────── */
  async function batchDetails(batchId) {
    try {
      const j = await getJSON(`${PW_API}/v3/batches/${encodeURIComponent(batchId)}/details`, {
        headers: ppHeaders()
      });
      const d = j && j.data;
      if (d && d.name) {
        return {
          _id: d._id,
          name: d.name,
          slug: d.slug,
          byName: d.byName || "",
          class: d.class || "",
          language: d.language || "",
          exam: Array.isArray(d.exam) ? d.exam.join(", ") : (d.exam || ""),
          startDate: d.startDate || "",
          endDate: d.endDate || "",
          fee: d.fee || null,
          previewImage: previewUrl(d),
          shortDescription: d.shortDescription || "",
          description: d.description || "",
          subjects: (d.subjects || []).map(normalizeSubject),
          source: "live"
        };
      }
    } catch (e) { /* fall back to seed */ }

    const s = await seed();
    if (s && s.batch && s.batch._id === batchId) {
      const b = JSON.parse(JSON.stringify(s.batch));
      b.subjects = (b.subjects || []).map(normalizeSubject);
      b.source = "seed";
      return b;
    }
    // last resort: catalog entry only
    const cat = await catalogPage(1).then(function (c) {
      return (c.batches || []).find(function (x) { return x._id === batchId; });
    }).catch(function () { return null; });
    if (cat) {
      return {
        _id: cat._id, name: cat.name, byName: cat.byName, slug: cat.slug,
        language: cat.language, startDate: cat.startDate, endDate: cat.endDate,
        previewImage: cat.previewImage, fee: null, subjects: [], source: "seed"
      };
    }
    throw new Error("Batch not found");
  }

  function previewUrl(d) {
    if (d.previewImage && d.previewImage.key) {
      const base = d.previewImage.baseUrl || "https://static.pw.live/";
      return base + d.previewImage.key;
    }
    if (d.previewImageUrl) return d.previewImageUrl;
    if (d.previewImage) return d.previewImage;
    return "";
  }

  function normalizeSubject(sub) {
    const teachers = (sub.teacherIds || []).map(function (t) {
      const img = t.imageId && (t.imageId.baseUrl ? t.imageId.baseUrl + t.imageId.key
        : (t.imageId.key ? "https://static.pw.live/" + t.imageId.key : ""));
      return {
        name: [t.firstName, t.lastName].filter(Boolean).join(" ") || "Faculty",
        qualification: t.qualification || "",
        experience: t.experience ? t.experience + " Years" : "",
        imageUrl: img || ""
      };
    });
    const img = sub.imageId && sub.imageId.key
      ? (sub.imageId.baseUrl || "https://static.pw.live/") + sub.imageId.key : "";
    return {
      _id: sub._id,
      subject: sub.subject,
      subjectId: sub.subjectId,
      slug: sub.slug,
      displayOrder: sub.displayOrder || 0,
      lectureCount: sub.lectureCount || 0,
      tagCount: sub.tagCount || 0,
      isResources: !!sub.isResources,
      imageUrl: img || "",
      teachers: teachers,
      chapters: sub.chapters || null // filled by subjectChapters when known
    };
  }

  /* ── Chapters (topics) of one subject (v1 topics, token-free) ───────── */
  async function subjectChapters(batchId, subjectId) {
    const pages = [];
    // fetch pages until we have all chapters
    for (let page = 1; page <= 5; page++) {
      try {
        const j = await getJSON(
          `${PW_API}/v1/batches/${encodeURIComponent(batchId)}/subject/${encodeURIComponent(subjectId)}/topics?page=${page}`,
          { headers: ppHeaders() }
        );
        if (!Array.isArray(j.data) || j.data.length === 0) {
          if (page === 1) pages.push([]);
          break;
        }
        pages.push(j.data);
        const total = j.paginate && j.paginate.totalCount;
        if (!total || pages.length * 20 >= total) break;
      } catch (e) {
        if (page === 1) pages.push([]);
        break;
      }
    }
    let chapters = pages.reduce(function (a, b) { return a.concat(b); }, []);

    if (chapters.length === 0) {
      // seed fallback
      const s = await seed();
      if (s && s.batch) {
        const sub = (s.batch.subjects || []).find(function (x) { return x._id === subjectId; });
        if (sub && sub.chapters) {
          chapters = sub.chapters.map(function (c) {
            return {
              _id: c.id, name: c.name, slug: c.slug,
              videos: c.videos || 0, notes: c.notes || 0, exercises: c.exercises || 0
            };
          });
        }
      }
    }
    chapters.sort(function (a, b) {
      return (a.displayOrder || 0) - (b.displayOrder || 0);
    });
    return chapters.map(function (c) {
      return {
        id: c._id || c.id,
        name: c.name,
        slug: c.slug,
        videos: c.videos || c.lectureVideos || 0,
        notes: c.notes || 0,
        exercises: c.exercises || 0
      };
    });
  }

  /* ── Full batch syllabus: subjects + chapters, live with seed fallback ── */
  async function batchSyllabus(batchId) {
    const batch = await batchDetails(batchId);
    const subjects = batch.subjects || [];
    await Promise.all(subjects.map(async function (sub) {
      sub.chapters = await subjectChapters(batchId, sub._id);
    }));
    subjects.sort(function (a, b) { return (a.displayOrder || 0) - (b.displayOrder || 0); });
    return batch;
  }

  window.API = {
    catalogPage: catalogPage,
    batchDetails: batchDetails,
    subjectChapters: subjectChapters,
    batchSyllabus: batchSyllabus,
    seed: seed
  };
})();
