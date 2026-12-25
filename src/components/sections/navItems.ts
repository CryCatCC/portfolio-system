/** Сторінки журналу, на які ведуть шапка й футер. `id` збігається з хешем адреси. */
export const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

/** Яка сторінка журналу поточна за хешем адреси: без хешу чи з невідомим це обкладинка. */
export function currentPageId(hash: string) {
  return navItems.some((item) => item.id === hash) ? hash : "cover";
}
