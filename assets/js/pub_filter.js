document.addEventListener("DOMContentLoaded", function () {
  var filterBar = document.querySelector(".pub-filter");
  if (!filterBar) return;

  var chips = Array.prototype.slice.call(filterBar.querySelectorAll(".chip[data-topic]"));
  var items = Array.prototype.slice.call(document.querySelectorAll(".publications ol.bibliography > li"));
  var yearGroups = Array.prototype.slice.call(document.querySelectorAll(".publications h2.bibliography"));
  var yearJumpNav = document.querySelector(".pub-year-jump");

  // 1. Add reverse chronological numbering (total down to 1) in a clean left gutter on /publications/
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

  // 2. Build quick year-jump strip from h2.bibliography headings
  var yearLinks = {};
  if (yearJumpNav && yearGroups.length > 1) {
    var label = document.createElement("span");
    label.className = "pub-year-label";
    label.textContent = "Jump to year:";
    yearJumpNav.appendChild(label);

    yearGroups.forEach(function (heading) {
      var yr = (heading.textContent || "").trim();
      if (!yr) return;
      heading.id = "year-" + yr;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pub-year-link";
      btn.textContent = yr;
      btn.addEventListener("click", function () {
        heading.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      yearJumpNav.appendChild(btn);
      yearLinks[yr] = btn;
    });
  }

  function itemTopics(li) {
    var row = li.querySelector("[data-keywords]");
    if (!row) return [];
    return (row.getAttribute("data-keywords") || "")
      .split(",")
      .map(function (s) { return s.trim().toLowerCase(); })
      .filter(Boolean);
  }

  // 3. Append accurate counts to each filter chip
  chips.forEach(function (chip) {
    var topic = chip.getAttribute("data-topic");
    var count = topic === "all"
      ? items.length
      : items.filter(function (li) { return itemTopics(li).indexOf(topic) !== -1; }).length;
    var badge = document.createElement("span");
    badge.className = "chip-count";
    badge.textContent = count;
    chip.appendChild(badge);
  });

  function applyFilter(topic) {
    chips.forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-topic") === topic);
    });

    items.forEach(function (li) {
      var show = topic === "all" || itemTopics(li).indexOf(topic.toLowerCase()) !== -1;
      li.classList.toggle("pub-hidden", !show);
    });

    yearGroups.forEach(function (heading) {
      var yr = (heading.textContent || "").trim();
      var list = heading.nextElementSibling;
      if (!list || list.tagName !== "OL") return;
      var visible = list.querySelectorAll("li:not(.pub-hidden)").length;
      heading.classList.toggle("pub-hidden", visible === 0);
      list.classList.toggle("pub-hidden", visible === 0);
      if (yearLinks[yr]) {
        yearLinks[yr].classList.toggle("pub-hidden", visible === 0);
      }
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var topic = chip.getAttribute("data-topic");
      applyFilter(topic);
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (topic === "all") {
          url.searchParams.delete("topic");
        } else {
          url.searchParams.set("topic", topic);
        }
        window.history.replaceState({}, "", url.toString());
      }
    });
  });

  var params = new URLSearchParams(window.location.search);
  var initial = params.get("topic");
  if (initial && chips.some(function (c) { return c.getAttribute("data-topic") === initial; })) {
    applyFilter(initial);
  }
});
