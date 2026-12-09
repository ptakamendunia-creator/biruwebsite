// Migrasi data (bukan skema). Dipanggil dari MIGRATIONS di db.js.
// Prinsip: hanya menimpa isi yang MASIH SAMA dengan naskah awal (src/legacy/seed-data-v1.js).
// Teks yang sudah Anda ubah lewat Admin tidak disentuh.

function reviseCopy(db) {
  const oldD = require('./legacy/seed-data-v1');
  const newD = require('./seed-data');
  const upd = (table, keyCol, key, col, oldV, newV) => {
    if (oldV === undefined || newV === undefined || oldV === newV) return;
    db.prepare(`UPDATE ${table} SET ${col} = ? WHERE ${keyCol} = ? AND ${col} = ?`).run(newV, key, oldV);
  };

  for (const k of Object.keys(newD.settings)) {
    if (k in oldD.settings) upd('settings', 'key', k, 'value', oldD.settings[k], newD.settings[k]);
  }
  const oldPages = Object.fromEntries(oldD.pages.map(p => [p.slug, p]));
  for (const p of newD.pages) {
    const o = oldPages[p.slug];
    if (!o) continue;
    for (const c of ['meta_title', 'meta_description', 'body_html']) upd('pages', 'slug', p.slug, c, o[c], p[c]);
  }
  const oldSv = Object.fromEntries(oldD.services.map(s => [s.slug, s]));
  for (const s of newD.services) {
    const o = oldSv[s.slug];
    if (!o) continue;
    for (const c of ['summary', 'hero_title', 'hero_text', 'intro_title', 'intro_text', 'meta_title', 'meta_description']) upd('services', 'slug', s.slug, c, o[c], s[c]);
  }
  // Langkah pengerjaan standar
  const upStep = db.prepare("UPDATE service_items SET title = ?, text = ? WHERE kind = 'step' AND title = ? AND text = ?");
  newD.std.steps.forEach((n, i) => { const o = oldD.std.steps[i]; if (o) upStep.run(n[0], n[1], o[0], o[1]); });
  // FAQ: cocokkan lewat pertanyaan lama
  const upFaq = db.prepare('UPDATE faqs SET question = ?, answer = ? WHERE question = ? AND answer = ?');
  newD.faqs.forEach((n, i) => { const o = oldD.faqs[i]; if (o) upFaq.run(n[0], n[1], o[0], o[1]); });
  const hasFaq = db.prepare('SELECT 1 FROM faqs WHERE question = ?');
  const insFaq = db.prepare('INSERT INTO faqs (question, answer, sort) VALUES (?, ?, ?)');
  newD.faqs.forEach((n, i) => { if (!hasFaq.get(n[0])) insFaq.run(n[0], n[1], i); });
  // Artikel
  const oldAr = Object.fromEntries(oldD.articles.map(a => [a.slug, a]));
  for (const a of newD.articles) {
    const o = oldAr[a.slug];
    if (!o) continue;
    for (const c of ['excerpt', 'body_html', 'meta_description']) upd('articles', 'slug', a.slug, c, o[c], a[c]);
  }
}

// Menambahkan proyek nyata ke portofolio pada instalasi yang sudah berisi data.
// Instalasi baru tidak perlu: seed.js yang mengisinya.
function addRealPortfolio(db) {
  if (db.prepare('SELECT COUNT(*) c FROM portfolio').get().c === 0) return;
  const { realProjects } = require('./seed-data');
  const has = db.prepare('SELECT 1 FROM portfolio WHERE url = ?');
  const ins = db.prepare('INSERT INTO portfolio (title, category, industry, url, image, tone, description, sort, published) VALUES (?,?,?,?,?,?,?,?,?)');
  realProjects.forEach((p, i) => {
    if (has.get(p.url)) return;
    ins.run(p.title, p.category, p.industry, p.url, p.image, p.tone, p.description, i - 100, p.published === 0 ? 0 : 1);
  });
}

// Contoh rancangan yang memakai nama merek atau instansi besar disembunyikan (published = 0),
// supaya tidak terbaca sebagai klien. Tidak dihapus: bisa ditayangkan lagi lewat Admin.
const BRAND_SAMPLES = ["Toyota Cibubur", "BYD", "Geely", "Indosat HiFi Fiber", "Indosat Hifi", "PT Asuransi Jiwa Manulife", "Kementerian Haji dan Umrah"];
function hideBrandSamples(db) {
  const hide = db.prepare("UPDATE portfolio SET published = 0 WHERE title = ? AND url = ''");
  BRAND_SAMPLES.forEach(n => hide.run(n));
}

// Gambar katalog diperbarui (rasio 2:1) dan tangkapan halaman admin ditambahkan.
// Berkas gambar ada di repo, jadi aman dipakai di produksi.
function refreshRealImages(db) {
  const { realProjects } = require('./seed-data');
  const up = db.prepare('UPDATE portfolio SET image = ?, admin_image = ? WHERE url = ?');
  realProjects.forEach(p => up.run(p.image, p.admin || '', p.url));
}

module.exports = { reviseCopy, addRealPortfolio, hideBrandSamples, refreshRealImages };
