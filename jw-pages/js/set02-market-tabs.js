/* 让海外市场开发页的五步工作法标签可点击切换 */
(function () {
  var root = document.querySelector(".jw-svc-market");
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".service-details-step"));
  var panes = Array.prototype.slice.call(root.querySelectorAll(".service-details-approach-panels .w-tab-pane"));
  if (!tabs.length || !panes.length) return;

  function activate(tab) {
    var name = tab.getAttribute("data-w-tab");
    tabs.forEach(function (item) {
      var active = item === tab;
      item.classList.toggle("w--current", active);
      item.classList.toggle("is-current", active);
      var content = item.querySelector(".service-details-step-content");
      if (content) content.classList.toggle("is-raised", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
    panes.forEach(function (pane) {
      pane.classList.toggle("w--tab-active", pane.getAttribute("data-w-tab") === name);
    });
  }

  tabs.forEach(function (tab) {
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", function (event) {
      event.preventDefault();
      activate(tab);
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate(tab);
      }
    });
  });
})();
