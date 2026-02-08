// Navigation component
function renderNav(activePage) {
  const pages = [
    { name: 'Home', href: 'index.html', id: 'home' },
    { name: 'Robotics', href: 'robotics.html', id: 'robotics' },
    { name: 'Services', href: 'services.html', id: 'services' },
    { name: 'Products', href: 'products.html', id: 'products' },
    { name: 'About', href: 'about.html', id: 'about' },
    { name: 'Contact', href: 'contact.html', id: 'contact' },
  ];

  const nav = document.getElementById('navbar');
  nav.innerHTML = `
    <nav id="main-nav" class="fixed top-0 w-full z-50 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-3">
          <img src="Adept-Logo.png" alt="Adept Technology" class="h-10 w-auto">
        </a>
        <div class="hidden lg:flex items-center gap-8">
          ${pages.map(p => `<a href="${p.href}" class="nav-link text-sm font-medium ${activePage === p.id ? 'text-white active' : 'text-slate-400 hover:text-white'} transition-colors">${p.name}</a>`).join('')}
        </div>
        <div class="hidden lg:block">
          <a href="contact.html" class="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/25 active:scale-[0.98]">
            Get a Quote
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </a>
        </div>
        <button id="mobile-toggle" class="lg:hidden text-white p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
      <!-- Mobile menu -->
      <div id="mobile-menu" class="mobile-menu fixed top-0 right-0 w-72 h-full bg-slate-900/95 backdrop-blur-xl z-50 p-8 lg:hidden">
        <button id="mobile-close" class="absolute top-4 right-4 text-white p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <div class="mt-12 flex flex-col gap-6">
          ${pages.map(p => `<a href="${p.href}" class="text-lg font-medium ${activePage === p.id ? 'text-red-500' : 'text-slate-300 hover:text-white'} transition-colors">${p.name}</a>`).join('')}
          <a href="contact.html" class="mt-4 text-center bg-red-600 text-white font-semibold px-6 py-3 rounded-lg">Get a Quote</a>
        </div>
      </div>
      <div id="mobile-overlay" class="fixed inset-0 bg-black/50 z-40 hidden lg:hidden"></div>
    </nav>
  `;

  // Scroll behavior
  const mainNav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainNav.classList.add('bg-slate-900/90', 'backdrop-blur-xl', 'shadow-lg', 'shadow-black/20');
      mainNav.querySelector('div').classList.remove('py-4');
      mainNav.querySelector('div').classList.add('py-3');
    } else {
      mainNav.classList.remove('bg-slate-900/90', 'backdrop-blur-xl', 'shadow-lg', 'shadow-black/20');
      mainNav.querySelector('div').classList.remove('py-3');
      mainNav.querySelector('div').classList.add('py-4');
    }
  });

  // Mobile menu toggle
  document.getElementById('mobile-toggle').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('open');
    document.getElementById('mobile-overlay').classList.remove('hidden');
  });
  const closeMenu = () => {
    document.getElementById('mobile-menu').classList.remove('open');
    document.getElementById('mobile-overlay').classList.add('hidden');
  };
  document.getElementById('mobile-close').addEventListener('click', closeMenu);
  document.getElementById('mobile-overlay').addEventListener('click', closeMenu);
}

// Footer component
function renderFooter() {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <footer class="bg-slate-950 border-t border-slate-800">
      <!-- Main footer -->
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <img src="Adept-Logo.png" alt="Adept Technology" class="h-12 w-auto mb-4">
            <p class="text-slate-400 text-sm leading-relaxed">Your right partner for the future. Pioneer in electricity, automation and robotics since 2018.</p>
            <div class="flex gap-4 mt-6">
              <a href="https://ma.linkedin.com/company/adept-technology20" target="_blank" class="w-10 h-10 rounded-lg bg-slate-800 hover:bg-red-600 flex items-center justify-center transition-colors">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
          <!-- Quick Links -->
          <div>
            <h3 class="text-white font-semibold mb-4">Quick Links</h3>
            <ul class="space-y-3">
              <li><a href="robotics.html" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Robotics Solutions</a></li>
              <li><a href="services.html" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Our Services</a></li>
              <li><a href="products.html" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Products Catalog</a></li>
              <li><a href="about.html" class="text-slate-400 hover:text-red-500 text-sm transition-colors">About Us</a></li>
              <li><a href="contact.html" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Contact</a></li>
            </ul>
          </div>
          <!-- Solutions -->
          <div>
            <h3 class="text-white font-semibold mb-4">Solutions</h3>
            <ul class="space-y-3">
              <li><a href="robotics.html#amr" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Autonomous Mobile Robots</a></li>
              <li><a href="robotics.html#agv" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Automated Guided Vehicles</a></li>
              <li><a href="services.html#plc" class="text-slate-400 hover:text-red-500 text-sm transition-colors">PLC Solutions</a></li>
              <li><a href="services.html#drives" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Drive Systems</a></li>
              <li><a href="services.html#electrical" class="text-slate-400 hover:text-red-500 text-sm transition-colors">Electrical Engineering</a></li>
            </ul>
          </div>
          <!-- Contact -->
          <div>
            <h3 class="text-white font-semibold mb-4">Contact Us</h3>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span class="text-slate-400 text-sm">10 Rue Liberté, 3ème étage, Appt 05, Casablanca, Morocco</span>
              </li>
              <li class="flex items-center gap-3">
                <svg class="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <a href="mailto:contact@adept-technology.ma" class="text-slate-400 hover:text-red-500 text-sm transition-colors">contact@adept-technology.ma</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <!-- Bottom bar -->
      <div class="border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-slate-500 text-sm">© 2024 Adept Technology Morocco. All rights reserved.</p>
          <p class="text-slate-600 text-xs">Designed with precision.</p>
        </div>
      </div>
    </footer>
  `;
}

// Intersection Observer for scroll animations
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up, .slide-left, .slide-right').forEach(el => observer.observe(el));
}

// Initialize on DOM ready
function initPage(activePage) {
  renderNav(activePage);
  renderFooter();
  initAnimations();
}
