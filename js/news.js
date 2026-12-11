(() => {
  "use strict";
  const data = [
    {
      id: "welcome",
      title: "Welcome to the JPG website",
      category: "Organization",
      date: "Sample update",
      summary:
        "Explore our purpose, meet the team, and find ways to participate.",
      body: "This site introduces JPG and gathers organization information. Content remains sample material until verified.",
    },
    {
      id: "activity-info",
      title: "Activity information will be shared here",
      category: "Activities",
      date: "Sample notice",
      summary: "Check for future schedules and program notices.",
      body: "Publish schedules, venues, and participation details after confirmation.",
    },
    {
      id: "member-updates",
      title: "Member updates and resources",
      category: "For members",
      date: "Sample notice",
      summary: "A place for member reminders and resources.",
      body: "Replace with approved member information and links.",
    },
    {
      id: "community",
      title: "Community initiatives",
      category: "Activities",
      date: "Sample feature",
      summary: "Learn how JPG activities can support campus connection.",
      body: "This example is not a claim that an activity occurred.",
    },
  ];
  const $ = (id) => document.getElementById(id),
    list = $("news-list"),
    search = $("news-search"),
    cat = $("news-category"),
    empty = $("news-empty");
  if (!list || !search || !cat) return;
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
  function open(x) {
    $("news-dialog-category").textContent = x.category;
    $("news-dialog-date").textContent = x.date;
    $("news-dialog-title").textContent = x.title;
    $("news-dialog-body").textContent = x.body;
    $("news-dialog").showModal();
  }
  function render() {
    const q = search.value.trim().toLowerCase(),
      c = cat.value.toLowerCase(),
      found = data.filter(
        (x) =>
          (c === "all" || x.category.toLowerCase() === c) &&
          (x.title + " " + x.category + " " + x.summary + " " + x.body)
            .toLowerCase()
            .includes(q),
      );
    list.innerHTML = found
      .map(
        (x) =>
          '<article class="news-item"><span class="tag">' +
          esc(x.category) +
          "</span><div><h3>" +
          esc(x.title) +
          "</h3><p>" +
          esc(x.summary) +
          "</p><small>" +
          esc(x.date) +
          '</small></div><button class="text-link" type="button" data-news="' +
          x.id +
          '">Read more →</button></article>',
      )
      .join("");
    empty.hidden = found.length > 0;
    $("news-count").textContent =
      found.length +
      " sample " +
      (found.length === 1 ? "announcement" : "announcements") +
      " shown";
  }
  [search, cat].forEach((el) =>
    el.addEventListener(el === search ? "input" : "change", render),
  );
  $("news-reset").addEventListener("click", () => {
    search.value = "";
    cat.value = "all";
    render();
    search.focus();
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("[data-news]");
    if (b) open(data.find((x) => x.id === b.dataset.news));
  });
  document
    .querySelectorAll(".news-open")
    .forEach((b) =>
      b.addEventListener("click", () =>
        open(data.find((x) => x.id === b.dataset.newsId)),
      ),
    );
  render();
})();
