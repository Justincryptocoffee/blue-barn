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

  const homeView = document.getElementById("home-view");
  const appView = document.getElementById("app-view");
  const menuBtn = document.getElementById("menu-btn");
  const navPanel = document.getElementById("nav-panel");
  const photoCache = new Map();
  let items = [];
  let category = "All";
  let ownerSecret = localStorage.getItem(SECRET_KEY) || "";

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
    homeView.classList.remove("hidden");
    appView.classList.add("hidden");
    appView.innerHTML = "";
    document.title = "Blue Barn Campbells Creek — Fresh eggs, tomatoes, potatoes and vintage goods";
  }

  function showApp(html) {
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
        <a class="btn btn-solid" href="tel:+61450734059">Call 0450 734 059</a>
        <a class="btn btn-outline" href="mailto:hello@bluebarn.com.au">Email the barn</a>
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
        <p class="muted">Manage barn listings. Staff access only.</p>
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

  async function renderDashboard() {
    if (!(await requireOwner())) return;
    document.title = "Owner dashboard — Blue Barn";
    const rows = await api("items?select=id,name,category,price,status,created_at&order=created_at.desc");
    showApp(`
      <div class="toolbar">
        <h1>Owner dashboard</h1>
      </div>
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
    document.getElementById("signout-btn").addEventListener("click", () => {
      ownerSecret = "";
      localStorage.removeItem(SECRET_KEY);
      location.hash = "#/";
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
    const { path } = parseRoute();
    const isAppRoute = path === "/signin" || path === "/dashboard" || path.startsWith("/dashboard/") || path.startsWith("/items/");
    if (!isAppRoute) {
      showHome();
      if (!items.length) {
        try { await loadItems(); } catch {
          const count = document.getElementById("item-count");
          if (count) count.textContent = "Items could not be loaded just now. Please call 0450 734 059.";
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

  window.addEventListener("hashchange", route);
  route();
})();
