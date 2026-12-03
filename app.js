const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

function setupNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.getAttribute("data-open") === "true";
    nav.setAttribute("data-open", String(!isOpen));
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  // Close menu when clicking a link
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.setAttribute("data-open", "false");
      btn.setAttribute("aria-expanded", "false");
    });
  });

  // Close on resize
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      nav.setAttribute("data-open", "false");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}
setupNavToggle();

function setupCounter() {
  const nums = document.querySelectorAll("[data-counter]");
  const run = () => {
    nums.forEach(el => {
      const target = Number(el.getAttribute("data-counter") || "0");
      // simple instant set (keeps it lightweight)
      el.textContent = String(target);
    });
  };
  if (nums.length) run();
}
setupCounter();

function setupModal() {
  const layer = document.querySelector("[data-modal-layer]");
  const modal = layer?.querySelector("[data-modal]");
  const body = layer?.querySelector("[data-modal-body]");
  const closeBtns = document.querySelectorAll("[data-modal-close]");
  const openBtns = document.querySelectorAll("[data-modal-open]");

  if (!layer || !modal || !body) return;

  const openModal = (contentHtml, title) => {
    document.getElementById("modalTitle").textContent = title || "Project details";
    body.innerHTML = contentHtml;
    layer.setAttribute("data-open", "true");
    layer.setAttribute("aria-hidden", "false");
    layer.addEventListener("click", onLayerClick);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    layer.setAttribute("data-open", "false");
    layer.setAttribute("aria-hidden", "true");
    body.innerHTML = "";
    document.body.style.overflow = "";
  };

  const onLayerClick = (e) => {
    if (e.target === layer) closeModal();
  };

  openBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-modal-open");
      const map = {
        recipeModal: {
          title: "Recipe Finder",
          html: `
            <p><strong>Goal:</strong> Help users discover recipes quickly through search and filtering.</p>
            <p><strong>What you get:</strong></p>
            <ul>
              <li>Clean recipe cards layout</li>
              <li>Search-first UX</li>
              <li>Fast interactions (client-side filtering)</li>
            </ul>
          `
        },
        todoModal: {
          title: "To-Do List",
          html: `
            <p><strong>Goal:</strong> Keep tasks organized with a simple, responsive interface.</p>
            <p><strong>Features:</strong></p>
            <ul>
              <li>Add new tasks</li>
              <li>Mark tasks as complete</li>
              <li>Remove tasks</li>
            </ul>
          `
        },
        coffeeModal: {
          title: "Coffee Signage (Python + HTML)",
          html: `
            <p><strong>Goal:</strong> Generate/update signage content using <strong>Python</strong> and render it with <strong>HTML</strong>.</p>
            <p><strong>Highlights:</strong></p>
            <ul>
              <li>Python-driven content logic</li>
              <li>HTML layout for menu/specials</li>
              <li>Template-friendly approach for quick updates</li>
            </ul>
          `
        }
      };

      const data = map[id] || { title: "Project details", html: "<p>No details available.</p>" };
      openModal(data.html, data.title);
    });
  });

  closeBtns.forEach(btn => btn.addEventListener("click", closeModal));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && layer.getAttribute("data-open") === "true") closeModal();
  });
}
setupModal();

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form || !note) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    note.textContent = "Thanks! (Demo) Your message isn’t actually sent yet—connect a backend or email service.";
    form.reset();
  });
}
setupContactForm();
