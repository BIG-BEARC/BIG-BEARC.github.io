
function kbDocsHome() {
  if (document.body.dataset.slug !== "index") return;
  var el = document.querySelector("[data-kb-home-target]");
  var target = el && el.getAttribute("data-kb-home-target");
  if (target) window.location.replace(target + window.location.hash);
}
document.addEventListener("nav", kbDocsHome);
document.addEventListener("render", kbDocsHome);
