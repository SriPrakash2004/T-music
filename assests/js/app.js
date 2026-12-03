(function () {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function pageUrl(page) { return `${TMUSIC_SITE_ROOT}${page === "home" ? "index.html" : `pages/${page}.html`}`; }
  function serviceUrl(service) { return `${pageUrl("service-details")}?service=${service.id}`; }
  function whatsappUrl(text) { return `https://wa.me/${TMUSIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`; }

  function header() {
    const active = document.body.dataset.page;
    const links = [
      ["home", "Home"], ["services", "Our Services"], ["work", "Our Work"], ["about", "About Us"], ["contact", "Contact"]
    ];
    $("#site-header").innerHTML = `<header class="site-header"><div class="container nav"><a class="brand" href="${pageUrl("home")}" aria-label="T Music home"><img class="brand__logo" src="${TMUSIC_IMAGES}logo.png" alt="T Music logo" /></a><button class="nav-toggle" aria-label="Open navigation" aria-expanded="false"><i></i><i></i></button><nav class="nav-links">${links.map(([key, text]) => `<a class="${active === key ? "is-active" : ""}" href="${pageUrl(key)}">${text}</a>`).join("")}</nav><a class="nav-cta" href="${pageUrl("contact")}#contact-form"><i class="fa-brands fa-whatsapp"></i> Enquire now <b><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></b></a></div></header>`;
    const toggle = $(".nav-toggle");
    toggle?.addEventListener("click", () => { const open = $(".nav-links").classList.toggle("is-open"); toggle.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", open); });
  }

  function footer() {
    $("#site-footer").innerHTML = `<footer class="site-footer"><div class="container footer-top"><a class="brand" href="${pageUrl("home")}" aria-label="T Music home"><img class="brand__logo" src="${TMUSIC_IMAGES}logo.png" alt="T Music logo" /></a><p>Creative advertising and print solutions that keep your brand visible.</p><a class="footer-whatsapp" href="${whatsappUrl("Hello T Music! I would like to know more about your services.")}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp <span><i class="fa-solid fa-arrow-up-right-from-square"></i></span></a></div><div class="container footer-bottom"><span>© <span id="year"></span> T Music. All rights reserved.</span><div><a href="${pageUrl("services")}">Services</a><a href="${pageUrl("work")}">Work</a><a href="${pageUrl("contact")}">Contact</a></div></div></footer><a class="whatsapp-float" href="${whatsappUrl("Hello T Music! I would like to enquire about your services.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span><i class="fa-brands fa-whatsapp"></i></span><i>Let’s chat</i></a>`;
    $("#year").textContent = new Date().getFullYear();
  }

  function serviceCard(service) { return `<article class="service-card"><div class="service-card__icon"><i class="${service.icon}" aria-hidden="true"></i></div><p>0${SERVICES.indexOf(service) + 1}</p><h3>${service.name}</h3><p class="service-card__copy">${service.short}</p><a href="${serviceUrl(service)}">View details <span><i class="fa-solid fa-arrow-up-right-from-square"></i></span></a></article>`; }

  function renderHome() {
    const quick = $("#quick-services");
    if (quick) quick.innerHTML = SERVICES.map(service => `<a href="${serviceUrl(service)}"><span><i class="${service.icon}" aria-hidden="true"></i></span>${service.name}</a>`).join("");
    const homeServices = $("#home-services");
    if (homeServices) homeServices.innerHTML = SERVICES.map(serviceCard).join("");
    const mosaic = $("#work-mosaic");
    if (mosaic) mosaic.innerHTML = PROJECTS.slice(0, 5).map((project, index) => `<a class="mosaic-card mosaic-card--${index + 1}" href="${pageUrl("work")}"><img src="${project.image}" alt="${project.title}" /><span><small>${project.type}</small><b>${project.title}</b></span></a>`).join("");
  }

  function renderServices() {
    const grid = $("#service-name-grid");
    if (grid) grid.innerHTML = SERVICES.map((service, index) => `<a class="service-image-card reveal" href="${serviceUrl(service)}"><img src="${service.image}" alt="${service.name}" loading="lazy" /><div class="service-image-card__overlay"></div><div class="service-image-card__content"><span>0${index + 1}</span><i class="${service.icon}" aria-hidden="true"></i><h2>${service.name}</h2><b>View details <i class="fa-solid fa-arrow-up-right-from-square"></i></b></div></a>`).join("");
  }

  function renderDetail() {
    const root = $("#service-detail");
    if (!root) return;
    const key = new URLSearchParams(location.search).get("service");
    const service = SERVICES.find(item => item.id === key) || SERVICES[0];
    document.title = `${service.name} | T Music`;
    root.innerHTML = `<section class="detail-hero"><div class="container detail-hero__grid"><div class="detail-hero__copy reveal"><a class="crumb" href="services.html"><i class="fa-solid fa-arrow-left"></i> All services</a><p class="eyebrow"><span></span>T Music services</p><h1>${service.name}</h1><p>${service.short}</p><a href="#booking" class="btn btn--primary">Book this service <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div><div class="detail-hero__image reveal reveal--late"><img src="${service.image}" alt="${service.name}" /><span><i class="${service.icon}"></i></span></div></div></section><section class="section"><div class="container detail-info"><div class="detail-description"><p class="eyebrow"><span></span>What’s included</p><h2>Made for a result that <em>stands out.</em></h2><p>Every campaign is planned around your needs. Our team will help you choose the right size, route, format or finish before bringing it all together with care.</p><ul>${service.includes.map(item => `<li><b><i class="fa-solid fa-check"></i></b>${item}</li>`).join("")}</ul></div><aside class="price-card"><p>Packages start from</p><strong>${service.from}</strong><small>Final pricing depends on quantity, size, location and campaign requirements.</small><a href="#booking" class="btn btn--dark">Get a custom quote <i class="fa-solid fa-arrow-right"></i></a></aside></div></section><section class="section booking-section" id="booking"><div class="container booking-grid"><div><p class="eyebrow"><span></span>Book ${service.name}</p><h2>Ready when<br /><em>you are.</em></h2><p>Share a few details and we’ll receive your request directly on WhatsApp.</p></div><form class="booking-form" data-service="${service.name}"><div class="form-row"><label>Your name<input required name="name" placeholder="Enter your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="Your mobile number" /></label></div><div class="form-row"><label>Campaign / service date<input name="date" type="date" /></label><label>Location<input name="location" placeholder="City or area" /></label></div><label>Tell us what you need<textarea required name="message" rows="4" placeholder="Quantity, route, size or anything else..."></textarea></label><button class="btn btn--primary" type="submit">Send booking on WhatsApp <i class="fa-brands fa-whatsapp" aria-hidden="true"></i></button><p class="form-note">No payment is taken online. Our team will confirm your requirements and quote.</p></form></div></section>`;
    bindBookingForm($(".booking-form"));
  }

  function bindBookingForm(form) {
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(form).entries());
      const message = `*New Service Booking — T Music*\n\n*Service:* ${form.dataset.service}\n*Name:* ${values.name}\n*Phone:* ${values.phone}\n*Date:* ${values.date || "Not decided"}\n*Location:* ${values.location || "Not specified"}\n*Requirements:* ${values.message}`;
      window.open(whatsappUrl(message), "_blank", "noopener");
    });
  }

  function renderWork() {
    const filters = $("#work-filters"), grid = $("#project-grid");
    if (!filters || !grid) return;
    const categories = ["All", ...new Set(PROJECTS.map(project => project.type))];
    filters.innerHTML = categories.map((category, index) => `<button class="${index === 0 ? "is-selected" : ""}" data-filter="${category}">${category}</button>`).join("");
    function show(category) { grid.innerHTML = PROJECTS.filter(project => category === "All" || project.type === category).map(project => `<article class="project-card"><img src="${project.image}" alt="${project.title}" /><div><p>${project.type}</p><h2>${project.title}</h2><span>View project <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span></div></article>`).join(""); }
    show("All");
    $$("button", filters).forEach(button => button.addEventListener("click", () => { $$("button", filters).forEach(item => item.classList.remove("is-selected")); button.classList.add("is-selected"); show(button.dataset.filter); }));
  }

  function bindContact() {
    const select = $("#contact-service");
    if (select) select.innerHTML += SERVICES.map(service => `<option value="${service.name}">${service.name}</option>`).join("");
    $(".contact-whatsapp")?.addEventListener("click", event => { event.preventDefault(); window.open(whatsappUrl("Hello T Music! I would like to enquire about your services."), "_blank", "noopener"); });
    const form = $("#contact-form");
    form?.addEventListener("submit", event => { event.preventDefault(); const values = Object.fromEntries(new FormData(form).entries()); const text = `*New Contact Enquiry — T Music*\n\n*Name:* ${values.name}\n*Phone:* ${values.phone}\n*Email:* ${values.email || "Not shared"}\n*Interested in:* ${values.service}\n*Message:* ${values.message}`; window.open(whatsappUrl(text), "_blank", "noopener"); });
  }

  function observer() {
    const reveal = $$(".reveal, .scroll-reveal");
    if (!("IntersectionObserver" in window)) {
      reveal.forEach(item => item.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("has-scroll-animations");
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }), { threshold: .08, rootMargin: "0px 0px -20px" });
    reveal.forEach(item => io.observe(item));
  }
  header(); footer(); renderHome(); renderServices(); renderDetail(); renderWork(); bindContact(); observer();
})();
