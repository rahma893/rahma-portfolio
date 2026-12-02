function statusClass(status) {
  if (status === "In Progress") return "status status--progress";
  return "status status--planned";
}

function initRoadmap() {
  var root = document.getElementById("roadmap-root");
  if (!root) return;

  root.innerHTML = PORTFOLIO.roadmap.map(function (group, groupIdx) {
    var items = group.items.map(function (item, idx) {
      var id = group.id + "-" + idx;
      var panelId = "goal-panel-" + id;
      return (
        '<div class="goal-item" data-goal-item="' + id + '">' +
          '<button class="goal-trigger" type="button" aria-expanded="false" aria-controls="' + panelId + '">' +
            '<span>' + escapeHtml(item.title) + "</span>" +
            '<span class="goal-trigger__right">' +
              '<span class="' + statusClass(item.status) + '">' + escapeHtml(item.status) + "</span>" +
              '<span class="goal-chevron" aria-hidden="true">' + icon("chevron") + "</span>" +
            "</span>" +
          "</button>" +
          '<div class="goal-panel" id="' + panelId + '">' +
            '<div class="goal-panel__inner"><p>' + escapeHtml(item.detail) + "</p></div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<article class="roadmap-card reveal" style="--stagger:' + groupIdx + '">' +
        '<div class="roadmap-card__head">' +
          "<h3>" + escapeHtml(group.title) + "</h3>" +
          (group.badge ? '<span class="badge">' + escapeHtml(group.badge) + "</span>" : "") +
        "</div>" +
        items +
      "</article>"
    );
  }).join("");

  root.addEventListener("click", function (event) {
    var trigger = event.target.closest(".goal-trigger");
    if (!trigger) return;
    var item = trigger.closest(".goal-item");
    if (!item) return;
    var willOpen = !item.classList.contains("is-open");

    // Close siblings smoothly for a clean compact view
    Array.prototype.forEach.call(root.querySelectorAll(".goal-item.is-open"), function (openItem) {
      openItem.classList.remove("is-open");
      var btn = openItem.querySelector(".goal-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    if (willOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
}
