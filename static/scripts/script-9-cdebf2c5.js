
function kbBoardInit() {
  document.querySelectorAll(".kb-board").forEach(function (board) {
    var saved = null;
    try { saved = localStorage.getItem("kb-view"); } catch (e) {}
    if (saved === "list" || saved === "grid") board.dataset.view = saved;
    var buttons = board.querySelectorAll(".kb-view-toggle button");
    buttons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.view === board.dataset.view);
      btn.addEventListener("click", function () {
        board.dataset.view = btn.dataset.view;
        try { localStorage.setItem("kb-view", btn.dataset.view); } catch (e) {}
        buttons.forEach(function (b) {
          b.classList.toggle("active", b.dataset.view === board.dataset.view);
        });
      });
    });
  });
}
document.addEventListener("nav", kbBoardInit);
document.addEventListener("render", kbBoardInit);
