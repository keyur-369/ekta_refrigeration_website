const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Lucide icons ---------- */
lucide.createIcons();

/* ---------- Loader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 500);
});

/* ---------- Frost particles ---------- */
const frostField = document.getElementById('frostField');
if (frostField) {
  for (let i = 0; i < 26; i++) {
    const o = document.createElement('div');
    o.className = 'frost-orb';
    const s = Math.random() * 5 + 2;
    o.style.width = s + 'px'; o.style.height = s + 'px';
    o.style.left = Math.random() * 100 + '%';
    o.style.top = Math.random() * 100 + '%';
    o.style.animation = `float-y ${6 + Math.random() * 8}s ease-in-out infinite`;
    o.style.animationDelay = (Math.random() * 5) + 's';
    frostField.appendChild(o);
  }
}

/* ---------- Scroll progress + navbar state ---------- */
const nav = document.getElementById('navbar');
const progress = document.getElementById('scroll-progress');
const scrollTopBtn = document.getElementById('scrollTop');
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const currentScrollY = window.scrollY;
  const scrolled = (currentScrollY) / (h.scrollHeight - h.clientHeight) * 100;
  if (progress) progress.style.width = scrolled + '%';
  
  // Always show the navbar when scrolled down slightly
  if (nav) nav.classList.toggle('scrolled', currentScrollY > 10);
  
  if (scrollTopBtn) scrollTopBtn.classList.toggle('show', currentScrollY > 500);
  lastScrollY = currentScrollY;
});
if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Mobile menu ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ---------- Dark mode ---------- */
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.innerHTML = isDark ? '<i data-lucide="sun" style="width:18px;height:18px;"></i>' : '<i data-lucide="moon" style="width:18px;height:18px;"></i>';
    lucide.createIcons();
  });
}

/* ---------- Ripple buttons ---------- */
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = this.getBoundingClientRect();
    r.style.left = (e.clientX - rect.left) + 'px';
    r.style.top = (e.clientY - rect.top) + 'px';
    this.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });
});

/* ---------- Animated counters ---------- */
const counters = document.querySelectorAll('.counter');
let countersRun = false;
function runCounters() {
  if (countersRun) return; countersRun = true;
  counters.forEach(c => {
    const target = +c.dataset.target;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      c.textContent = cur;
    }, 24);
  });
}

/* ---------- Product data ---------- */
const products = [
  { image: 'products/ac', name: 'Air Conditioners', desc: 'Split & window ACs for every room size.' },
  { image: 'products/prod_water_cooler', name: 'Water Coolers', desc: 'Fast-cooling coolers for home & shop.' },
  { image: 'products/prod_freezer', name: 'Deep Freezers', desc: 'Reliable storage for home & business.' },
  { image: 'products/prod_microwave', name: 'Microwave Ovens', desc: 'Solo, grill & convection models.' },
  { image: 'products/prod_fan', name: 'Fans', desc: 'Ceiling, table & pedestal fans.' },
  { image: 'products/prod_water_heater', name: 'Water Heaters', desc: 'Instant & storage geysers.' },
  { image: 'products/prod_mixer', name: 'Mixer Grinders', desc: 'Powerful motors, durable jars.' },
  { image: 'products/prod_electrical', name: 'Electrical Accessories', desc: 'Switches, wiring & fittings.' },
  { image: 'products/prod_home', name: 'Home Appliances', desc: 'Everyday appliances for daily ease.' },
  { image: 'products/prod_new_arrival', name: 'New Arrivals', desc: 'The latest models, always in stock.' }
];
const prodGrid = document.getElementById('prodGrid');
if (prodGrid) {
  products.forEach(p => {
    prodGrid.insertAdjacentHTML('beforeend', `
    <div class="prod-card" data-reveal>
      <div class="p-img"><img src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;"></div>
      <div class="glow"></div>
      <div class="p-tag">Category</div>
      <div class="p-body"><h4>${p.name}</h4><p>${p.desc}</p></div>
    </div>`);
  });
}

/* ---------- Brands ---------- */
const brandTrack = document.getElementById('brandTrack');
if (brandTrack) {
  const brands = ['Samsung', 'LG', 'Whirlpool', 'Godrej', 'Voltas', 'Haier', 'RR Kabel', 'Polycab', 'Finolex', 'Havells', 'GM Modular', 'Anchor', 'Crompton', 'Syska', 'Halonix', 'Surya', 'Wipro', 'Bajaj', 'Orpat', 'Usha', 'Khaitan', 'V-Guard', 'Luminous'];
  [...brands, ...brands].forEach(b => {
    brandTrack.insertAdjacentHTML('beforeend', `<div class="brand-pill"><span class="dot"></span>${b}</div>`);
  });
}

/* ---------- Why choose us ---------- */
const whyItems = [
  { icon: 'badge-check', title: 'Genuine Products', desc: '100% authentic products from authorized brand partners.' },
  { icon: 'indian-rupee', title: 'Best Prices', desc: 'Competitive, fair pricing across our entire range.' },
  { icon: 'shield', title: 'Trusted Store', desc: 'A name Navsari families have relied on for years.' },
  { icon: 'lightbulb', title: 'Expert Guidance', desc: 'Honest advice to help you pick the right appliance.' },
  { icon: 'zap', title: 'Quick Support', desc: 'Fast responses whenever you need help or service.' },
  { icon: 'hammer', title: 'Installation Assistance', desc: 'Support to get your new appliance up and running.' },
  { icon: 'file-check', title: 'Warranty Support', desc: 'We help you claim and manage manufacturer warranties.' },
  { icon: 'heart-handshake', title: 'Customer Satisfaction', desc: 'Your happiness with every purchase is our priority.' }
];
const whyGrid = document.getElementById('whyGrid');
if (whyGrid) {
  whyItems.forEach(w => {
    whyGrid.insertAdjacentHTML('beforeend', `
    <div class="why-card" data-reveal>
      <div class="w-ico"><i data-lucide="${w.icon}" style="width:24px;height:24px;"></i></div>
      <h4>${w.title}</h4>
      <p>${w.desc}</p>
    </div>`);
  });
}


/* ---------- Gallery ---------- */
const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  const galleryData = [
    { src: 'products/1.jpeg', title: 'Inside the store' },
    { src: 'products/2.jpeg', title: 'Inside the store' },
    { src: 'products/3.jpeg', title: 'Inside the store' },
    { src: 'products/5.jpeg', title: 'Inside the store' },
    { src: 'products/6.jpeg', title: 'Inside the store' },
    { src: 'products/7.jpeg', title: 'Inside the store' },
    { src: 'products/8.jpeg', title: 'Inside the store' },
    { src: 'products/a.jpg', title: 'Inside the store' }
  ];
  galleryData.forEach((item) => {
    galleryGrid.insertAdjacentHTML('beforeend', `
      <div class="g-item" data-reveal>
        <img src="${item.src}" alt="${item.title}" style="width: 100%; height: 100%; object-fit: cover;">
        <div class="g-overlay">${item.title}</div>
      </div>`);
  });
  galleryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.g-item');
    if (item) {
      const imgSrc = item.querySelector('img').src;
      const lbImg = document.getElementById('lbImg');
      if (lbImg) {
        lbImg.src = imgSrc;
        document.getElementById('lightbox').classList.add('show');
      }
    }
  });
}
const lbClose = document.getElementById('lbClose');
if (lbClose) lbClose.addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('lightbox').classList.remove('show'); });
const lightbox = document.getElementById('lightbox');
if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === this) this.classList.remove('show'); });

/* re-render icons after dynamic inserts */
lucide.createIcons();

/* ---------- GSAP scroll reveals ---------- */
gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
    delay: (i % 4) * 0.06,
    scrollTrigger: { trigger: el, start: 'top 88%', once: true, onEnter: () => runCounters() }
  });
});
ScrollTrigger.create({ trigger: '#hero', start: 'bottom 90%', onEnter: runCounters });

/* mouse parallax on hero visual */
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  document.getElementById('hero').addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    heroVisual.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* ---------- Contact Form AJAX ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent standard redirect
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    
    const formData = new FormData(this);
    // Send to the FormSubmit AJAX endpoint
    fetch('https://formsubmit.co/ajax/keyurmistry335@gmail.com', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      // Hide the form fields and show the success message in the same card
      document.getElementById('formFields').style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
      lucide.createIcons(); // Re-render the checkmark icon
    })
    .catch(error => {
      btn.textContent = 'Error! Try again.';
      btn.disabled = false;
    });
  });
}
