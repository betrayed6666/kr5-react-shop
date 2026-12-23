import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  filterProducts,
  cartSummary,
  price,
  rating,
} from "../src/utils/productUtils.js";
import { validateOrderForm, emptyDraft } from "../src/utils/formValidation.js";
import { getProducts, getProductById } from "../src/api/productsApi.js";
const data = JSON.parse(
  readFileSync(new URL("../public/products.json", import.meta.url), "utf8"),
);
const options = { query: "", limit: Infinity };
test("12 книг с локальными обложками", () => {
  assert.equal(data.length, 12);
  for (const p of data)
    assert.ok(existsSync(new URL("../public" + p.image, import.meta.url)));
});
test("Поиск по словам названия и фамилии с фильтром жанра", () => {
  assert.deepEqual(
    filterProducts(data, {
      ...options,
      query: " ГЕРБЕРТ  дюна ",
      category: "fiction",
    }).map((p) => p.id),
    [5],
  );
});
test("Сортировка учитывает скидку и ограничение цены", () => {
  const list = filterProducts(data, {
    ...options,
    limit: 1000,
    available: true,
    sort: "asc",
  });
  assert.ok(list.length > 1);
  assert.ok(
    list.every(
      (p, i) =>
        p.isAvailable &&
        price(p) <= 1000 &&
        (!i || price(list[i - 1]) <= price(p)),
    ),
  );
});
test("Промокод и исключение недоступных книг", () => {
  const result = cartSummary(data, { 5: 2, 8: 1, 999: 1 }, true);
  assert.equal(result.rows.length, 1);
  assert.equal(result.total, 2089.8);
  assert.equal(result.discount, 232.2);
});
test("Новая оценка меняет среднее", () =>
  assert.equal(rating(data[0], [{ stars: 2 }]), 4));
test("Пустая форма, неверные контакты и короткий комментарий", () => {
  assert.equal(Object.keys(validateOrderForm(emptyDraft)).length, 5);
  const valid = {
    choice: "1",
    name: "Иван",
    phone: "+7 (999) 000-00-00",
    email: "test@example.org",
    consent: true,
    comment: "",
  };
  assert.deepEqual(validateOrderForm(valid), {});
  assert.deepEqual(
    Object.keys(
      validateOrderForm({
        ...valid,
        email: "abc",
        phone: "123",
        comment: "тест",
      }),
    ),
    ["email", "phone", "comment"],
  );
});
test("Получение одной книги и неизвестный номер", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(data));
  assert.equal((await getProductById("5")).title, "Дюна");
  assert.equal(await getProductById(999), null);
});
test("Ошибка HTTP", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 503 }),
  );
  await assert.rejects(getProducts(), /503/);
});
test("Дублирующиеся идентификаторы", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json([data[0], data[0]]),
  );
  await assert.rejects(getProducts(), /формат/);
});
