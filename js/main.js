(() => {
  "use strict";
  const t = document.querySelector(".menu-toggle"),
    n = document.querySelector("#primary-nav");
  if (t && n) {
    const close = () => {
      t.setAttribute("aria-expanded", "false");
      t.setAttribute("aria-label", "Open navigation");
      n.classList.remove("is-open");
    };
    t.addEventListener("click", () => {
      const o = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(o));
      t.setAttribute("aria-label", o ? "Close navigation" : "Open navigation");
      n.classList.toggle("is-open", o);
    });
    n.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    window.addEventListener("resize", () => {
      if (innerWidth > 800) close();
    });
  }
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
  document.querySelectorAll(".detail-dialog").forEach((d) => {
    d.querySelectorAll("[data-dialog-close]").forEach((b) =>
      b.addEventListener("click", () => d.close()),
    );
    d.addEventListener("click", (e) => {
      if (e.target === d) d.close();
    });
  });
  const box = document.querySelector("#lightbox");
  if (!box) return;
  const items = [...document.querySelectorAll("[data-gallery-src]")],
    im = box.querySelector("img"),
    cap = box.querySelector("figcaption"),
    closeBtn = box.querySelector(".lightbox-close");
  let i = 0,
    focus = null;
  const show = (k) => {
    i = (k + items.length) % items.length;
    im.src = items[i].dataset.gallerySrc;
    im.alt = items[i].dataset.galleryAlt || "";
    cap.textContent = im.alt;
  };
  const close = () => {
    box.hidden = true;
    document.body.style.overflow = "";
    if (focus) focus.focus();
  };
  items.forEach((x, k) =>
    x.addEventListener("click", () => {
      focus = x;
      show(k);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }),
  );
  closeBtn.addEventListener("click", close);
  box
    .querySelector(".lightbox-prev")
    .addEventListener("click", () => show(i - 1));
  box
    .querySelector(".lightbox-next")
    .addEventListener("click", () => show(i + 1));
  box.addEventListener("click", (e) => {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
})();
