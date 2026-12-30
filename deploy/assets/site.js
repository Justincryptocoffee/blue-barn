(() => {
  const SUPABASE_URL = "https://kzaphelbwfzldfpycibg.supabase.co";
  const SUPABASE_KEY = "sb_publishable_u2H5qy3kB_I9nVdjzcIO_g_zQm-7fKA";
  const SECRET_KEY = "bluebarn:owner-secret:v1";
  const NAME_KEY = "bluebarn:comment-name:v1";
  const CATEGORIES = ["All", "General Items", "Plants", "DVDs & Books", "CDs & Vinyl", "Clothing", "Fishing & Tackle"];
  const STATUSES = ["Available", "Quick Sale", "Hot Item", "Sold"];
  const PHOTO_MAP = {
    "item_timber_chair.jpg": "/assets/item_timber_chair-C6rQnJCB.jpg",
    "item_milk_can.jpg": "/assets/item_milk_can-gOx7H0ks.jpg",
    "item_retro_lamp.jpg": "/assets/item_retro_lamp-Xz1YZDKc.jpg",
    "item_farm_tools.jpg": "/assets/item_farm_tools-C4LuWtR4.jpg",
    "item_old_books.jpg": "/assets/item_old_books-DBkckpdy.jpg",
    "item_kitchen_scale.jpg": "/assets/item_kitchen_scale-CoZJ6j7u.jpg",
    "item_dresser.jpg": "/assets/item_dresser-DdOPwE0X.jpg",
    "item_tricycle.jpg": "/assets/item_tricycle-DOxHRO0y.jpg",
    "item_crockery.jpg": "/assets/item_crockery-XVIaAUnt.jpg",
    "item_sewing_machine.jpg": "/assets/item_sewing_machine-xBZVQ8Ts.jpg",
    "item_tennis_suitcase.jpg": "/assets/item_tennis_suitcase-D_ESqH8y.jpg",
    "bluebarn_hero_1_goldenhour.jpg": "/assets/hero-goldenhour-800.jpg",
  };
  const FALLBACK_PHOTO = "/assets/item_old_books-DBkckpdy.jpg";
  // Add the Blue Barn Facebook page URL here when it exists. Leave blank until then.
  const SOCIAL = { facebook: "" };
  const DEFAULT_CONTENT = {
    brand_name: "Blue Barn",
    brand_tagline: "Campbells Creek · Victoria",
    hero_heading: "Blue Barn",
    hero_lede: "Farm produce and vintage goods with Paul and Angela. Open every Saturday and Sunday, 10am–4pm.",
    hours_summary: "Every Saturday and Sunday, 10am–4pm",
    produce_heading: "Fresh eggs, tomatoes and potatoes this weekend",
    produce_body: "Fresh eggs. Freshly grown tomatoes. Freshly grown potatoes. Available in abundance every weekend at Blue Barn, Campbells Creek.",
    produce_eggs_title: "Fresh eggs",
    produce_eggs_body: "Free-range eggs, ready for the weekend shop.",
    produce_tomatoes_title: "Freshly grown tomatoes",
    produce_tomatoes_body: "Available in abundance every weekend.",
    produce_potatoes_title: "Freshly grown potatoes",
    produce_potatoes_body: "Available in abundance every weekend.",
    offerings_heading: "At the farm and in the barn",
    offerings_intro: "Come for the weekend produce, then have a rummage through the vintage goods.",
    visit_quick_heading: "Open this weekend",
    visit_quick_intro: "Pull off the Midland Highway at Campbells Creek. Cash or card. No postage and no online checkout.",
    items_heading: "Items for sale",
    items_intro: "A fresh rummage every weekend. Spotted something? Come and grab it — first in, best dressed.",
    sold_heading: "Recently sold",
    sold_intro: "Gone to a good home. This is why it pays to visit early.",
    nursery_heading: "Nursery",
    nursery_lede: "Gardenias, fruit trees, and plants grown for country gardens.",
    nursery_body: "This is a holding page while we finish the full nursery catalogue. Come visit the farm on weekends to see what’s ready to take home. Plants, flowers and hanging plants are also part of what Blue Barn offers.",
    nursery_visit_heading: "Visit the farm nursery",
    nursery_hours_note: "Pull off the Midland Highway at Campbells Creek and wander through. Open every Saturday and Sunday, 10am–4pm. Nursery stock is cash or card at the farm — no postage, no online checkout yet.",
    visit_heading: "Visit the farm",
    visit_body: "Pull off the Midland Highway and follow the big blue gates. We're a real working farm — bring cash or your card, have a wander through the shed, and take home a treasure. No postage, no online checkout: it all happens here at the barn.",
    address: "62 Midland Highway, Campbells Creek VIC 3451",
    opening_hours: "Open every Saturday and Sunday · 10am–4pm",
    phone: "0450 734 059",
    email: "hello@bluebarn.com.au",
    footer_line: "© 2026 Blue Barn · Campbells Creek, Victoria",
    footer_note: "",
    nursery_footer_line: "© 2026 Blue Barn · Nursery · Campbells Creek, Victoria",
  };
  const CONTENT_GROUPS = [
    {
      title: "Header, brand and hero",
      fields: [
        ["brand_name", "Brand name", "input"],
        ["brand_tagline", "Brand tagline", "input"],
        ["hero_heading", "Hero heading", "input"],
        ["hero_lede", "Hero wording", "textarea"],
        ["hours_summary", "Opening hours summary", "input"],
      ],
    },
    {
      title: "This weekend produce",
      fields: [
        ["produce_heading", "Produce heading", "input"],
        ["produce_body", "Produce wording", "textarea"],
        ["produce_eggs_title", "Eggs title", "input"],
        ["produce_eggs_body", "Eggs wording", "input"],
        ["produce_tomatoes_title", "Tomatoes title", "input"],
        ["produce_tomatoes_body", "Tomatoes wording", "input"],
        ["produce_potatoes_title", "Potatoes title", "input"],
        ["produce_potatoes_body", "Potatoes wording", "input"],
      ],
    },
    {
      title: "Items",
      fields: [
        ["offerings_heading", "Farm offerings heading", "input"],
        ["offerings_intro", "Farm offerings wording", "textarea"],
        ["items_heading", "Items heading", "input"],
        ["items_intro", "Items wording", "textarea"],
        ["sold_heading", "Sold heading", "input"],
        ["sold_intro", "Sold wording", "textarea"],
      ],
    },
    {
      title: "Nursery",
      fields: [
        ["nursery_heading", "Nursery heading", "input"],
        ["nursery_lede", "Nursery wording", "textarea"],
        ["nursery_body", "Nursery page wording", "textarea"],
        ["nursery_visit_heading", "Nursery visit heading", "input"],
        ["nursery_hours_note", "Nursery hours and note", "textarea"],
      ],
    },
    {
      title: "Visit and contact",
      fields: [
        ["visit_quick_heading", "Weekend visit heading", "input"],
        ["visit_quick_intro", "Weekend visit wording", "textarea"],
        ["visit_heading", "Visit heading", "input"],
        ["visit_body", "Visit wording", "textarea"],
        ["address", "Address", "input"],
        ["opening_hours", "Opening hours", "input"],
        ["phone", "Phone", "input"],
        ["email", "Email", "input"],
      ],
    },
    {
      title: "Footer",
      fields: [
        ["footer_line", "Footer line", "input"],
        ["nursery_footer_line", "Nursery footer line", "input"],
        ["footer_note", "Footer note", "textarea"],
      ],
    },
  ];

  const homeView = document.getElementById("home-view");
  const appView = document.getElementById("app-view");
  const menuBtn = document.getElementById("menu-btn");
  const navPanel = document.getElementById("nav-panel");
  const photoCache = new Map();
  let items = [];
  let category = "All";
  let ownerSecret = localStorage.getItem(SECRET_KEY) || "";
  let siteContent = { ...DEFAULT_CONTENT };

  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  };

  async function api(path, options = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...options,
      headers: { ...headers, ...(options.headers || {}) },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed (${res.status})`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function money(value) {
    const n = Number(value || 0);
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    }).format(n);
  }

  function photoUrl(src) {
    if (!src) return FALLBACK_PHOTO;
    if (src.startsWith("data:") || src.startsWith("http") || src.startsWith("/")) return src;
    return PHOTO_MAP[src] || FALLBACK_PHOTO;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function mergeContent(value) {
    const next = { ...DEFAULT_CONTENT };
    if (!value || typeof value !== "object") return next;
    Object.keys(DEFAULT_CONTENT).forEach((key) => {
      if (typeof value[key] === "string") next[key] = value[key];
    });
    return next;
  }

  function telHref(phone) {
    const digits = String(phone || "").replace(/\D/g, "");
    if (!digits) return "tel:+61450734059";
    if (digits.startsWith("61")) return `tel:+${digits}`;
    if (digits.startsWith("0")) return `tel:+61${digits.slice(1)}`;
    return `tel:${digits}`;
  }

  function mapsHref(address) {
    return `https://maps.google.com/?q=${encodeURIComponent(address || DEFAULT_CONTENT.address)}`;
  }

  function applySiteContent(content) {
    siteContent = mergeContent(content);
    document.querySelectorAll("[data-content]").forEach((node) => {
      const key = node.getAttribute("data-content");
      if (!(key in siteContent)) return;
      const value = siteContent[key];
      node.textContent = value;
      if (key === "footer_note") node.hidden = !value;
    });
    document.querySelectorAll("[data-phone-link]").forEach((node) => {
      node.setAttribute("href", telHref(siteContent.phone));
      const label = node.getAttribute("data-phone-label");
      if (label != null) node.textContent = `${label}${siteContent.phone}`;
    });
    document.querySelectorAll("[data-email-link]").forEach((node) => {
      node.setAttribute("href", `mailto:${siteContent.email}`);
      if (node.hasAttribute("data-content")) node.textContent = siteContent.email;
    });
    document.querySelectorAll("[data-address-link]").forEach((node) => {
      node.setAttribute("href", mapsHref(siteContent.address));
      if (node.hasAttribute("data-content")) node.textContent = siteContent.address;
    });
    const brand = document.querySelector(".brand");
    if (brand) brand.setAttribute("aria-label", `${siteContent.brand_name} home`);
    updateJsonLd();
  }

  function updateJsonLd() {
    const script = document.getElementById("site-jsonld");
    if (!script) return;
    try {
      const data = JSON.parse(script.textContent);
      data.name = siteContent.brand_name;
      data.telephone = telHref(siteContent.phone).replace(/^tel:/, "");
      data.email = siteContent.email;
      script.textContent = JSON.stringify(data);
    } catch {
      // Keep the static JSON-LD defaults if parsing fails.
    }
  }

  async function loadSiteContent() {
    try {
      const rows = await api("site_content?id=eq.1&select=content");
      applySiteContent(rows?.[0]?.content || DEFAULT_CONTENT);
    } catch {
      applySiteContent(DEFAULT_CONTENT);
    }
  }

  function parseRoute() {
    const raw = (location.hash || "#/").replace(/^#/, "") || "/";
    const [pathPart, query] = raw.split("?");
    const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
    return { path, query: new URLSearchParams(query || "") };
  }

  function setMenu(open) {
    if (!navPanel || !menuBtn) return;
    navPanel.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function showHome() {
    if (!homeView || !appView) return;
    document.body.classList.remove("app-open");
    homeView.classList.remove("hidden");
    appView.classList.add("hidden");
    appView.innerHTML = "";
    document.title = "Blue Barn Campbells Creek — Fresh eggs, tomatoes, potatoes and vintage goods";
  }

  function showApp(html) {
    document.body.classList.add("app-open");
    homeView.classList.add("hidden");
    appView.classList.remove("hidden");
    appView.innerHTML = `<main class="section"><div class="wrap">${html}</div></main>`;
    window.scrollTo(0, 0);
  }

  async function loadItems() {
    items = await api("items?select=id,name,category,description,price,status,created_at,sold_at&order=created_at.desc");
    renderFilters();
    renderLists();
    observePhotos();
  }

  async function loadPhoto(id) {
    if (photoCache.has(id)) return photoCache.get(id);
    const rows = await api(`items?id=eq.${id}&select=photos`);
    const photos = Array.isArray(rows?.[0]?.photos) ? rows[0].photos : [];
    photoCache.set(id, photos);
    return photos;
  }

  function observePhotos() {
    const nodes = document.querySelectorAll("[data-photo-id]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => fillPhoto(node));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        fillPhoto(entry.target);
      });
    }, { rootMargin: "200px" });
    nodes.forEach((node) => io.observe(node));
  }

  async function fillPhoto(node) {
    const id = Number(node.getAttribute("data-photo-id"));
    try {
      const photos = await loadPhoto(id);
      const src = photoUrl(photos[0]);
      if (node.tagName === "IMG") {
        node.src = src;
      } else {
        const img = document.createElement("img");
        img.src = src;
        img.alt = node.getAttribute("data-photo-alt") || "";
        img.loading = "lazy";
        node.replaceWith(img);
      }
    } catch {
      if (node.tagName !== "IMG") {
        const img = document.createElement("img");
        img.src = FALLBACK_PHOTO;
        img.alt = "";
        node.replaceWith(img);
      }
    }
  }

  function renderFilters() {
    const root = document.getElementById("filters");
    if (!root) return;
    root.innerHTML = CATEGORIES.map((name) => (
      `<button class="chip" type="button" data-category="${escapeHtml(name)}" aria-pressed="${name === category}">${escapeHtml(name)}</button>`
    )).join("");
  }

  function matches(item) {
    return category === "All" || item.category === category;
  }

  function renderLists() {
    const available = items.filter((item) => item.status !== "Sold").filter(matches);
    const sold = items.filter((item) => item.status === "Sold").filter(matches);
    const count = document.getElementById("item-count");
    const availableRoot = document.getElementById("available-items");
    const soldRoot = document.getElementById("sold-items");
    if (count) {
      count.textContent = available.length
        ? `Showing ${available.length} item${available.length === 1 ? "" : "s"}`
        : `No items in ${category} right now — try another category.`;
    }
    if (availableRoot) {
      availableRoot.innerHTML = available.map((item) => `
        <article class="card">
          <a class="card-link" href="#/items/${item.id}">
            <div class="ph" data-photo-id="${item.id}" data-photo-alt="${escapeHtml(item.name)}"></div>
            <div class="card-body">
              <h3>${escapeHtml(item.name)}</h3>
              <p class="price">${money(item.price)}</p>
              <p class="meta">${escapeHtml(item.category)} · ${escapeHtml(item.status)}</p>
            </div>
          </a>
        </article>
      `).join("");
    }
    if (soldRoot) {
      soldRoot.innerHTML = sold.map((item) => `
        <a class="sold-row" href="#/items/${item.id}">
          <div class="ph" data-photo-id="${item.id}" data-photo-alt=""></div>
          <span><strong>${escapeHtml(item.name)}</strong><span class="meta">${money(item.price)}</span></span>
          <span class="badge">Sold</span>
        </a>
      `).join("") || `<p class="muted">No sold items in this category.</p>`;
    }
    observePhotos();
  }

  async function renderItem(id) {
    showApp(`<p>Loading item…</p>`);
    const rows = await api(`items?id=eq.${id}&select=*`);
    const item = rows?.[0];
    if (!item) {
      showApp(`<p>Item not found.</p><p><a class="btn btn-solid" href="#/">Back to Blue Barn</a></p>`);
      return;
    }
    const photos = Array.isArray(item.photos) ? item.photos : [];
    photoCache.set(item.id, photos);
    const comments = await api(`comments?item_id=eq.${id}&is_hidden=eq.false&select=id,author_name,body,created_at&order=created_at.asc`);
    document.title = `${item.name} — Blue Barn`;
    const sold = item.status === "Sold";
    showApp(`
      <p><a href="#/">← Back to items</a></p>
      <div class="item-hero"><img id="item-main-photo" src="${escapeHtml(photoUrl(photos[0]))}" alt="${escapeHtml(item.name)}" /></div>
      ${photos.length > 1 ? `<div class="thumbs">${photos.map((src, i) => `<button type="button" data-photo-index="${i}"><img src="${escapeHtml(photoUrl(src))}" alt="" /></button>`).join("")}</div>` : ""}
      <p class="meta">${escapeHtml(item.category)} · ${escapeHtml(item.status)}</p>
      <h1>${escapeHtml(item.name)}</h1>
      <p class="price">${money(item.price)}</p>
      <p>${escapeHtml(item.description || "")}</p>
      <p>${sold ? "This item has sold." : "To reserve or ask about this item, call or visit on the weekend."}</p>
      <div class="toolbar">
        <a class="btn btn-solid" href="${escapeHtml(telHref(siteContent.phone))}">Call ${escapeHtml(siteContent.phone)}</a>
        <a class="btn btn-outline" href="mailto:${escapeHtml(siteContent.email)}">Email the barn</a>
      </div>
      <section class="panel">
        <h2>Questions and comments</h2>
        <div id="comment-list">${(comments || []).map(commentHtml).join("") || `<p class="muted">No comments yet.</p>`}</div>
        <form id="comment-form" class="stack">
          <label>Your name <input name="author" maxlength="80" required value="${escapeHtml(localStorage.getItem(NAME_KEY) || "")}" /></label>
          <label>Comment <textarea name="body" maxlength="1000" required></textarea></label>
          <button class="btn btn-solid" type="submit">Post comment</button>
          <p class="muted">You do not need to sign in to browse or comment.</p>
        </form>
      </section>
    `);
    appView.querySelectorAll("[data-photo-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const img = document.getElementById("item-main-photo");
        img.src = photoUrl(photos[Number(btn.getAttribute("data-photo-index"))]);
      });
    });
    document.getElementById("comment-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const author = form.author.value.trim();
      const body = form.body.value.trim();
      if (!author || !body) return;
      try {
        await api("comments", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({ item_id: Number(id), author_name: author, body }),
        });
        localStorage.setItem(NAME_KEY, author);
        renderItem(id);
      } catch (err) {
        alert("Could not post your comment. Please try again.");
      }
    });
    if (ownerSecret) {
      document.querySelectorAll("#comment-list .comment").forEach((node) => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline";
        btn.type = "button";
        btn.textContent = "Hide comment";
        btn.addEventListener("click", async () => {
          await api("rpc/hide_comment", {
            method: "POST",
            body: JSON.stringify({ p_comment_id: Number(node.dataset.commentId), p_secret: ownerSecret }),
          });
          renderItem(id);
        });
        node.appendChild(btn);
      });
    }
  }

  function commentHtml(comment) {
    return `<article class="comment" data-comment-id="${comment.id}"><strong>${escapeHtml(comment.author_name)}</strong><p>${escapeHtml(comment.body)}</p></article>`;
  }

  function renderSignIn(message = "") {
    document.title = "Owner sign in — Blue Barn";
    showApp(`
      <div class="panel stack">
        <h1>Owner sign in</h1>
        <p class="muted">Manage barn listings and website wording. Staff access only.</p>
        ${message ? `<p class="error">${escapeHtml(message)}</p>` : ""}
        <form id="signin-form" class="stack">
          <label>Owner password <input id="password" name="password" type="password" autocomplete="current-password" required /></label>
          <button class="btn btn-solid" type="submit">Sign in</button>
        </form>
        <p><a href="#/">Back to Blue Barn</a></p>
      </div>
    `);
    document.getElementById("signin-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const password = event.currentTarget.password.value.trim();
      try {
        const ok = await api("rpc/check_moderator", {
          method: "POST",
          body: JSON.stringify({ p_secret: password }),
        });
        if (ok === true) {
          ownerSecret = password;
          localStorage.setItem(SECRET_KEY, password);
          location.hash = "#/dashboard";
        } else {
          renderSignIn("That password did not work.");
        }
      } catch {
        renderSignIn("Could not check the password. Please try again.");
      }
    });
  }

  async function requireOwner() {
    if (!ownerSecret) {
      location.hash = "#/signin";
      return false;
    }
    try {
      const ok = await api("rpc/check_moderator", {
        method: "POST",
        body: JSON.stringify({ p_secret: ownerSecret }),
      });
      if (ok === true) return true;
    } catch {}
    ownerSecret = "";
    localStorage.removeItem(SECRET_KEY);
    location.hash = "#/signin";
    return false;
  }

  function dashboardTabs(active) {
    return `
      <div class="dash-tabs" role="tablist" aria-label="Owner dashboard">
        <a class="dash-tab" href="#/dashboard" role="tab" aria-selected="${active === "items"}"${active === "items" ? ' aria-current="page"' : ""}>Items</a>
        <a class="dash-tab" href="#/dashboard/content" role="tab" aria-selected="${active === "content"}"${active === "content" ? ' aria-current="page"' : ""}>Website content</a>
      </div>
    `;
  }

  function bindSignOut() {
    document.getElementById("signout-btn")?.addEventListener("click", () => {
      ownerSecret = "";
      localStorage.removeItem(SECRET_KEY);
      location.hash = "#/";
    });
  }

  async function renderDashboard() {
    if (!(await requireOwner())) return;
    document.title = "Owner dashboard — Blue Barn";
    const rows = await api("items?select=id,name,category,price,status,created_at&order=created_at.desc");
    showApp(`
      <div class="toolbar">
        <h1>Owner dashboard</h1>
      </div>
      ${dashboardTabs("items")}
      <div class="toolbar">
        <a class="btn btn-solid" href="#/dashboard/items/new">Add new item</a>
        <button class="btn btn-outline" type="button" id="signout-btn">Sign out</button>
        <a class="btn btn-outline" href="#/">View site</a>
      </div>
      <div class="sold-list">
        ${rows.map((item) => `
          <div class="sold-row">
            <div class="ph" data-photo-id="${item.id}" data-photo-alt=""></div>
            <span><strong>${escapeHtml(item.name)}</strong><span class="meta">${money(item.price)} · ${escapeHtml(item.status)}</span></span>
            <a class="btn btn-outline" href="#/dashboard/items/${item.id}/edit">Edit</a>
          </div>
        `).join("")}
      </div>
    `);
    observePhotos();
    bindSignOut();
  }

  function contentFieldHtml(key, label, kind) {
    const value = escapeHtml(siteContent[key] || "");
    if (kind === "textarea") {
      return `<label>${escapeHtml(label)} <textarea name="${escapeHtml(key)}" maxlength="800">${value}</textarea></label>`;
    }
    return `<label>${escapeHtml(label)} <input name="${escapeHtml(key)}" maxlength="240" value="${value}" /></label>`;
  }

  async function renderContentEditor() {
    if (!(await requireOwner())) return;
    document.title = "Website content — Blue Barn";
    await loadSiteContent();
    showApp(`
      <div class="toolbar">
        <h1>Owner dashboard</h1>
      </div>
      ${dashboardTabs("content")}
      <div class="toolbar">
        <button class="btn btn-outline" type="button" id="signout-btn">Sign out</button>
        <a class="btn btn-outline" href="#/">View site</a>
      </div>
      <form id="content-form" class="content-editor">
        <p class="muted">Edit the website wording, hours, contact details and footer. Saved changes show on View site.</p>
        ${CONTENT_GROUPS.map((group) => `
          <details class="panel content-group"${group.title === "Header, brand and hero" ? " open" : ""}>
            <summary>${escapeHtml(group.title)}</summary>
            <div class="stack">
              ${group.fields.map(([key, label, kind]) => contentFieldHtml(key, label, kind)).join("")}
            </div>
          </details>
        `).join("")}
        <p class="save-status" id="content-status" hidden></p>
        <div class="toolbar content-save">
          <button class="btn btn-solid" type="submit">Save website content</button>
          <a class="btn btn-outline" href="#/">View site</a>
        </div>
      </form>
    `);
    bindSignOut();
    document.getElementById("content-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = document.getElementById("content-status");
      const payload = { ...DEFAULT_CONTENT };
      CONTENT_GROUPS.forEach((group) => {
        group.fields.forEach(([key]) => {
          payload[key] = form.elements[key].value.trim();
        });
      });
      status.hidden = false;
      status.className = "save-status";
      status.textContent = "Saving…";
      try {
        const saved = await api("rpc/update_site_content", {
          method: "POST",
          body: JSON.stringify({ p_secret: ownerSecret, p_content: payload }),
        });
        applySiteContent(saved || payload);
        status.className = "save-status ok";
        status.textContent = "Saved. Open View site to see the changes.";
      } catch {
        status.className = "save-status error";
        status.textContent = "Could not save website content. Please try again.";
      }
    });
  }

  async function compressFile(file) {
    const bitmap = await createImageBitmap(file);
    const max = 1600;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  }

  async function renderEditor(id) {
    if (!(await requireOwner())) return;
    const editing = Boolean(id);
    let item = { name: "", category: "General Items", description: "", price: "", status: "Available", photos: [] };
    if (editing) {
      const rows = await api(`items?id=eq.${id}&select=*`);
      if (!rows?.[0]) {
        showApp(`<p>Item not found.</p>`);
        return;
      }
      item = rows[0];
    }
    document.title = editing ? "Edit item — Blue Barn" : "Add item — Blue Barn";
    showApp(`
      <p><a href="#/dashboard">← Back to dashboard</a></p>
      <h1>${editing ? "Edit item" : "Add new item"}</h1>
      <form id="item-form" class="panel stack">
        <label>Title <input name="name" required value="${escapeHtml(item.name)}" /></label>
        <label>Category
          <select name="category">${CATEGORIES.filter((c) => c !== "All").map((c) => `<option ${c === item.category ? "selected" : ""}>${c}</option>`).join("")}</select>
        </label>
        <label>Description <textarea name="description" required>${escapeHtml(item.description || "")}</textarea></label>
        <label>Price (AUD) <input name="price" type="number" min="0" step="0.01" required value="${escapeHtml(item.price)}" /></label>
        <label>Status
          <select name="status">${STATUSES.map((s) => `<option ${s === item.status ? "selected" : ""}>${s}</option>`).join("")}</select>
        </label>
        <div>
          <p><strong>Photos</strong></p>
          <div class="toolbar">
            <label class="btn btn-outline">Take photo <input id="camera" type="file" accept="image/*" capture="environment" hidden /></label>
            <label class="btn btn-outline">Choose from gallery <input id="gallery" type="file" accept="image/*" multiple hidden /></label>
          </div>
          <div class="photo-preview" id="photo-preview"></div>
        </div>
        <p class="error hidden" id="form-error"></p>
        <button class="btn btn-solid" type="submit">${editing ? "Save item" : "Add item"}</button>
        ${editing ? `<button class="btn btn-outline" type="button" id="delete-btn">Delete this item</button>` : ""}
      </form>
    `);

    const photos = Array.isArray(item.photos) ? [...item.photos] : [];
    const preview = document.getElementById("photo-preview");
    const draw = () => {
      preview.innerHTML = photos.map((src, i) => `
        <figure>
          <img src="${escapeHtml(photoUrl(src))}" alt="" />
          <button class="btn btn-outline" type="button" data-remove="${i}">Remove photo</button>
        </figure>
      `).join("");
      preview.querySelectorAll("[data-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          photos.splice(Number(btn.getAttribute("data-remove")), 1);
          draw();
        });
      });
    };
    draw();

    async function addFiles(fileList) {
      const files = Array.from(fileList || []).slice(0, Math.max(0, 6 - photos.length));
      for (const file of files) {
        photos.push(await compressFile(file));
      }
      draw();
    }
    document.getElementById("camera").addEventListener("change", (e) => addFiles(e.target.files));
    document.getElementById("gallery").addEventListener("change", (e) => addFiles(e.target.files));

    document.getElementById("item-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const payload = {
        name: form.name.value.trim(),
        category: form.category.value,
        description: form.description.value.trim(),
        price: Number(form.price.value),
        status: form.status.value,
        photos,
        updated_at: new Date().toISOString(),
      };
      if (payload.status === "Sold") payload.sold_at = item.sold_at || new Date().toISOString();
      try {
        if (editing) {
          await api(`items?id=eq.${id}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify(payload) });
        } else {
          await api("items", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(payload) });
        }
        photoCache.clear();
        location.hash = "#/dashboard";
      } catch {
        const err = document.getElementById("form-error");
        err.textContent = "Could not save. Please check the title, description and price.";
        err.classList.remove("hidden");
      }
    });

    document.getElementById("delete-btn")?.addEventListener("click", async () => {
      if (!confirm("Delete this item?")) return;
      await api(`items?id=eq.${id}`, { method: "DELETE" });
      photoCache.delete(Number(id));
      location.hash = "#/dashboard";
    });
  }

  async function route() {
    setMenu(false);
    if (!homeView || !appView) return;
    const { path } = parseRoute();
    const isAppRoute = path === "/signin" || path === "/dashboard" || path.startsWith("/dashboard/") || path.startsWith("/items/");
    if (!isAppRoute) {
      showHome();
      applySiteContent(siteContent);
      if (!items.length) {
        try { await loadItems(); } catch {
          const count = document.getElementById("item-count");
          if (count) count.textContent = `Items could not be loaded just now. Please call ${siteContent.phone}.`;
        }
      } else {
        renderLists();
      }
      const section = (location.hash || "").replace(/^#\/?/, "");
      if (section && document.getElementById(section)) {
        document.getElementById(section).scrollIntoView();
      }
      return;
    }
    const itemMatch = path.match(/^\/items\/(\d+)$/);
    if (itemMatch) return renderItem(itemMatch[1]);
    if (path === "/signin") return renderSignIn();
    if (path === "/dashboard") return renderDashboard();
    if (path === "/dashboard/content") return renderContentEditor();
    if (path === "/dashboard/items/new") return renderEditor();
    const editMatch = path.match(/^\/dashboard\/items\/(\d+)\/edit$/);
    if (editMatch) return renderEditor(editMatch[1]);
    showHome();
  }

  menuBtn?.addEventListener("click", () => setMenu(!navPanel.classList.contains("open")));
  navPanel?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.getElementById("filters")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    category = btn.getAttribute("data-category");
    renderFilters();
    renderLists();
  });

  const social = document.getElementById("social-links");
  if (social && SOCIAL.facebook) {
    social.innerHTML = `<a href="${escapeHtml(SOCIAL.facebook)}">Facebook</a>`;
  }

  async function boot() {
    await loadSiteContent();
    if (homeView) {
      window.addEventListener("hashchange", route);
      await route();
    }
  }

  boot();
})();
