export const emptyDraft = { name: "", email: "", phone: "", comment: "", choice: "" };
export function validateOrderForm(data) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = "Укажите имя минимум из двух символов.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(data.email.trim()))
    errors.email = "Введите адрес вида name@example.ru.";
  if (!/^(\+7|7|8)\d{10}$/.test(data.phone.replace(/[\s()-]/g, "")))
    errors.phone = "Введите 11 цифр с кодом +7 или 8.";
  if (data.comment.trim() && data.comment.trim().length < 10)
    errors.comment = "Введите хотя бы 10 символов или оставьте поле пустым.";
  if (!data.choice) errors.choice = "Выберите книгу или корзину.";
  if (!data.consent) errors.consent = "Подтвердите согласие на обработку данных.";
  return errors;
}
