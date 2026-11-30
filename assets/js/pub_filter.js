document.addEventListener("DOMContentLoaded", function () {
  var filterBar = document.querySelector(".pub-filter");
  if (!filterBar) return;

  var topicButtons = Array.prototype.slice.call(filterBar.querySelectorAll("[data-topic]"));
  var items = Array.prototype.slice.call(document.querySelectorAll(".publications ol.bibliography > li"));
  var yearGroups = Array.prototype.slice.call(document.querySelectorAll(".publications h2.bibliography"));
  var yearContainer = document.querySelector(".pub-year-filter");
  var clearTopicBtn = document.querySelector('[data-clear="topic"]');
  var clearYearBtn = document.querySelector('[data-clear="year"]');

  var activeTopic = null;
  var activeYear = null;
  var yearButtons = [];

  // 1. Add reverse chronological numbering (total down to 1) in a clean left gutter
  var total = items.length;
  var pubWrap = document.querySelector(".publications");
  if (pubWrap) pubWrap.classList.add("pub-numbered");
  items.forEach(function (li, idx) {
    var num = total - idx;
    var row = li.querySelector(".pub-entry");
    if (row && !row.querySelector(".pub-num-col")) {
      var col = document.createElement("div");
      col.className = "pub-num-col";
      col.textContent = num;
      row.insertBefore(col, row.firstChild);
    }
  });

  function itemTopics(li) {
    var row = li.querySelector("[data-keywords]");
    if (!row) return [];
    return (row.getAttribute("data-keywords") || "")
      .split(",")
      .map(function (s) {
        return s.trim().toLowerCase();
      })
      .filter(Boolean);
  }

  function itemYear(li) {
    var row = li.querySelector("[data-year]");
    return row ? (row.getAttribute("data-year") || "").trim() : "";
  }

  // 2. Build toggleable Year filter buttons from h2.bibliography headings
  if (yearContainer && yearGroups.length > 0) {
    yearGroups.forEach(function (heading) {
      var yr = (heading.textContent || "").trim();
      if (!yr) return;
      heading.id = "year-" + yr;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pub-year-link";
      btn.setAttribute("data-year", yr);
      btn.textContent = yr;
      btn.addEventListener("click", function () {
        // Single-click toggle: clicking active year unselects it
        activeYear = activeYear === yr ? null : yr;
        applyFilters(true);
      });
      yearContainer.appendChild(btn);
      yearButtons.push(btn);
    });
  }

  // 3. Populate topic counts (respecting active year filter when set)
  function updateCounts() {
    topicButtons.forEach(function (btn) {
      var topic = btn.getAttribute("data-topic");
      var count = items.filter(function (li) {
        var yearOk = !activeYear || itemYear(li) === activeYear;
        return yearOk && itemTopics(li).indexOf(topic) !== -1;
      }).length;
      var badge = btn.querySelector(".pub-side-count");
      if (badge) badge.textContent = count;
      btn.classList.toggle("is-empty", count === 0 && activeTopic !== topic);
    });

    yearButtons.forEach(function (btn) {
      var yr = btn.getAttribute("data-year");
      var count = items.filter(function (li) {
        var topicOk = !activeTopic || itemTopics(li).indexOf(activeTopic) !== -1;
        return topicOk && itemYear(li) === yr;
      }).length;
      btn.classList.toggle("is-empty", count === 0 && activeYear !== yr);
    });
  }

  function syncUrl() {
    if (!(window.history && window.history.replaceState)) return;
    var url = new URL(window.location.href);
    if (activeTopic) url.searchParams.set("topic", activeTopic);
    else url.searchParams.delete("topic");
    if (activeYear) url.searchParams.set("year", activeYear);
    else url.searchParams.delete("year");
    window.history.replaceState({}, "", url.toString());
  }

  function applyFilters(updateHistory) {
    topicButtons.forEach(function (btn) {
      var isAct = btn.getAttribute("data-topic") === activeTopic;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });

    yearButtons.forEach(function (btn) {
      var isAct = btn.getAttribute("data-year") === activeYear;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });

    if (clearTopicBtn) clearTopicBtn.classList.toggle("pub-hidden", !activeTopic);
    if (clearYearBtn) clearYearBtn.classList.toggle("pub-hidden", !activeYear);

    items.forEach(function (li) {
      var topicOk = !activeTopic || itemTopics(li).indexOf(activeTopic) !== -1;
      var yearOk = !activeYear || itemYear(li) === activeYear;
      li.classList.toggle("pub-hidden", !(topicOk && yearOk));
    });

    yearGroups.forEach(function (heading) {
      var list = heading.nextElementSibling;
      if (!list || list.tagName !== "OL") return;
      var visible = list.querySelectorAll("li:not(.pub-hidden)").length;
      heading.classList.toggle("pub-hidden", visible === 0);
      list.classList.toggle("pub-hidden", visible === 0);
    });

    updateCounts();
    if (updateHistory) syncUrl();
  }

  // Single-click toggle on every topic button (clicking active topic unselects it)
  topicButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var topic = btn.getAttribute("data-topic");
      activeTopic = activeTopic === topic ? null : topic;
      applyFilters(true);
    });
  });

  if (clearTopicBtn) {
    clearTopicBtn.addEventListener("click", function () {
      activeTopic = null;
      applyFilters(true);
    });
  }

  if (clearYearBtn) {
    clearYearBtn.addEventListener("click", function () {
      activeYear = null;
      applyFilters(true);
    });
  }

  // Restore ?topic= and/or ?year= query params on load
  var params = new URLSearchParams(window.location.search);
  var initTopic = params.get("topic");
  var initYear = params.get("year");
  if (initTopic && topicButtons.some(function (b) { return b.getAttribute("data-topic") === initTopic; })) {
    activeTopic = initTopic;
  }
  if (initYear && yearButtons.some(function (b) { return b.getAttribute("data-year") === initYear; })) {
    activeYear = initYear;
  }

  applyFilters(false);
});
