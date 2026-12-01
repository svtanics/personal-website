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

// ---- Contact form modal ----
(function () {
  const openBtn = document.getElementById('openContact');
  if (!openBtn) return;

  const modal = document.createElement('div');
  modal.className = 'contact-modal';
  modal.innerHTML = `
    <div class="cm-backdrop"></div>
    <div class="cm-panel">
      <button class="cm-close" aria-label="Close">×</button>
      <h3>Send me a message</h3>
      <p class="cm-sub">I'll get back to you at the email you provide.</p>
      <form id="contactForm">
        <div class="cm-field">
          <label for="cf-name">Name *</label>
          <input id="cf-name" name="name" type="text" required maxlength="100" placeholder="Your name">
        </div>
        <div class="cm-field">
          <label for="cf-org">Organization</label>
          <input id="cf-org" name="organization" type="text" maxlength="100" placeholder="Company / school (optional)">
        </div>
        <div class="cm-field">
          <label for="cf-email">Return email *</label>
          <input id="cf-email" name="email" type="email" required maxlength="120" placeholder="you@example.com">
        </div>
        <div class="cm-field">
          <label for="cf-msg">Message * (max 500 chars)</label>
          <textarea id="cf-msg" name="message" required maxlength="500" placeholder="What's on your mind?"></textarea>
          <div class="cm-counter" id="cf-counter">0 / 500</div>
        </div>
        <div class="cm-actions">
          <button type="submit" class="cm-submit" id="cf-submit">Send</button>
          <span class="cm-status" id="cf-status"></span>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  const form = modal.querySelector('#contactForm');
  const msg = modal.querySelector('#cf-msg');
  const counter = modal.querySelector('#cf-counter');
  const status = modal.querySelector('#cf-status');
  const submit = modal.querySelector('#cf-submit');

  function open() { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { modal.classList.remove('open'); document.body.style.overflow = ''; }

  openBtn.addEventListener('click', open);
  modal.querySelector('.cm-backdrop').addEventListener('click', close);
  modal.querySelector('.cm-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

  msg.addEventListener('input', () => {
    const n = msg.value.length;
    counter.textContent = n + ' / 500';
    counter.classList.toggle('warn', n > 450);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'cm-status';
    submit.disabled = true;
    submit.textContent = 'Sending…';

    const data = {
      name: form.name.value.trim(),
      organization: form.organization.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
      _subject: 'New message from your website',
      _template: 'table'
    };

    try {
      const res = await fetch('https://formsubmit.co/ajax/Yizen4@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        status.textContent = "Sent! I'll reply soon.";
        status.className = 'cm-status ok';
        form.reset();
        counter.textContent = '0 / 500';
      } else {
        status.textContent = json.message || 'Something went wrong. Try again.';
        status.className = 'cm-status err';
      }
    } catch (err) {
      status.textContent = 'Network error. Try again.';
      status.className = 'cm-status err';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send';
    }
  });
})();

// ---- Live feeds (GitHub repos + activity) ----
(function () {
  const ghFeed = document.getElementById('gh-feed');
  const liFeed = document.getElementById('li-feed');
  if (!ghFeed && !liFeed) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function timeAgo(iso) {
    if (!iso) return '';
    const d = (Date.now() - new Date(iso).getTime()) / 1000;
    if (d < 3600) return Math.floor(d / 60) + 'm ago';
    if (d < 86400) return Math.floor(d / 3600) + 'h ago';
    if (d < 2592000) return Math.floor(d / 86400) + 'd ago';
    return Math.floor(d / 2592000) + 'mo ago';
  }

  // GitHub repos
  if (ghFeed) {
    fetch('https://api.github.com/users/svtanics/repos?sort=updated&per_page=8&type=owner')
      .then((r) => r.json())
      .then((repos) => {
        if (!Array.isArray(repos) || repos.length === 0) {
          ghFeed.innerHTML = '<div class="project"><div class="project-body"><p style="color:var(--text-muted);">No public repos found.</p></div></div>';
          return;
        }
        ghFeed.innerHTML = repos.map((repo) => {
          const lang = repo.language ? `<span class="project-tag">${esc(repo.language)}</span>` : '';
          const stars = repo.stargazers_count ? `<span class="project-tag">★ ${repo.stargazers_count}</span>` : '';
          const desc = repo.description ? esc(repo.description) : 'No description provided.';
          return `
            <a class="project reveal" href="${esc(repo.html_url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;">
              <div class="project-thumb" style="font-size:36px;">${lang ? '📦' : '📦'}</div>
              <div class="project-body">
                <h4>${esc(repo.name)}</h4>
                <p>${desc}</p>
                <div class="project-tags">${lang}${stars}<span class="project-tag">${timeAgo(repo.updated_at)}</span></div>
              </div>
            </a>`;
        }).join('');
        document.querySelectorAll('#gh-feed .reveal').forEach((el) => io.observe(el));
      })
      .catch(() => {
        ghFeed.innerHTML = '<div class="project"><div class="project-body"><p style="color:var(--accent-3);">Could not load GitHub repos (rate limit or network).</p></div></div>';
      });
  }

  // Activity feed (GitHub events + optional LinkedIn RSS)
  if (liFeed) {
    const items = [];
    const render = () => {
      if (items.length === 0) {
        liFeed.innerHTML = `
          <a class="feature reveal" href="https://www.linkedin.com/in/yizens/" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;">
            <div class="ficon">in</div>
            <div><h4>Follow on LinkedIn</h4><p>Live feed not configured yet. Click to view my profile and latest posts.</p></div>
          </a>
          <a class="feature reveal" href="https://github.com/svtanics" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;">
            <div class="ficon">GH</div>
            <div><h4>GitHub profile</h4><p>Browse all repositories and recent commits.</p></div>
          </a>`;
        document.querySelectorAll('#li-feed .reveal').forEach((el) => io.observe(el));
        return;
      }
      liFeed.innerHTML = items.slice(0, 8).map((it) => `
        <a class="feature reveal" href="${esc(it.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;">
          <div class="ficon">${esc(it.icon)}</div>
          <div><h4>${esc(it.title)}</h4><p>${esc(it.desc)}${it.time ? ' · ' + esc(it.time) : ''}</p></div>
        </a>`).join('');
      document.querySelectorAll('#li-feed .reveal').forEach((el) => io.observe(el));
    };

    // GitHub public events
    fetch('https://api.github.com/users/svtanics/events/public?per_page=10')
      .then((r) => r.json())
      .then((evs) => {
        if (Array.isArray(evs)) {
          evs.forEach((ev) => {
            // Only show commits, new repos, and being added as a contributor
            if (ev.type === 'CreateEvent' && !(ev.payload && ev.payload.ref_type === 'repository')) return;
            if (ev.type === 'MemberEvent' && !(ev.payload && ev.payload.action === 'added')) return;
            if (!['PushEvent', 'CreateEvent', 'MemberEvent'].includes(ev.type)) return;

            let title = ev.type;
            let desc = '';
            let icon = 'GH';
            if (ev.type === 'PushEvent') {
              const commits = (ev.payload && ev.payload.commits) || [];
              const msg = commits.length ? commits[commits.length - 1].message : 'pushed commits';
              title = 'Pushed to ' + (ev.repo && ev.repo.name || 'repo');
              desc = msg.split('\n')[0].slice(0, 90);
              icon = '↑';
            } else if (ev.type === 'CreateEvent') {
              title = 'Created ' + ((ev.payload && ev.payload.ref_type) || 'resource') + ' in ' + (ev.repo && ev.repo.name || 'repo');
              desc = (ev.payload && ev.payload.ref) || '';
              icon = '+';
            } else if (ev.type === 'WatchEvent') {
              title = 'Starred ' + (ev.repo && ev.repo.name || 'repo');
              desc = '';
              icon = '★';
            } else if (ev.type === 'ForkEvent') {
              title = 'Forked ' + (ev.repo && ev.repo.name || 'repo');
              desc = '';
              icon = '⑂';
            } else if (ev.type === 'MemberEvent') {
              title = 'Added as contributor to ' + (ev.repo && ev.repo.name || 'repo');
              desc = (ev.payload && ev.payload.member && ev.payload.member.login) ? 'member: ' + ev.payload.member.login : '';
              icon = '+';
            } else {
              title = ev.type.replace('Event', '') + ' · ' + (ev.repo && ev.repo.name || '');
              desc = '';
            }
            items.push({ title, desc, icon, url: 'https://github.com/' + (ev.repo && ev.repo.name || 'svtanics'), time: timeAgo(ev.created_at) });
          });
        }
        // LinkedIn RSS (optional)
        const liUrl = (typeof window !== 'undefined' && window.LINKEDIN_FEED_URL) ? window.LINKEDIN_FEED_URL : '';
        if (liUrl) {
          const proxy = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(liUrl);
          fetch(proxy).then((r) => r.json()).then((data) => {
            if (data && Array.isArray(data.items)) {
              data.items.slice(0, 5).forEach((it) => {
                items.unshift({ title: it.title, desc: (it.description || '').replace(/<[^>]+>/g, '').slice(0, 120), icon: 'in', url: it.link, time: timeAgo(it.pubDate) });
              });
            }
            render();
          }).catch(() => render());
        } else {
          render();
        }
      })
      .catch(() => {
        // still render linkedin fallback
        const liUrl = (typeof window !== 'undefined' && window.LINKEDIN_FEED_URL) ? window.LINKEDIN_FEED_URL : '';
        if (!liUrl) render();
      });
  }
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