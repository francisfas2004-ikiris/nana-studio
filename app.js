const servicePanel = document.querySelector("#service-panel");
const serviceTabs = [...document.querySelectorAll(".service-tab")];
const serviceSelect = document.querySelector("#service-select");

const serviceContent = {
  pc: `
    <div class="service-content">
      <div class="service-copy">
        <span class="service-kicker">01 / PC FIX &amp; TECHNICAL SUPPORT</span>
        <h3>Let’s get your PC<br />back to its best.</h3>
        <p>From frustrating slowdowns to a machine that won’t start, get clear answers and practical fixes — without the tech-speak.</p>
        <h4>Common issues I can help solve</h4>
        <ul class="service-list">
          <li>Hardware &amp; software diagnostics</li><li>OS installation &amp; troubleshooting</li>
          <li>Speed &amp; startup optimization</li><li>Virus &amp; malware removal</li>
          <li>Driver updates</li><li>Preventative maintenance</li>
        </ul>
        <button class="button button-primary service-cta" type="button" data-select="PC Fix &amp; Support">Request PC support <span>↗</span></button>
      </div>
      <div class="service-visual pc-visual" aria-label="Illustration of a laptop being diagnosed">
        <div class="diagnostic-tag"><span></span> SYSTEM HEALTH: GOOD</div>
        <div class="laptop"><div class="laptop-screen"><span class="screen-mark">✳</span></div><div class="laptop-base"></div></div>
        <span class="visual-caption">DIAGNOSE · REPAIR · OPTIMIZE</span>
      </div>
    </div>`,
  web: `
    <div class="service-content">
      <div class="service-copy">
        <span class="service-kicker">02 / WEBSITE CREATION &amp; DEVELOPMENT</span>
        <h3>A website that<br />works as hard as you do.</h3>
        <p>Thoughtful, responsive websites designed around your goals — from your first landing page to a full online storefront.</p>
        <h4>What we can build together</h4>
        <ul class="service-list">
          <li>Business websites</li><li>E-commerce &amp; catalogs</li>
          <li>Personal portfolios</li><li>Event &amp; landing pages</li>
          <li>Custom web applications</li><li>Responsive, accessible design</li>
        </ul>
        <button class="button button-primary service-cta" type="button" data-select="Website Creation">Build my website <span>↗</span></button>
      </div>
      <div class="web-showcase" aria-label="Sample website concepts">
        <article class="project-card">
          <div class="project-preview preview-sun"><div class="preview-top"><span>CASA SOL</span><span class="preview-dots">● ● ●</span></div><div class="preview-heading">A little more<br />sunshine.</div><div class="preview-sub">STAYS THAT FEEL LIKE HOME</div><span class="preview-button">FIND YOUR STAY</span><span class="preview-circles"></span></div>
          <div class="project-info"><h4>Casa Sol</h4><p>Hospitality · Booking site</p><div class="tag-row"><span class="tag">Responsive</span><span class="tag">Booking</span></div></div>
        </article>
        <article class="project-card">
          <div class="project-preview preview-blue"><div class="preview-top"><span>FORM &amp; FIELD</span><span class="preview-dots">● ● ●</span></div><div class="preview-heading">Made to<br />move you.</div><div class="preview-sub">WELLNESS, YOUR WAY</div><span class="preview-button">EXPLORE CLASSES</span><span class="preview-circles"></span></div>
          <div class="project-info"><h4>Form &amp; Field</h4><p>Wellness · Brand website</p><div class="tag-row"><span class="tag">CMS</span><span class="tag">Bookings</span></div></div>
        </article>
        <article class="project-card">
          <div class="project-preview preview-cream"><div class="preview-top"><span>GOOD EARTH</span><span class="preview-dots">● ● ●</span></div><div class="preview-heading">Good things,<br />grown well.</div><div class="preview-sub">FRESH FROM OUR FARM</div><span class="preview-button">SHOP PRODUCE</span><span class="preview-circles"></span></div>
          <div class="project-info"><h4>Good Earth</h4><p>Food &amp; drink · E-commerce</p><div class="tag-row"><span class="tag">Shop</span><span class="tag">Mobile-first</span></div></div>
        </article>
      </div>
    </div>`,
  design: `
    <div class="design-showcase">
      <div class="design-intro">
        <span class="service-kicker">03 / GRAPHIC DESIGN &amp; BRANDING</span>
        <h3>Make your first<br />impression count.</h3>
        <p>Distinctive visuals with a little extra thought behind them — made to feel like you.</p>
        <div class="gallery-filters" role="group" aria-label="Filter design examples">
          <button class="filter-button active" type="button" data-filter="all" aria-pressed="true">All work</button>
          <button class="filter-button" type="button" data-filter="logos" aria-pressed="false">Logos</button>
          <button class="filter-button" type="button" data-filter="flyers" aria-pressed="false">Flyers</button>
          <button class="filter-button" type="button" data-filter="retouching" aria-pressed="false">Retouch</button>
        </div>
        <button class="button button-primary design-cta" type="button" data-select="Graphic Design">Request a design <span>↗</span></button>
      </div>
      <div class="gallery-grid">
        <button class="gallery-item gallery-logo" type="button" data-category="logos" data-title="Aurelia — brand mark" aria-label="Preview Aurelia brand mark, Logos"><span class="gallery-mark">A</span><span class="gallery-label">AURELIA · BRAND MARK</span></button>
        <button class="gallery-item gallery-flyer" type="button" data-category="flyers" data-title="Afterglow — event flyer" aria-label="Preview Afterglow event flyer, Flyers"><span class="gallery-mark">AFTER<br />GLOW</span><span class="gallery-label">AFTERGLOW · EVENT FLYER</span></button>
        <button class="gallery-item gallery-retouch" type="button" data-category="retouching" data-title="Golden hour — portrait retouch" aria-label="Preview Golden hour portrait retouch, Retouching"><span class="gallery-mark">◉</span><span class="gallery-label">GOLDEN HOUR · RETOUCH</span></button>
        <button class="gallery-item gallery-type" type="button" data-category="logos" data-title="Sunday Goods — custom lettering" aria-label="Preview Sunday Goods custom lettering, Logos"><span class="gallery-mark">Sunday<br />Goods</span><span class="gallery-label">SUNDAY GOODS · LETTERING</span></button>
        <button class="gallery-item gallery-flyer" type="button" data-category="flyers" data-title="Bloom — seasonal campaign" aria-label="Preview Bloom seasonal campaign, Flyers"><span class="gallery-mark">bloom.</span><span class="gallery-label">BLOOM · CAMPAIGN</span></button>
        <button class="gallery-item gallery-retouch" type="button" data-category="retouching" data-title="Soft focus — editorial portrait" aria-label="Preview Soft focus editorial portrait, Retouching"><span class="gallery-mark">✳</span><span class="gallery-label">SOFT FOCUS · EDITORIAL</span></button>
      </div>
    </div>`,
};

function showService(service) {
  const activeTab = serviceTabs.find((tab) => tab.dataset.service === service);
  if (!activeTab) return;
  serviceTabs.forEach((tab) => {
    const active = tab === activeTab;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  servicePanel.setAttribute("aria-labelledby", activeTab.id);
  servicePanel.innerHTML = serviceContent[service];
}

serviceTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showService(tab.dataset.service));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = serviceTabs[(index + direction + serviceTabs.length) % serviceTabs.length];
    next.focus();
    showService(next.dataset.service);
  });
});

servicePanel.addEventListener("click", (event) => {
  const selection = event.target.closest("[data-select]");
  if (selection) {
    serviceSelect.value = selection.dataset.select;
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    serviceSelect.focus({ preventScroll: true });
    return;
  }

  const filter = event.target.closest("[data-filter]");
  if (filter) {
    servicePanel.querySelectorAll("[data-filter]").forEach((button) => {
      const active = button === filter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    servicePanel.querySelectorAll(".gallery-item").forEach((item) => {
      item.hidden = filter.dataset.filter !== "all" && item.dataset.category !== filter.dataset.filter;
    });
    return;
  }

  const item = event.target.closest(".gallery-item");
  if (item) openLightbox(item);
});

const lightbox = document.querySelector("#lightbox");
const lightboxArt = lightbox.querySelector(".lightbox-art");
function openLightbox(item) {
  const mark = item.querySelector(".gallery-mark").cloneNode(true);
  lightboxArt.className = `lightbox-art ${[...item.classList].filter((name) => name.startsWith("gallery-")).join(" ")}`;
  lightboxArt.replaceChildren(mark);
  lightbox.querySelector(".lightbox-title").textContent = item.dataset.title;
  lightbox.querySelector(".lightbox-category").textContent = item.dataset.category;
  lightbox.showModal();
}

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const form = document.querySelector("#inquiry-form");
const formSuccess = document.querySelector("#form-success");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "Hi Nana Studio! I'd like to get in touch.",
    `Name: ${data.get("name")}`,
    `Contact: ${data.get("contact")}`,
    `Service: ${data.get("service")}`,
    `Timeline: ${data.get("urgency")}`,
    `Details: ${data.get("details")}`,
  ].join("\n");
  const encodedMessage = encodeURIComponent(message);
  document.querySelector("#success-whatsapp").href = `https://wa.me/233549530166?text=${encodedMessage}`;
  document.querySelector("#success-email").href = `mailto:francisfas2004@gmail.com?subject=${encodeURIComponent("New project inquiry")}&body=${encodedMessage}`;
  formSuccess.hidden = false;
});

formSuccess.querySelector(".success-close").addEventListener("click", () => {
  formSuccess.hidden = true;
});

const copyButton = document.querySelector("#copy-email");
const copyFeedback = document.querySelector("#copy-feedback");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("francisfas2004@gmail.com");
    copyFeedback.textContent = "Email copied";
    copyButton.textContent = "Copied";
  } catch {
    copyFeedback.textContent = "Copy unavailable — use the email link";
  }
  window.setTimeout(() => {
    copyFeedback.textContent = "";
    copyButton.textContent = "Copy";
  }, 2500);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  navLinks.classList.toggle("open", !isOpen);
});
navLinks.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
});

document.querySelector("#year").textContent = new Date().getFullYear();
showService("pc");
