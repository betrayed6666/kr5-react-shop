export const categories = {
  classic: "Классика",
  fiction: "Фантастика",
  detective: "Детективы",
  science: "Нон-фикшн",
};
export const money = (n) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: n % 1 ? 2 : 0,
  }).format(n);
export const price = (p) => Math.round(p.price * (100 - (p.discountPercent || 0))) / 100;
export const rating = (p, reviews = []) => {
  const all = [...p.reviews, ...reviews];
  return all.length ? all.reduce((total, item) => total + item.stars, 0) / all.length : p.rating || 0;
};
const norm = (s) => s.toLowerCase().replaceAll("ё", "е").trim();
export function filterProducts(products, { query, category, sort, available, binding, limit }, reviews = {}) {
  const terms = norm(query).split(/\s+/);
  const items = products.filter(
    (p) =>
      (!category || category === p.category) &&
      (!available || p.isAvailable) &&
      (!binding || binding === p.binding) &&
      price(p) <= limit &&
      terms.every((word) => norm(p.title + " " + p.author).includes(word)),
  );
  const compare = {
    asc: (a, b) => price(a) - price(b),
    desc: (a, b) => price(b) - price(a),
    name: (a, b) => a.title.localeCompare(b.title, "ru"),
    stars: (a, b) => rating(b, reviews[b.id]) - rating(a, reviews[a.id]),
  };
  return compare[sort] ? items.sort(compare[sort]) : items;
}
export function cartSummary(products, cart, promo) {
  const rows = products
    .filter((p) => p.isAvailable && cart[p.id] > 0)
    .map((p) => ({ ...p, qty: cart[p.id] }));
  const cents = rows.reduce((s, p) => s + Math.round(price(p) * 100) * p.qty, 0);
  const discount = promo ? Math.round(cents / 10) : 0;
  return { rows, subtotal: cents / 100, discount: discount / 100, total: (cents - discount) / 100 };
}
