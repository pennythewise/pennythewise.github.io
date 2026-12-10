// Ticks each project's checks in one by one as its card scrolls into view.
// Without JavaScript, or with reduced motion, everything is simply shown.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js");

  document.querySelectorAll(".receipt").forEach(function (r) {
    r.querySelectorAll("li").forEach(function (li, i) {
      li.style.transitionDelay = (i * 110) + "ms";
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.35 });

  document.querySelectorAll(".receipt").forEach(function (r) { io.observe(r); });
})();
