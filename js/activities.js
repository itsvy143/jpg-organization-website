(() => {
  "use strict";
  const data = [
    {
      title: "Leadership Development Seminar",
      category: "Leadership",
      status: "Upcoming",
      image: "leadership",
      date: "Date to be announced",
      description:
        "Sample seminar in communication, teamwork, and decision-making. Schedule and venue are placeholders.",
    },
    {
      title: "Campus Clean-Up Drive",
      category: "Community",
      status: "Upcoming",
      image: "community",
      date: "Date to be announced",
      description:
        "Sample activity focused on caring for shared campus spaces.",
    },
    {
      title: "Student Leadership Orientation",
      category: "Orientation",
      status: "Upcoming",
      image: "assembly",
      date: "Date to be announced",
      description:
        "Sample orientation for students interested in leadership and participation.",
    },
    {
      title: "Community Outreach Program",
      category: "Community",
      status: "Completed",
      image: "outreach",
      date: "Sample completed listing",
      description:
        "Illustrative sample only; not a claim that this activity occurred.",
    },
    {
      title: "Organizational General Assembly",
      category: "Organization",
      status: "Completed",
      image: "assembly",
      date: "Sample completed listing",
      description:
        "Illustrative sample gathering; replace with verified details.",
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
          x.image +
          '.svg" alt=""><span class="tag">' +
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
      " sample " +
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
