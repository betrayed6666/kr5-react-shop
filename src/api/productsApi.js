// Точка подключения сервера. Сейчас обе операции читают локальный JSON.
export async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Сервер ответил кодом " + response.status);
  return response.json();
}
export async function getProducts(signal) {
  const data = await requestJson("./products.json", signal);
  if (
    !Array.isArray(data) ||
    data.some(
      (p) =>
        !p ||
        !Number.isInteger(p.id) ||
        typeof p.title !== "string" ||
        typeof p.author !== "string" ||
        !Number.isFinite(p.price) ||
        !Array.isArray(p.reviews) ||
        typeof p.isAvailable !== "boolean" ||
        typeof p.image !== "string",
    ) ||
    new Set(data.map((p) => p.id)).size !== data.length
  )
    throw new Error("Некорректный формат каталога");
  return data;
}
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((p) => String(p.id) === String(productId)) ?? null;
}
