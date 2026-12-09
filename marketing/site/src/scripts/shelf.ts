/**
 * Section 003's shelf: four cassette spines that act as tabs. The open one
 * stands first with its card beside it; the others keep their numbered order.
 * Arrow keys move along the shelf, Enter or Space opens the tape in focus.
 */
const TRAVEL = 280;
const SETTLE = 280;
const LIFT = -12;
const EASE = "cubic-bezier(0.2, 0, 0, 1)";

export function bindShelf() {
  document.querySelectorAll<HTMLElement>("[data-shelf]").forEach((shelf) => {
    if (shelf.dataset.bound) return;
    shelf.dataset.bound = "true";

    const tabs = [...shelf.querySelectorAll<HTMLButtonElement>("[role=tab]")];
    const cards = [...shelf.querySelectorAll<HTMLElement>("[role=tabpanel]")];
    if (tabs.length === 0 || tabs.length !== cards.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let open = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));

    /** The order the spines stand in: the open one first, then by number. */
    const standing = () => [tabs[open], ...tabs.filter((_, index) => index !== open)];

    function select(index: number) {
      if (index === open) return;
      const before = new Map(tabs.map((tab) => [tab, tab.getBoundingClientRect()]));
      const upright = getComputedStyle(shelf).flexDirection === "row";

      open = index;
      tabs.forEach((tab, at) => {
        tab.setAttribute("aria-selected", at === open ? "true" : "false");
        tab.tabIndex = at === open ? 0 : -1;
      });
      cards.forEach((card, at) => card.toggleAttribute("data-active", at === open));

      const card = cards[open];
      if (reducedMotion.matches) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
        return;
      }

      // The chosen tape lifts, travels to the front and settles; the rest slide to their places.
      tabs.forEach((tab, at) => {
        const from = before.get(tab);
        if (!from) return;
        const to = tab.getBoundingClientRect();
        const dx = from.left - to.left;
        const dy = from.top - to.top;
        if (at === open) {
          const lift = upright ? LIFT : 0;
          tab.animate(
            [
              { transform: `translate(${dx}px, ${dy + lift}px)`, easing: EASE },
              { transform: `translate(0, ${lift}px)`, offset: TRAVEL / (TRAVEL + SETTLE), easing: EASE },
              { transform: "translate(0, 0)" },
            ],
            { duration: TRAVEL + SETTLE },
          );
        } else if (dx !== 0 || dy !== 0) {
          tab.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], { duration: TRAVEL, easing: EASE });
        }
      });
      card.animate([{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1 }], { duration: TRAVEL + SETTLE, easing: "ease-out" });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(index));
      tab.addEventListener("keydown", (event) => {
        const row = standing();
        const at = row.indexOf(tab);
        let next: HTMLButtonElement | undefined;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = row[(at + 1) % row.length];
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = row[(at - 1 + row.length) % row.length];
        else if (event.key === "Home") next = row[0];
        else if (event.key === "End") next = row[row.length - 1];
        if (!next) return;
        event.preventDefault();
        next.focus();
      });
    });
  });
}
