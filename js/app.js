// ============================================
// FADJRI PORTFOLIO — RENDERER & LIVE EDITOR
// Loads data/portfolio-data.json + localStorage
// ============================================

const STORAGE_KEY = 'fadjri_portfolio_data_v1';

// Built-in fallback so opening index.html directly via file:// also works seamlessly
const DEFAULT_DATA = {
  brand: {
    wordmarkLeft: 'PORT',
    wordmarkRight: 'FOLIO',
    roleLeft: 'ILLUSTRATOR',
    roleRight: 'GRAPHIC DESIGNER',
    heroTagline: 'Visual storyteller yang mengubah ide menjadi karya grafis, ilustrasi, dan identitas brand yang hidup.',
    avatarImage: 'assets/hero-avatar.jpg',
    footerTitle: "Let's Create Something Cool.",
    footerSubtitle: 'Terbuka untuk freelance, kolaborasi ilustrasi, identitas visual, dan proyek kreatif lainnya.'
  },
  intro: {
    greeting: 'HELLO!',
    name: 'Fadjri',
    bio: 'Halo, aku seorang Graphic Designer dan Illustrator yang senang bereksperimen dengan tipografi, warna, dan storytelling visual. Aku percaya desain yang baik bukan hanya enak dipandang, tapi juga punya karakter dan terasa dekat.',
    profilePhoto: 'assets/profile-photo.jpg',
    location: 'Indonesia',
    contact: {
      phone: '+62 812-3456-7890',
      email: 'halo@fadjri.design',
      instagram: '@fadjri.design',
      linkedin: 'linkedin.com/in/fadjri'
    },
    education: [
      {
        school: 'Politeknik Negeri Jakarta',
        major: 'Desain Grafis',
        year: '2022 – Sekarang'
      }
    ],
    software: [
      { code: 'Ai', name: 'Illustrator', color: '#FF9A00' },
      { code: 'Ps', name: 'Photoshop', color: '#31A8FF' },
      { code: 'Id', name: 'InDesign', color: '#FF3366' },
      { code: 'Fi', name: 'Figma', color: '#A259FF' },
      { code: 'Ae', name: 'After Effects', color: '#9999FF' },
      { code: 'Pr', name: 'Premiere Pro', color: '#EA77FF' }
    ],
    experience: [
      {
        role: 'Graphic Designer Intern',
        company: 'Praktik Kerja Lapangan (PKL)',
        period: '2025',
        desc: 'Merancang feed media sosial, konten promosi digital, dan materi kampanye visual sesuai brand guideline.'
      },
      {
        role: 'Freelance Illustrator & Designer',
        company: 'Independent',
        period: '2023 – Sekarang',
        desc: 'Mengerjakan ilustrasi karakter, label kemasan UMKM, cover buku, dan identitas visual untuk klien lokal.'
      },
      {
        role: 'Project Based Learning',
        company: 'Kampus & Kolaborasi Tim',
        period: '2022 – 2024',
        desc: 'Membangun konsep merchandise kampus, brand profile book, serta proyek editorial lintas divisi.'
      }
    ]
  },
  contents: [
    { num: '01', title: 'Ilustrasi', target: '#illustration' },
    { num: '02', title: 'Tipografi', target: '#typography' },
    { num: '03', title: 'Cover Buku', target: '#book-cover' },
    { num: '04', title: 'Digital Imaging', target: '#digital-imaging' },
    { num: '05', title: 'Projek Lainnya', target: '#other-projects' }
  ],
  illustrations: {
    title: 'ILLUSTRATION',
    description: 'Kumpulan eksplorasi ilustrasi karakter dan editorial dengan palet warna kontras yang playful, dipadukan tekstur grain tipis agar terasa hangat dan organik.',
    items: [
      { title: 'Sunset Cyclist', category: 'Editorial Illustration', image: 'assets/illus-grid.jpg', year: '2025' },
      { title: 'Creative Ghost', category: 'Mascot & Character', image: 'assets/illus-character.jpg', year: '2025' },
      { title: 'Noir Rider', category: 'Vector Character', image: 'assets/vector-art.jpg', year: '2024' },
      { title: 'Brand Merch Art', category: 'Identity Visual', image: 'assets/merch-mockup.jpg', year: '2024' }
    ]
  },
  typography: {
    title: 'TIPOGRAFI',
    description: 'Eksperimen lettering ekspresif dan komposisi huruf yang memadukan kontras tegas, humor lokal, dan nuansa poster modern.',
    posters: [
      { kicker: 'SEKARANG', main: 'AJA!', sub: 'Jangan Besok', theme: 'cream' },
      { kicker: 'AWALI PAGI DENGAN', main: 'SARAPAN', sub: 'Bukan Beban Pikiran', theme: 'amber' },
      { kicker: 'Kopi &', main: 'OTAK', sub: 'Ide Mengalir Pelan', theme: 'dark' },
      { kicker: 'TERUS', main: 'MENYALA', sub: 'Abangkuuu 🔥', theme: 'teal' }
    ]
  },
  bookCover: {
    title: 'BOOK COVER',
    subtitle: 'Editorial & Layout Series',
    description: 'Perancangan seri sampul buku dengan pendekatan minimalis modern — fokus pada keseimbangan ruang kosong, hierarki tipografi, dan nuansa taktil matte.',
    image: '',
    tags: ['Editorial', 'Typography', 'Print Design']
  },
  digitalImaging: {
    title: 'DIGITAL IMAGING',
    subtitle: 'Photo Manipulation & Mood Lighting',
    description: 'Eksplorasi compositing dan color grading sinematik yang menggabungkan elemen fotografi menjadi narasi visual atmosferik dengan kontras bayangan dalam dan cahaya hangat.',
    image: 'assets/promo-design.jpg',
    tags: ['Photoshop', 'Color Grading', 'Compositing']
  },
  otherProjects: {
    title: 'OTHER PROJECTS',
    description: 'Berbagai proyek komersial dan akademik mulai dari desain merchandise, kemasan produk UMKM, feed media sosial, vector art, hingga konten promosi digital.',
    items: [
      {
        id: 'merch',
        category: 'Merchandise',
        title: 'Merchandise Kit',
        description: 'Konsep merchandise kampus dan brand dengan pendekatan visual bersih: tote bag, mug keramik, notebook, stiker pack, dan pin enamel.',
        image: 'assets/merch-mockup.jpg',
        tags: ['Branding', 'Packaging', 'Mockup']
      },
      {
        id: 'vector',
        category: 'Vector Art',
        title: 'Sleek Vector Series',
        description: 'Ilustrasi vektor bertema otomotif dan karakter urban dengan shading cel tegas dan palet gelap futuristik.',
        image: 'assets/vector-art.jpg',
        tags: ['Illustrator', 'Vector', 'Cel Shading']
      },
      {
        id: 'promo',
        category: 'Promotional Content',
        title: 'Gaming Gear Promo',
        description: 'Seri poster dan konten promosi produk gaming dengan pencahayaan dramatis merah-obsidian yang menonjolkan detail produk.',
        image: 'assets/promo-design.jpg',
        tags: ['Social Media', 'Ads', 'Art Direction']
      },
      {
        id: 'character',
        category: 'Character & Mascot',
        title: 'Editorial Mascot Pack',
        description: 'Pengembangan karakter maskot yang ekspresif dan ramah untuk kebutuhan brand storytelling, stiker digital, dan kampanye visual.',
        image: 'assets/illus-character.jpg',
        tags: ['Illustration', 'Mascot', 'Digital Art']
      }
    ],
    feedShowcase: {
      handle: '@fadjri.design',
      category: 'Feed Design',
      title: 'Instagram Feed & Internship',
      description: 'Pengembangan template grid Instagram yang konsisten, informatif, dan estetik untuk kebutuhan kampanye brand serta tugas magang.',
      posts: [
        { label: 'TIPS', color: '#1E3A4C' },
        { label: 'NEW', color: '#2D233B' },
        { label: 'Q&A', color: '#3A2C1D' },
        { label: 'REEL', color: '#1E2D24' },
        { label: 'INFO', color: '#2C1F26' },
        { label: 'PROMO', color: '#1A2536' }
      ]
    }
  }
};

let baseData = structuredClone(DEFAULT_DATA);
let state = structuredClone(DEFAULT_DATA);
let activeTab = 'profile';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist to localStorage:', err);
    showToast('Penyimpanan browser penuh — gunakan Export JSON');
  }
}

async function loadInitialData() {
  try {
    const res = await fetch('data/portfolio-data.json', { cache: 'no-store' });
    if (res.ok) {
      baseData = await res.json();
    }
  } catch (_) {
    // Fallback to DEFAULT_DATA when opened via file://
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      state = JSON.parse(saved);
    } else {
      state = structuredClone(baseData);
    }
  } catch (_) {
    state = structuredClone(baseData);
  }
}

function renderBookShowcaseMedia() {
  const container = document.querySelector('[data-lightbox-target="book"]');
  if (!container) return;

  if (state.bookCover.image) {
    container.innerHTML = `
      <img id="bookImage" src="${esc(state.bookCover.image)}" alt="Mockup cover buku" />
      <span class="media-badge">View Full</span>
    `;
  } else {
    container.innerHTML = `
      <div class="css-books-stage" aria-label="Seri sampul buku editorial">
        <div class="book-card book-1">
          <span class="b-tag">VOL. 01</span>
          <strong>THE ART<br/>OF QUIET<br/>TYPE</strong>
          <small>EDITORIAL EDITION</small>
        </div>
        <div class="book-card book-2">
          <span class="b-tag">MONO</span>
          <strong>VISUAL<br/>STORY<br/>NOTES</strong>
          <small>${esc(state.intro.name)}</small>
        </div>
        <div class="book-card book-3">
          <span class="b-tag">2025</span>
          <strong>RUANG<br/>WARNA<br/>&amp; IDE</strong>
          <small>DESIGN ARCHIVE</small>
        </div>
      </div>
      <span class="media-badge">Interactive 3D</span>
    `;
  }
}

function renderAll() {
  // Brand & Hero
  document.title = `${state.intro.name} — Portfolio ${state.brand.roleLeft} & ${state.brand.roleRight}`;
  $('#navBrandName').textContent = state.intro.name;
  $('#wmLeft').textContent = state.brand.wordmarkLeft;
  $('#wmRight').textContent = state.brand.wordmarkRight;
  $('#roleLeft').textContent = state.brand.roleLeft;
  $('#roleRight').textContent = state.brand.roleRight;
  $('#heroTagline').textContent = state.brand.heroTagline;
  $('#heroAvatar').src = state.brand.avatarImage;

  // Introduction
  $('#profilePhoto').src = state.intro.profilePhoto;
  $('#introGreeting').textContent = state.intro.greeting;
  $('#introBio').textContent = state.intro.bio;

  const c = state.intro.contact;
  $('#introContactList').innerHTML = `
    <li><span class="contact-label">Phone</span><span>${esc(c.phone)}</span></li>
    <li><span class="contact-label">Email</span><span>${esc(c.email)}</span></li>
    <li><span class="contact-label">Instagram</span><span>${esc(c.instagram)}</span></li>
    <li><span class="contact-label">LinkedIn</span><span>${esc(c.linkedin)}</span></li>
  `;

  $('#introEducation').innerHTML = state.intro.education
    .map(
      (e) => `
      <div class="edu-item">
        <strong>${esc(e.school)}</strong>
        <span>${esc(e.major)}</span>
        <span class="edu-year">${esc(e.year)}</span>
      </div>`
    )
    .join('');

  $('#introSoftware').innerHTML = state.intro.software
    .map(
      (s) => `
      <div class="sw-badge" title="${esc(s.name)}">
        <span class="sw-icon" style="background:${esc(s.color)}">${esc(s.code)}</span>
        <span class="sw-name">${esc(s.name)}</span>
      </div>`
    )
    .join('');

  $('#introExperience').innerHTML = state.intro.experience
    .map(
      (ex) => `
      <div class="timeline-item">
        <div class="tl-top">
          <strong>${esc(ex.role)}</strong>
          <span class="tl-period">${esc(ex.period)}</span>
        </div>
        <span class="tl-company">${esc(ex.company)}</span>
        <p>${esc(ex.desc)}</p>
      </div>`
    )
    .join('');

  // Table of Contents
  $('#tocGrid').innerHTML = state.contents
    .map(
      (item) => `
      <a class="toc-item" href="${esc(item.target)}">
        <span class="toc-num">${esc(item.num)}</span>
        <span class="toc-label">${esc(item.title)}</span>
      </a>`
    )
    .join('');

  // Illustrations
  $('#illusTitle').textContent = state.illustrations.title;
  $('#illusDesc').textContent = state.illustrations.description;
  $('#illusGrid').innerHTML = state.illustrations.items
    .map(
      (it, idx) => `
      <article class="illus-card" data-illus-idx="${idx}">
        <div class="illus-media">
          <img src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy" />
        </div>
        <div class="illus-caption">
          <div>
            <strong>${esc(it.title)}</strong>
            <span>${esc(it.category)}</span>
          </div>
          <span class="illus-year">${esc(it.year)}</span>
        </div>
      </article>`
    )
    .join('');

  // Typography
  $('#typoTitle').textContent = state.typography.title;
  $('#typoDesc').textContent = state.typography.description;
  $('#typoGrid').innerHTML = state.typography.posters
    .map(
      (p) => `
      <div class="typo-poster poster-${esc(p.theme)}">
        <span class="p-kicker">${esc(p.kicker)}</span>
        <strong class="p-main">${esc(p.main)}</strong>
        <span class="p-sub">${esc(p.sub)}</span>
      </div>`
    )
    .join('');

  // Book Cover
  $('#bookTitle').textContent = state.bookCover.title;
  $('#bookSubtitle').textContent = state.bookCover.subtitle;
  $('#bookDesc').textContent = state.bookCover.description;
  $('#bookTags').innerHTML = state.bookCover.tags
    .map((t) => `<span class="tag-pill">${esc(t)}</span>`)
    .join('');
  renderBookShowcaseMedia();

  // Digital Imaging
  $('#imagingTitle').textContent = state.digitalImaging.title;
  $('#imagingSubtitle').textContent = state.digitalImaging.subtitle;
  $('#imagingDesc').textContent = state.digitalImaging.description;
  $('#imagingImage').src = state.digitalImaging.image;
  $('#imagingTags').innerHTML = state.digitalImaging.tags
    .map((t) => `<span class="tag-pill">${esc(t)}</span>`)
    .join('');

  // Other Projects
  $('#otherTitle').textContent = state.otherProjects.title;
  $('#otherDesc').textContent = state.otherProjects.description;
  $('#otherProjectsGrid').innerHTML = state.otherProjects.items
    .map(
      (p, idx) => `
      <article class="project-card card" data-proj-idx="${idx}">
        <div class="project-thumb">
          <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />
        </div>
        <div class="project-content">
          <span class="project-cat">${esc(p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <div class="tag-row">
            ${(p.tags || []).map((t) => `<span class="tag-pill">${esc(t)}</span>`).join('')}
          </div>
        </div>
      </article>`
    )
    .join('');

  // Feed Showcase
  const fs = state.otherProjects.feedShowcase;
  $('#feedCategory').textContent = fs.category;
  $('#feedTitle').textContent = fs.title;
  $('#feedDesc').textContent = fs.description;
  $('#feedHandle').textContent = fs.handle;
  $('#phoneHandle').textContent = fs.handle;
  $('#phoneFeedGrid').innerHTML = fs.posts
    .map(
      (post) => `
      <div class="phone-post" style="background:${esc(post.color)}">${esc(post.label)}</div>`
    )
    .join('');

  // Footer
  $('#footerTitle').textContent = state.brand.footerTitle;
  $('#footerSubtitle').textContent = state.brand.footerSubtitle;
  $('#footerEmailLink').href = `mailto:${c.email}`;
  $('#footerCopyright').textContent = `© ${new Date().getFullYear()} ${state.intro.name}. All rights reserved.`;
  $('#footerLinks').innerHTML = `
    <a href="#top">Ke Atas</a>
    <a href="mailto:${esc(c.email)}">Email</a>
    <a href="#content">Karya</a>
  `;

  bindCardLightboxEvents();
}

// ============================================
// LIGHTBOX
// ============================================
function openLightbox(src, title, desc) {
  if (!src) return;
  $('#lightboxImg').src = src;
  $('#lightboxTitle').textContent = title || '';
  $('#lightboxDesc').textContent = desc || '';
  $('#lightbox').classList.add('open');
  $('#lightbox').setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  $('#lightbox').classList.remove('open');
  $('#lightbox').setAttribute('aria-hidden', 'true');
}

function bindCardLightboxEvents() {
  $$('.illus-card').forEach((card) => {
    card.onclick = () => {
      const it = state.illustrations.items[Number(card.dataset.illusIdx)];
      openLightbox(it.image, it.title, `${it.category} · ${it.year}`);
    };
  });

  $$('.project-card').forEach((card) => {
    card.onclick = () => {
      const p = state.otherProjects.items[Number(card.dataset.projIdx)];
      openLightbox(p.image, p.title, p.description);
    };
  });

  const bookEl = $('[data-lightbox-target="book"]');
  if (bookEl) {
    bookEl.onclick = () => {
      if (state.bookCover.image) {
        openLightbox(state.bookCover.image, state.bookCover.title, state.bookCover.description);
      }
    };
  }

  const imagingEl = $('[data-lightbox-target="imaging"]');
  if (imagingEl) {
    imagingEl.onclick = () => {
      openLightbox(state.digitalImaging.image, state.digitalImaging.title, state.digitalImaging.description);
    };
  }
}

// ============================================
// LIVE EDITOR DRAWER
// ============================================
function openEditor() {
  $('#editorBackdrop').classList.add('open');
  $('#editorDrawer').classList.add('open');
  $('#editorDrawer').setAttribute('aria-hidden', 'false');
  renderEditorTab(activeTab);
}

function closeEditor() {
  $('#editorBackdrop').classList.remove('open');
  $('#editorDrawer').classList.remove('open');
  $('#editorDrawer').setAttribute('aria-hidden', 'true');
}

function readImageAsDataURL(file, cb) {
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function renderEditorTab(tab) {
  activeTab = tab;
  $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  const body = $('#editorBody');

  if (tab === 'profile') {
    body.innerHTML = `
      <div class="field-group">
        <label>Nama</label>
        <input data-path="intro.name" value="${esc(state.intro.name)}" />
      </div>
      <div class="field-group">
        <label>Wordmark Kiri / Kanan</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <input data-path="brand.wordmarkLeft" value="${esc(state.brand.wordmarkLeft)}" />
          <input data-path="brand.wordmarkRight" value="${esc(state.brand.wordmarkRight)}" />
        </div>
      </div>
      <div class="field-group">
        <label>Role Kiri / Kanan</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <input data-path="brand.roleLeft" value="${esc(state.brand.roleLeft)}" />
          <input data-path="brand.roleRight" value="${esc(state.brand.roleRight)}" />
        </div>
      </div>
      <div class="field-group">
        <label>Tagline Hero</label>
        <textarea data-path="brand.heroTagline">${esc(state.brand.heroTagline)}</textarea>
      </div>
      <div class="field-group">
        <label>Foto Avatar Hero (URL / Upload)</label>
        <input data-path="brand.avatarImage" value="${esc(state.brand.avatarImage)}" />
        <label class="upload-label">Upload Gambar Baru <input type="file" accept="image/*" hidden data-upload="brand.avatarImage" /></label>
      </div>
      <div class="field-group">
        <label>Foto Profil Intro (URL / Upload)</label>
        <input data-path="intro.profilePhoto" value="${esc(state.intro.profilePhoto)}" />
        <label class="upload-label">Upload Foto Profil <input type="file" accept="image/*" hidden data-upload="intro.profilePhoto" /></label>
      </div>
      <div class="field-group">
        <label>Bio Singkat</label>
        <textarea data-path="intro.bio">${esc(state.intro.bio)}</textarea>
      </div>
      <div class="field-group">
        <label>Email</label>
        <input data-path="intro.contact.email" value="${esc(state.intro.contact.email)}" />
      </div>
      <div class="field-group">
        <label>Telepon / WhatsApp</label>
        <input data-path="intro.contact.phone" value="${esc(state.intro.contact.phone)}" />
      </div>
      <div class="field-group">
        <label>Instagram</label>
        <input data-path="intro.contact.instagram" value="${esc(state.intro.contact.instagram)}" />
      </div>
      <div class="field-group">
        <label>LinkedIn</label>
        <input data-path="intro.contact.linkedin" value="${esc(state.intro.contact.linkedin)}" />
      </div>
    `;
  } else if (tab === 'experience') {
    body.innerHTML = `
      ${state.intro.experience
        .map(
          (ex, i) => `
        <div class="editor-card">
          <div class="editor-card-head">
            <span>Pengalaman #${i + 1}</span>
            <button type="button" class="editor-remove-btn" data-remove-exp="${i}">Hapus</button>
          </div>
          <div class="field-group">
            <label>Posisi / Role</label>
            <input data-exp="${i}" data-field="role" value="${esc(ex.role)}" />
          </div>
          <div class="field-group">
            <label>Perusahaan / Instansi</label>
            <input data-exp="${i}" data-field="company" value="${esc(ex.company)}" />
          </div>
          <div class="field-group">
            <label>Periode</label>
            <input data-exp="${i}" data-field="period" value="${esc(ex.period)}" />
          </div>
          <div class="field-group">
            <label>Deskripsi</label>
            <textarea data-exp="${i}" data-field="desc">${esc(ex.desc)}</textarea>
          </div>
        </div>`
        )
        .join('')}
      <button type="button" class="editor-add-btn" id="addExpBtn">+ Tambah Pengalaman</button>
    `;
  } else if (tab === 'typography') {
    body.innerHTML = `
      ${state.typography.posters
        .map(
          (p, i) => `
        <div class="editor-card">
          <div class="editor-card-head">
            <span>Poster Tipografi #${i + 1}</span>
          </div>
          <div class="field-group">
            <label>Teks Atas (Kicker)</label>
            <input data-typo="${i}" data-field="kicker" value="${esc(p.kicker)}" />
          </div>
          <div class="field-group">
            <label>Kata Utama (Besar)</label>
            <input data-typo="${i}" data-field="main" value="${esc(p.main)}" />
          </div>
          <div class="field-group">
            <label>Teks Bawah (Sub)</label>
            <input data-typo="${i}" data-field="sub" value="${esc(p.sub)}" />
          </div>
          <div class="field-group">
            <label>Warna Tema Poster</label>
            <select data-typo="${i}" data-field="theme">
              <option value="cream" ${p.theme === 'cream' ? 'selected' : ''}>Cream</option>
              <option value="amber" ${p.theme === 'amber' ? 'selected' : ''}>Amber</option>
              <option value="dark" ${p.theme === 'dark' ? 'selected' : ''}>Dark</option>
              <option value="teal" ${p.theme === 'teal' ? 'selected' : ''}>Teal</option>
            </select>
          </div>
        </div>`
        )
        .join('')}
    `;
  } else if (tab === 'projects') {
    body.innerHTML = `
      <div class="editor-card">
        <div class="editor-card-head"><span>Cover Buku</span></div>
        <div class="field-group">
          <label>Judul</label>
          <input data-path="bookCover.title" value="${esc(state.bookCover.title)}" />
        </div>
        <div class="field-group">
          <label>Deskripsi</label>
          <textarea data-path="bookCover.description">${esc(state.bookCover.description)}</textarea>
        </div>
        <div class="field-group">
          <label>Upload Gambar Cover Buku (kosongkan untuk 3D CSS)</label>
          <input data-path="bookCover.image" value="${esc(state.bookCover.image)}" placeholder="assets/book-cover.jpg" />
          <label class="upload-label">Upload Gambar <input type="file" accept="image/*" hidden data-upload="bookCover.image" /></label>
        </div>
      </div>

      ${state.otherProjects.items
        .map(
          (p, i) => `
        <div class="editor-card">
          <div class="editor-card-head">
            <span>Projek #${i + 1}</span>
            <button type="button" class="editor-remove-btn" data-remove-proj="${i}">Hapus</button>
          </div>
          <div class="field-group">
            <label>Kategori</label>
            <input data-proj="${i}" data-field="category" value="${esc(p.category)}" />
          </div>
          <div class="field-group">
            <label>Judul</label>
            <input data-proj="${i}" data-field="title" value="${esc(p.title)}" />
          </div>
          <div class="field-group">
            <label>Deskripsi</label>
            <textarea data-proj="${i}" data-field="description">${esc(p.description)}</textarea>
          </div>
          <div class="field-group">
            <label>Gambar</label>
            <input data-proj="${i}" data-field="image" value="${esc(p.image)}" />
            <label class="upload-label">Upload Gambar <input type="file" accept="image/*" hidden data-upload-proj="${i}" /></label>
          </div>
        </div>`
        )
        .join('')}
      <button type="button" class="editor-add-btn" id="addProjBtn">+ Tambah Projek Baru</button>
    `;
  } else if (tab === 'export') {
    body.innerHTML = `
      <div class="editor-card">
        <div class="editor-card-head"><span>Cara Simpan Permanen ke GitHub</span></div>
        <p style="font-size:0.84rem;color:var(--text-muted);line-height:1.6">
          Editanmu otomatis tersimpan di browser ini. Supaya perubahan tampil untuk semua pengunjung di GitHub Pages:
          <br/>1. Klik <strong>Export JSON</strong> di bawah.
          <br/>2. Ganti file <code>data/portfolio-data.json</code> di repo dengan file hasil download.
          <br/>3. Commit &amp; push ke GitHub!
        </p>
      </div>
      <div class="field-group">
        <label>Import File JSON</label>
        <label class="upload-label" style="justify-content:center;padding:12px">
          Pilih File portfolio-data.json
          <input type="file" accept="application/json" hidden id="importJsonInput" />
        </label>
      </div>
      <div class="field-group">
        <label>Pratinjau JSON Saat Ini</label>
        <textarea readonly style="min-height:220px;font-family:monospace;font-size:0.74rem">${esc(JSON.stringify(state, null, 2))}</textarea>
      </div>
    `;
  }

  bindEditorInputs();
}

function setByPath(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function bindEditorInputs() {
  const body = $('#editorBody');

  body.querySelectorAll('[data-path]').forEach((el) => {
    el.addEventListener('input', () => {
      setByPath(state, el.dataset.path, el.value);
      persistState();
      renderAll();
    });
  });

  body.querySelectorAll('[data-upload]').forEach((el) => {
    el.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readImageAsDataURL(file, (url) => {
        setByPath(state, el.dataset.upload, url);
        persistState();
        renderAll();
        renderEditorTab(activeTab);
        showToast('Gambar berhasil diperbarui!');
      });
    });
  });

  body.querySelectorAll('[data-exp]').forEach((el) => {
    el.addEventListener('input', () => {
      state.intro.experience[Number(el.dataset.exp)][el.dataset.field] = el.value;
      persistState();
      renderAll();
    });
  });

  body.querySelectorAll('[data-remove-exp]').forEach((btn) => {
    btn.onclick = () => {
      state.intro.experience.splice(Number(btn.dataset.removeExp), 1);
      persistState();
      renderAll();
      renderEditorTab('experience');
    };
  });

  const addExpBtn = $('#addExpBtn');
  if (addExpBtn) {
    addExpBtn.onclick = () => {
      state.intro.experience.unshift({
        role: 'Posisi Baru',
        company: 'Nama Perusahaan / Studio',
        period: '2026',
        desc: 'Jelaskan singkat kontribusi dan karya yang dibuat.'
      });
      persistState();
      renderAll();
      renderEditorTab('experience');
    };
  }

  body.querySelectorAll('[data-typo]').forEach((el) => {
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      state.typography.posters[Number(el.dataset.typo)][el.dataset.field] = el.value;
      persistState();
      renderAll();
    });
  });

  body.querySelectorAll('[data-proj]').forEach((el) => {
    el.addEventListener('input', () => {
      state.otherProjects.items[Number(el.dataset.proj)][el.dataset.field] = el.value;
      persistState();
      renderAll();
    });
  });

  body.querySelectorAll('[data-upload-proj]').forEach((el) => {
    el.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readImageAsDataURL(file, (url) => {
        state.otherProjects.items[Number(el.dataset.uploadProj)].image = url;
        persistState();
        renderAll();
        renderEditorTab('projects');
        showToast('Gambar projek diperbarui!');
      });
    });
  });

  body.querySelectorAll('[data-remove-proj]').forEach((btn) => {
    btn.onclick = () => {
      state.otherProjects.items.splice(Number(btn.dataset.removeProj), 1);
      persistState();
      renderAll();
      renderEditorTab('projects');
    };
  });

  const addProjBtn = $('#addProjBtn');
  if (addProjBtn) {
    addProjBtn.onclick = () => {
      state.otherProjects.items.push({
        id: 'proj-' + Date.now(),
        category: 'Desain Grafis',
        title: 'Projek Baru',
        description: 'Ceritakan singkat konsep, proses, dan hasil proyek ini.',
        image: 'assets/merch-mockup.jpg',
        tags: ['Design']
      });
      persistState();
      renderAll();
      renderEditorTab('projects');
    };
  }

  const importInput = $('#importJsonInput');
  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = JSON.parse(reader.result);
          persistState();
          renderAll();
          renderEditorTab('export');
          showToast('Data JSON berhasil diimpor!');
        } catch (_) {
          showToast('Format file JSON tidak valid');
        }
      };
      reader.readAsText(file);
    });
  }
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'portfolio-data.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('portfolio-data.json berhasil diunduh!');
}

// ============================================
// SCROLL REVEAL & SUBTLE HERO PARALLAX
// ============================================
function initAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  $$('.reveal').forEach((el) => observer.observe(el));

  const heroStage = $('.hero-stage');
  const avatarWrap = $('#heroAvatarWrap');
  if (heroStage && avatarWrap) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 8;
        avatarWrap.style.marginLeft = `${x}px`;
        avatarWrap.style.marginTop = `${y}px`;
      },
      { passive: true }
    );
  }
}

// ============================================
// INIT
// ============================================
(async function init() {
  await loadInitialData();
  renderAll();
  initAnimations();

  $('#openEditorNav').onclick = openEditor;
  $('#openEditorFab').onclick = openEditor;
  $('#closeEditorBtn').onclick = closeEditor;
  $('#editorBackdrop').onclick = closeEditor;

  $$('.tab-btn').forEach((btn) => {
    btn.onclick = () => renderEditorTab(btn.dataset.tab);
  });

  $('#downloadJsonBtn').onclick = downloadJson;
  $('#resetDataBtn').onclick = () => {
    if (!confirm('Reset semua perubahan ke data default?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(baseData);
    renderAll();
    renderEditorTab(activeTab);
    showToast('Konten dikembalikan ke default');
  };

  $('#lightboxClose').onclick = closeLightbox;
  $('#lightbox').onclick = (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  };

  $('#copyEmailBtn').onclick = async () => {
    try {
      await navigator.clipboard.writeText(state.intro.contact.email);
      showToast('Email disalin: ' + state.intro.contact.email);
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
