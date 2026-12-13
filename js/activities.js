(() => {
  "use strict";
  const data = [
    {
      title: "JPG Booth Activities",
      category: "Organization",
      status: "Completed",
      image: "jpg-booth.jpg",
      imageAlt: "Students gathered at the JPG booth during a campus event.",
      date: "Date to be confirmed",
      description: "Activities presented at the JPG organization booth.",
    },
    {
      title: "JPG Booth Games",
      category: "Organization",
      status: "Completed",
      image: "activity1.jpg",
      imageAlt: "A cup-toss game and activity materials at the JPG booth.",
      date: "Date to be confirmed",
      description: "Games held at the JPG organization booth.",
    },
    {
      title: "ML Tournament",
      category: "Organization",
      status: "Completed",
      image: "IT-Month.jpg",
      imageAlt: "Students playing mobile games together at an indoor event.",
      date: "Date to be confirmed",
      description: "Highlight of the IT Month Celebration.",
    },
    {
      title: "IT Month Celebration",
      category: "Organization",
      status: "Completed",
      image: "it_month.jpg",
      imageAlt: "Students gathered on a campus field for an IT Month activity.",
      date: "December 1-4, 2026",
      description: "Laro ng Lahi.",
    },
    {
      title: "Mr. & Ms. EVSU CC 2026",
      category: "Organization",
      status: "Completed",
      image: "mr_and_ms_evsu.jpg",
      imageAlt: "Pageant participants posing in formal attire with awards.",
      date: "Date to be confirmed",
      description:
        "JPG Male Representative won as Mr. EVSU CC 2026, while the Female Representative as 2nd Runner-up.",
    },
  ];
  const $ = (id) => document.getElementById(id),
    grid = $("activity-grid"),
    search = $("activity-search"),
    cat = $("activity-category"),
    stat = $("activity-status"),
    empty = $("activity-empty");
  if (!grid || !search || !cat || !stat) return;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  function render() {
    const q = search.value.trim().toLowerCase(),
      c = cat.value.toLowerCase(),
      st = stat.value.toLowerCase(),
      found = data.filter(
        (x) =>
          (c === "all" || x.category.toLowerCase() === c) &&
          (st === "all" || x.status.toLowerCase() === st) &&
          (x.title + " " + x.category + " " + x.description)
            .toLowerCase()
            .includes(q),
      );
    grid.innerHTML = found
      .map(
        (x) =>
          '<article class="activity-card"><img src="assets/activities/' +
          esc(x.image) +
          '" alt="' +
          esc(x.imageAlt) +
          '"><span class="tag">' +
          esc(x.category) +
          " · " +
          esc(x.status) +
          "</span><h3>" +
          esc(x.title) +
          "</h3><p>" +
          esc(x.description) +
          '</p><button class="text-link" type="button" data-activity="' +
          esc(x.title) +
          '">View details →</button></article>',
      )
      .join("");
    grid.classList.add("activity-results");
    empty.hidden = found.length > 0;
    $("activity-count").textContent =
      found.length +
      " " +
      (found.length === 1 ? "activity" : "activities") +
      " shown";
  }
  [search, cat, stat].forEach((el) =>
    el.addEventListener(el === search ? "input" : "change", render),
  );
  $("activity-reset").addEventListener("click", () => {
    search.value = "";
    cat.value = "all";
    stat.value = "all";
    render();
    search.focus();
  });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-activity]");
    if (!b) return;
    const x = data.find((a) => a.title === b.dataset.activity),
      d = $("activity-dialog");
    $("activity-dialog-title").textContent = x.title;
    $("activity-dialog-category").textContent = x.category + " · " + x.status;
    $("activity-dialog-meta").textContent = x.date;
    $("activity-dialog-description").textContent = x.description;
    d.showModal();
  });
  render();
})();
