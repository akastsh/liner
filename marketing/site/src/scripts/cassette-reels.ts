/**
 * Section 004: the reels in the tall cassette's window turn only while the window is on
 * screen. The turning itself is CSS (home.css), which also leaves it off under reduced
 * motion; this only adds and removes `is-playing`.
 */
export function bindCassetteReels() {
  document.querySelectorAll<SVGSVGElement>("[data-cassette-reels]").forEach((reels) => {
    if (reels.dataset.bound) return;
    reels.dataset.bound = "true";

    if (!("IntersectionObserver" in window)) {
      reels.classList.add("is-playing");
      return;
    }
    new IntersectionObserver(([entry]) => {
      reels.classList.toggle("is-playing", entry.isIntersecting);
    }).observe(reels);
  });
}
