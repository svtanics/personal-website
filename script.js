// Nav toggle
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Stagger reveal siblings
document.querySelectorAll('.pillars, .features, .skill-groups, .projects-grid, .hobby-grid, .contact-grid').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.08) + 's';
  });
});

// ---- Photo galleries per project/hobby ----
// Map card title -> array of photo paths (relative to site root).
// Add more entries here as photos are added.
const PROJECT_PHOTOS = {
  "Variable DC Power Supply (0–40 V)": ["assets/projects/Power Supply.jpg", "assets/projects/Power Supply Internals.jpg"],
  "MAE Design Competition Robot — \"Hot Potatoes\"": ["assets/projects/Robot.jpg", "assets/projects/Robot on Stage.jpg", "assets/projects/Soldering robot.jpg", "assets/projects/Comp Day.jpg"],
  "80-Ton Compressor Load Stand Refurbishment": ["assets/projects/80-ton-compressor-brazing.jpg", "assets/projects/80-ton-compressor-load-stand.jpg"],
  "Psychrometric Wind Tunnel — Coil Install & Testing": ["assets/projects/Psychrometric wind tunnel.jpg", "assets/projects/CIBS Wind Tunnel Team.jpg"],
  "Amazon Rural Delivery Station (50k sq ft)": ["assets/projects/Amazon warehouse exterior.webp", "assets/projects/Amazon warehouse floor.webp", "assets/projects/Amazon warehouse fans.webp", "assets/projects/Amazon RTUs.webp", "assets/projects/Amazon office ductwork.webp", "assets/projects/Conveyors Amazon.jpg"],
  "Ability Racer — Unreal Engine 5.8": ["assets/projects/Ability Racer .png"],
  "Fantasy League Sports App": ["assets/projects/Nexus Development (fantasy league app).png"],
  "Remote Temp & Humidity Sensing Station": ["assets/projects/ESP8266 Weather station.webp"],
  "Pumpkin Catapult": ["assets/projects/Catapult - Launch Day.jpg", "assets/projects/Catapult - Storage.jpg"],
  "Popsicle Stick & Hot Glue Bridge": ["assets/projects/Popsicle Stick Bridge.jpg"]
};

const HOBBY_PHOTOS = {
  // populate as hobby photos are added, e.g. "Aviation": ["assets/hobbies/aviation.jpg"]
};

// Attach gallery data to cards
function attachGallery(selector, photoMap) {
  document.querySelectorAll(selector).forEach(card => {
    const title = (card.querySelector('h4') || {}).textContent || '';
    const photos = photoMap[title];
    if (photos && photos.length) {
      card.dataset.photos = JSON.stringify(photos);
      card.dataset.title = title;
      card.classList.add('has-gallery');
    }
  });
}
attachGallery('.project', PROJECT_PHOTOS);
attachGallery('.hobby', HOBBY_PHOTOS);

// ---- Gallery modal ----
(function () {
  const modal = document.createElement('div');
  modal.className = 'gallery';
  modal.innerHTML = `
    <div class="gal-backdrop"></div>
    <div class="gal-panel">
      <button class="gal-close" aria-label="Close">×</button>
      <div class="gal-stage">
        <button class="gal-prev" aria-label="Previous">‹</button>
        <img class="gal-img" alt="">
        <button class="gal-next" aria-label="Next">›</button>
      </div>
      <div class="gal-caption"></div>
      <div class="gal-counter"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const img = modal.querySelector('.gal-img');
  const caption = modal.querySelector('.gal-caption');
  const counter = modal.querySelector('.gal-counter');
  const prevBtn = modal.querySelector('.gal-prev');
  const nextBtn = modal.querySelector('.gal-next');
  let photos = [];
  let idx = 0;

  function show(i) {
    idx = (i + photos.length) % photos.length;
    img.src = photos[idx];
    counter.textContent = photos.length > 1 ? (idx + 1) + ' / ' + photos.length : '';
    prevBtn.style.display = photos.length > 1 ? '' : 'none';
    nextBtn.style.display = photos.length > 1 ? '' : 'none';
  }
  function open(list, title) {
    photos = list;
    caption.textContent = title || '';
    show(0);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.remove('open');
    img.src = '';
    document.body.style.overflow = '';
  }

  modal.querySelector('.gal-backdrop').addEventListener('click', close);
  modal.querySelector('.gal-close').addEventListener('click', close);
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.project.has-gallery, .hobby.has-gallery');
    if (card) {
      e.preventDefault();
      try {
        open(JSON.parse(card.dataset.photos), card.dataset.title);
      } catch (err) {}
    }
  });
})();

// Legacy single-image lightbox (for images without a gallery)
(function () {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button class="lb-close" aria-label="Close">×</button><img alt="">';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  const closeBtn = lb.querySelector('.lb-close');
  function open(src) { lbImg.src = src; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { lb.classList.remove('open'); lbImg.src = ''; document.body.style.overflow = ''; }
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.project-thumb img, .hobby img');
    const card = e.target.closest('.project, .hobby');
    // only single-lightbox if the card has no gallery
    if (img && img.src && !(card && card.classList.contains('has-gallery'))) open(img.src);
  });
})();