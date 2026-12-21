// ============================================
// FADJRI PORTFOLIO — RENDERER & LIVE EDITOR
// ============================================

const STORAGE_KEY = 'fadjri_portfolio_v4';

const DEFAULT_DATA = {
  brand: {
    wordmark: 'PORTFOLIO',
    topRole1: 'ILLUSTRATOR',
    topRole2: 'GRAPHIC DESIGNER',
    availability: 'AVAILABLE FOR FREELANCE',
    greeting: "Hello, I'm",
    heroName: 'FADJRI',
    heroSubtitle: 'ILLUSTRATOR &\nGRAPHIC DESIGNER',
    heroDesc: 'Merancang ilustrasi, tipografi, dan identitas visual yang tegas, modern, dan terasa dekat dengan audiens.',
    location: 'BASED IN INDONESIA',
    quote: 'Turning ideas into bold visual experiences.',
    avatarImage: 'assets/hero-portrait-cutout.png',
    stats: [
      { num: '3+', label: 'YEARS EXPERIENCE' },
      { num: '40+', label: 'PROJECTS COMPLETED' },
      { num: '20+', label: 'HAPPY CLIENTS' }
    ],
    footerTitle: 'Mari berkarya bersama.',
    footerSubtitle: 'Terbuka untuk freelance, kolaborasi ilustrasi, dan kebutuhan desain grafis lainnya.'
  },
  intro: {
    greeting: 'Halo, saya Fadjri.',
    name: 'Fadjri',
    bio: 'Illustrator dan Graphic Designer yang suka mengolah ide sederhana menjadi visual yang berkarakter. Fokus pada ilustrasi, tipografi, dan identitas visual yang rapi namun tetap terasa hidup.',
    profilePhoto: 'assets/profile-photo.jpg',
    contact: {
      email: 'halo@fadjri.design',
      instagram: '@fadjri.design',
      linkedin: 'linkedin.com/in/fadjri'
    },
    education: [
      {
        school: 'Politeknik Negeri Jakarta',
        major: 'Desain Grafis · 2022 – Sekarang'
      }
    ],
    tools: 'Illustrator, Photoshop, InDesign, Figma, After Effects',
    experience: [
      { role: 'Graphic Designer Intern', company: 'Praktik Kerja Lapangan (PKL)', period: '2025' },
      { role: 'Freelance Illustrator & Designer', company: 'Independent', period: '2023 – Sekarang' },
      { role: 'Project Based Learning', company: 'Kampus & Kolaborasi Tim', period: '2022 – 2024' }
    ]
  },
  works: [
    {
      id: 'merch',
      title: 'Merchandise Kit',
      category: 'Branding',
      year: '2025',
      description: 'Konsep merchandise dengan visual bersih meliputi tote bag, mug keramik, notebook, stiker, dan pin enamel.',
      image: 'assets/merch-mockup.jpg'
    },
    {
      id: 'cyclist',
      title: 'Sunset Cyclist',
      category: 'Ilustrasi',
      year: '2025',
      description: 'Ilustrasi editorial bernuansa senja dengan warna kontras dan tekstur grain halus.',
      image: 'assets/illus-grid.jpg'
    },
    {
      id: 'ghost',
      title: 'Creative Ghost',
      category: 'Ilustrasi',
      year: '2025',
      description: 'Eksplorasi karakter maskot untuk storytelling brand dan stiker digital.',
      image: 'assets/illus-character.jpg'
    },
    {
      id: 'vector',
      title: 'Noir Rider',
      category: 'Ilustrasi',
      year: '2024',
      description: 'Vector art bertema otomotif dengan cel-shading tegas di atas latar gelap.',
      image: 'assets/vector-art.jpg'
    },
    {
      id: 'promo',
      title: 'Gaming Gear Promo',
      category: 'Branding',
      year: '2024',
      description: 'Seri poster promosi produk gaming dengan pencahayaan dramatis merah-obsidian.',
      image: 'assets/promo-design.jpg'
    }
  ],
  typography: [
    { kicker: 'Sekarang', main: 'AJA!', sub: 'Jangan besok.', theme: 'cream' },
    { kicker: 'Kopi &', main: 'OTAK', sub: 'Ide mengalir pelan.', theme: 'red' }
  ]
};

let baseData = structuredClone(DEFAULT_DATA);
let state = structuredClone(DEFAULT_DATA);
let activeFilter = 'Semua';
let activeTab = 'profile';

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    showToast('Penyimpanan penuh — silakan Export JSON');
  }
}

async function loadData() {
  try {
    const res = await fetch('data/portfolio-data.json', { cache: 'no-store' });
    if (res.ok) baseData = await res.json();
  } catch (_) {}

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    state = saved ? JSON.parse(saved) : structuredClone(baseData);
  } catch (_) {
    state = structuredClone(baseData);
  }
}

function renderAll() {
  const b = state.brand;
  document.title = `${state.intro.name} — ${b.topRole1} & ${b.topRole2}`;

  // Top bar & Hero poster
  $('#topRole1').textContent = b.topRole1;
  $('#topRole2').textContent = b.topRole2;
  $('#availabilityText').textContent = b.availability;
  $('#heroWordmark').textContent = b.wordmark;
  $('#heroGreeting').textContent = b.greeting;
  $('#heroName').innerHTML = esc(b.heroName).replaceAll('\n', '<br />');
  $('#heroSubtitle').innerHTML = esc(b.heroSubtitle).replaceAll('\n', '<br />');
  $('#heroDesc').textContent = b.heroDesc;
  $('#heroLocation').textContent = b.location;
  $('#heroQuote').textContent = b.quote;
  $('#heroAvatar').src = b.avatarImage;

  $('#heroStats').innerHTML = (b.stats || [])
    .map(
      (st) => `
      <div class="stat-row">
        <span class="stat-num">${esc(st.num)}</span>
        <span class="stat-label">${esc(st.label)}</span>
      </div>`
    )
    .join('');

  // About
  $('#profilePhoto').src = state.intro.profilePhoto;
  $('#introGreeting').textContent = state.intro.greeting;
  $('#introBio').textContent = state.intro.bio;
  $('#introEducation').innerHTML = (state.intro.education || [])
    .map(
      (e) => `<div class="edu-item"><strong>${esc(e.school)}</strong><span>${esc(e.major)}</span></div>`
    )
    .join('');
  $('#introSoftware').textContent = state.intro.tools || '';

  $('#introExperience').innerHTML = (state.intro.experience || [])
    .map(
      (ex) => `
      <div class="exp-row">
        <span class="exp-period">${esc(ex.period)}</span>
        <div class="exp-info">
          <strong>${esc(ex.role)}</strong>
          <span>${esc(ex.company)}</span>
        </div>
      </div>`
    )
    .join('');

  // Filters & works
  const categories = ['Semua', ...new Set(state.works.map((w) => w.category))];
  if (!categories.includes(activeFilter)) activeFilter = 'Semua';

  $('#filterBar').innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === activeFilter ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>`
    )
    .join('');

  $$('.filter-btn').forEach((btn) => {
    btn.onclick = () => {
      activeFilter = btn.dataset.cat;
      renderWorkGrid();
      $$('.filter-btn').forEach((el) => el.classList.toggle('active', el.dataset.cat === activeFilter));
    };
  });

  renderWorkGrid();

  // Typography strip
  $('#typoStrip').innerHTML = (state.typography || [])
    .map(
      (p) => `
      <div class="typo-card typo-${esc(p.theme)}">
        <span class="typo-kicker">${esc(p.kicker)}</span>
        <strong class="typo-main">${esc(p.main)}</strong>
        <span class="typo-sub">${esc(p.sub)}</span>
      </div>`
    )
    .join('');

  // Footer
  $('#footerTitle').textContent = b.footerTitle;
  $('#footerSubtitle').textContent = b.footerSubtitle;
  const email = state.intro.contact?.email || '';
  $('#footerEmailLink').textContent = email;
  $('#footerEmailLink').href = `mailto:${email}`;
  $('#footerCopyright').textContent = `© ${new Date().getFullYear()} ${state.intro.name}`;
  $('#footerSocials').innerHTML = `
    <span>${esc(state.intro.contact?.instagram || '')}</span>
    <span>${esc(state.intro.contact?.linkedin || '')}</span>
  `;
}

function renderWorkGrid() {
  const list =
    activeFilter === 'Semua'
      ? state.works
      : state.works.filter((w) => w.category === activeFilter);

  $('#workGrid').innerHTML = list
    .map((w, i) => {
      const wide = activeFilter === 'Semua' && i === 0 ? 'wide' : '';
      const originalIndex = state.works.indexOf(w);
      return `
        <article class="work-card ${wide}" data-idx="${originalIndex}">
          <div class="work-thumb">
            <img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy" />
          </div>
          <div class="work-meta">
            <h3>${esc(w.title)}</h3>
            <span>${esc(w.category)} · ${esc(w.year)}</span>
          </div>
        </article>`;
    })
    .join('');

  $$('.work-card').forEach((card) => {
    card.onclick = () => openLightbox(state.works[Number(card.dataset.idx)]);
  });
}

// ============================================
// LIGHTBOX
// ============================================
function openLightbox(w) {
  if (!w) return;
  $('#lightboxImg').src = w.image;
  $('#lightboxCat').textContent = `${w.category} · ${w.year}`;
  $('#lightboxTitle').textContent = w.title;
  $('#lightboxDesc').textContent = w.description || '';
  $('#lightbox').classList.add('open');
  $('#lightbox').setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  $('#lightbox').classList.remove('open');
  $('#lightbox').setAttribute('aria-hidden', 'true');
}

// ============================================
// LIVE EDITOR
// ============================================
function openEditor() {
  $('#editorBackdrop').classList.add('open');
  $('#editorDrawer').classList.add('open');
  $('#editorDrawer').setAttribute('aria-hidden', 'false');
  renderTab(activeTab);
}

function closeEditor() {
  $('#editorBackdrop').classList.remove('open');
  $('#editorDrawer').classList.remove('open');
  $('#editorDrawer').setAttribute('aria-hidden', 'true');
}

function setByPath(obj, path, val) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
  cur[keys[keys.length - 1]] = val;
}

function readFile(file, cb) {
  const r = new FileReader();
  r.onload = () => cb(r.result);
  r.readAsDataURL(file);
}

function renderTab(tab) {
  activeTab = tab;
  $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  const body = $('#editorBody');

  if (tab === 'profile') {
    body.innerHTML = `
      <div class="field"><label>Teks Besar Belakang</label><input data-path="brand.wordmark" value="${esc(state.brand.wordmark)}" /></div>
      <div class="field"><label>Sapaan Hero</label><input data-path="brand.greeting" value="${esc(state.brand.greeting)}" /></div>
      <div class="field"><label>Nama Besar Hero (Enter untuk 2 baris)</label><textarea data-path="brand.heroName" style="min-height:54px">${esc(state.brand.heroName)}</textarea></div>
      <div class="field"><label>Subjudul Merah</label><textarea data-path="brand.heroSubtitle" style="min-height:54px">${esc(state.brand.heroSubtitle)}</textarea></div>
      <div class="field"><label>Deskripsi Singkat Hero</label><textarea data-path="brand.heroDesc">${esc(state.brand.heroDesc)}</textarea></div>
      <div class="field"><label>Lokasi</label><input data-path="brand.location" value="${esc(state.brand.location)}" /></div>
      <div class="field"><label>Status Ketersediaan</label><input data-path="brand.availability" value="${esc(state.brand.availability)}" /></div>
      <div class="field"><label>Quote Kanan</label><input data-path="brand.quote" value="${esc(state.brand.quote)}" /></div>
      <div class="field"><label>Foto / Karakter Hero (PNG transparan disarankan)</label>
        <input data-path="brand.avatarImage" value="${esc(state.brand.avatarImage)}" />
        <label class="upload-btn">Upload Gambar Hero <input type="file" accept="image/*" hidden data-upload="brand.avatarImage" /></label>
      </div>
      <div class="ed-item">
        <div class="ed-item-head"><span>Statistik Kanan</span></div>
        ${(state.brand.stats || [])
          .map(
            (st, i) => `
          <div style="display:grid;grid-template-columns:80px 1fr;gap:8px">
            <input data-stat="${i}" data-f="num" value="${esc(st.num)}" />
            <input data-stat="${i}" data-f="label" value="${esc(st.label)}" />
          </div>`
          )
          .join('')}
      </div>
      <div class="field"><label>Foto Profil (Tentang)</label>
        <input data-path="intro.profilePhoto" value="${esc(state.intro.profilePhoto)}" />
        <label class="upload-btn">Upload Foto Profil <input type="file" accept="image/*" hidden data-upload="intro.profilePhoto" /></label>
      </div>
      <div class="field"><label>Bio Tentang</label><textarea data-path="intro.bio">${esc(state.intro.bio)}</textarea></div>
      <div class="field"><label>Email</label><input data-path="intro.contact.email" value="${esc(state.intro.contact.email)}" /></div>
      <div class="field"><label>Instagram</label><input data-path="intro.contact.instagram" value="${esc(state.intro.contact.instagram)}" /></div>
      <div class="field"><label>LinkedIn</label><input data-path="intro.contact.linkedin" value="${esc(state.intro.contact.linkedin)}" /></div>
    `;
  } else if (tab === 'experience') {
    body.innerHTML = `
      ${(state.intro.experience || [])
        .map(
          (ex, i) => `
        <div class="ed-item">
          <div class="ed-item-head"><span>Pengalaman ${i + 1}</span><button type="button" class="ed-del" data-del-exp="${i}">Hapus</button></div>
          <div class="field"><label>Posisi</label><input data-exp="${i}" data-f="role" value="${esc(ex.role)}" /></div>
          <div class="field"><label>Tempat</label><input data-exp="${i}" data-f="company" value="${esc(ex.company)}" /></div>
          <div class="field"><label>Periode</label><input data-exp="${i}" data-f="period" value="${esc(ex.period)}" /></div>
        </div>`
        )
        .join('')}
      <button type="button" class="ed-add" id="addExp">+ Tambah Pengalaman</button>
    `;
  } else if (tab === 'work') {
    body.innerHTML = `
      ${state.works
        .map(
          (w, i) => `
        <div class="ed-item">
          <div class="ed-item-head"><span>Karya ${i + 1}</span><button type="button" class="ed-del" data-del-work="${i}">Hapus</button></div>
          <div class="field"><label>Judul</label><input data-work="${i}" data-f="title" value="${esc(w.title)}" /></div>
          <div class="field"><label>Kategori</label><input data-work="${i}" data-f="category" value="${esc(w.category)}" /></div>
          <div class="field"><label>Tahun</label><input data-work="${i}" data-f="year" value="${esc(w.year)}" /></div>
          <div class="field"><label>Deskripsi</label><textarea data-work="${i}" data-f="description">${esc(w.description)}</textarea></div>
          <div class="field"><label>Gambar</label>
            <input data-work="${i}" data-f="image" value="${esc(w.image)}" />
            <label class="upload-btn">Upload Gambar <input type="file" accept="image/*" hidden data-upload-work="${i}" /></label>
          </div>
        </div>`
        )
        .join('')}
      <button type="button" class="ed-add" id="addWork">+ Tambah Karya</button>
    `;
  } else if (tab === 'typography') {
    body.innerHTML = `
      ${(state.typography || [])
        .map(
          (p, i) => `
        <div class="ed-item">
          <div class="ed-item-head"><span>Poster ${i + 1}</span></div>
          <div class="field"><label>Teks Atas</label><input data-typo="${i}" data-f="kicker" value="${esc(p.kicker)}" /></div>
          <div class="field"><label>Kata Utama</label><input data-typo="${i}" data-f="main" value="${esc(p.main)}" /></div>
          <div class="field"><label>Subteks</label><input data-typo="${i}" data-f="sub" value="${esc(p.sub)}" /></div>
          <div class="field"><label>Tema</label>
            <select data-typo="${i}" data-f="theme">
              <option value="cream" ${p.theme === 'cream' ? 'selected' : ''}>Cream</option>
              <option value="red" ${p.theme === 'red' ? 'selected' : ''}>Red</option>
              <option value="dark" ${p.theme === 'dark' ? 'selected' : ''}>Dark</option>
              <option value="amber" ${p.theme === 'amber' ? 'selected' : ''}>Amber</option>
              <option value="teal" ${p.theme === 'teal' ? 'selected' : ''}>Teal</option>
            </select>
          </div>
        </div>`
        )
        .join('')}
    `;
  } else {
    body.innerHTML = `
      <div class="ed-item">
        <p style="font-size:0.84rem;color:var(--ink-muted);line-height:1.6">
          Klik <strong>Export JSON</strong>, lalu ganti file <code>data/portfolio-data.json</code> di repository GitHub untuk menyimpan permanen bagi semua pengunjung.
        </p>
      </div>
      <label class="upload-btn" style="padding:11px">Import portfolio-data.json <input type="file" accept="application/json" hidden id="importJson" /></label>
      <div class="field"><label>JSON Saat Ini</label><textarea readonly style="min-height:220px;font-family:monospace;font-size:0.74rem">${esc(JSON.stringify(state, null, 2))}</textarea></div>
    `;
  }

  bindEditorEvents();
}

function bindEditorEvents() {
  const body = $('#editorBody');

  body.querySelectorAll('[data-path]').forEach((el) => {
    el.addEventListener('input', () => {
      setByPath(state, el.dataset.path, el.value);
      persist();
      renderAll();
    });
  });

  body.querySelectorAll('[data-stat]').forEach((el) => {
    el.addEventListener('input', () => {
      state.brand.stats[Number(el.dataset.stat)][el.dataset.f] = el.value;
      persist();
      renderAll();
    });
  });

  body.querySelectorAll('[data-upload]').forEach((el) => {
    el.onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      readFile(f, (url) => {
        setByPath(state, el.dataset.upload, url);
        persist();
        renderAll();
        renderTab(activeTab);
        showToast('Gambar diperbarui');
      });
    };
  });

  body.querySelectorAll('[data-exp]').forEach((el) => {
    el.oninput = () => {
      state.intro.experience[Number(el.dataset.exp)][el.dataset.f] = el.value;
      persist();
      renderAll();
    };
  });

  body.querySelectorAll('[data-del-exp]').forEach((b) => {
    b.onclick = () => {
      state.intro.experience.splice(Number(b.dataset.delExp), 1);
      persist();
      renderAll();
      renderTab('experience');
    };
  });

  const addExp = $('#addExp');
  if (addExp) {
    addExp.onclick = () => {
      state.intro.experience.unshift({ role: 'Posisi Baru', company: 'Perusahaan', period: '2026' });
      persist();
      renderAll();
      renderTab('experience');
    };
  }

  body.querySelectorAll('[data-work]').forEach((el) => {
    el.oninput = () => {
      state.works[Number(el.dataset.work)][el.dataset.f] = el.value;
      persist();
      renderAll();
    };
  });

  body.querySelectorAll('[data-upload-work]').forEach((el) => {
    el.onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      readFile(f, (url) => {
        state.works[Number(el.dataset.uploadWork)].image = url;
        persist();
        renderAll();
        renderTab('work');
        showToast('Gambar karya diperbarui');
      });
    };
  });

  body.querySelectorAll('[data-del-work]').forEach((b) => {
    b.onclick = () => {
      state.works.splice(Number(b.dataset.delWork), 1);
      persist();
      renderAll();
      renderTab('work');
    };
  });

  const addWork = $('#addWork');
  if (addWork) {
    addWork.onclick = () => {
      state.works.push({
        id: 'work-' + Date.now(),
        title: 'Karya Baru',
        category: 'Ilustrasi',
        year: '2026',
        description: 'Deskripsi singkat karya.',
        image: 'assets/merch-mockup.jpg'
      });
      persist();
      renderAll();
      renderTab('work');
    };
  }

  body.querySelectorAll('[data-typo]').forEach((el) => {
    const ev = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(ev, () => {
      state.typography[Number(el.dataset.typo)][el.dataset.f] = el.value;
      persist();
      renderAll();
    });
  });

  const imp = $('#importJson');
  if (imp) {
    imp.onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          state = JSON.parse(r.result);
          persist();
          renderAll();
          renderTab('export');
          showToast('JSON diimpor');
        } catch (_) {
          showToast('JSON tidak valid');
        }
      };
      r.readAsText(f);
    };
  }
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'portfolio-data.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('portfolio-data.json diunduh');
}

// ============================================
// INIT
// ============================================
(async function init() {
  await loadData();
  renderAll();

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
    { threshold: 0.1 }
  );
  $$('.reveal').forEach((el) => io.observe(el));

  const avatar = $('#heroAvatarWrap');
  if (avatar) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        avatar.style.transform = `translate3d(calc(-50% + ${x}px), 0, 0)`;
      },
      { passive: true }
    );
  }

  $('#openEditorNav').onclick = openEditor;
  $('#openEditorFab').onclick = openEditor;
  $('#closeEditorBtn').onclick = closeEditor;
  $('#editorBackdrop').onclick = closeEditor;

  $$('.tab-btn').forEach((b) => (b.onclick = () => renderTab(b.dataset.tab)));

  $('#downloadJsonBtn').onclick = downloadJson;
  $('#resetDataBtn').onclick = () => {
    if (!confirm('Reset ke data awal?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(baseData);
    renderAll();
    renderTab(activeTab);
    showToast('Direset ke default');
  };

  $('#lightboxClose').onclick = closeLightbox;
  $('#lightbox').onclick = (e) => e.target.id === 'lightbox' && closeLightbox();

  $('#copyEmailBtn').onclick = async () => {
    try {
      await navigator.clipboard.writeText(state.intro.contact.email);
      showToast('Email disalin');
    } catch (_) {
      showToast(state.intro.contact.email);
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeEditor();
    }
  });
})();
