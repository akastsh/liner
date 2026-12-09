/**
 * Section 002 on a phone: the less-read rows of the file table fold into one
 * "+5 more" line. The fold itself is CSS (home.css); this only flips it.
 */
export function bindTreeFold() {
  const table = document.querySelector<HTMLElement>("[data-tree]");
  const more = document.querySelector<HTMLElement>("[data-tree-more]");
  const button = more?.querySelector<HTMLButtonElement>("[data-tree-toggle]");
  if (!table || !more || !button || button.dataset.bound) return;
  button.dataset.bound = "true";

  button.addEventListener("click", () => {
    const folded = table.toggleAttribute("data-folded");
    more.toggleAttribute("data-open", !folded);
    button.setAttribute("aria-expanded", folded ? "false" : "true");
    button.innerHTML = folded ? 'Show all <span aria-hidden="true">↓</span>' : 'Show fewer <span aria-hidden="true">↑</span>';
  });
}
