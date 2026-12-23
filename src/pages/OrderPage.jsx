import { useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button, MenuItem, Checkbox, FormControlLabel, Alert, FormHelperText } from "@mui/material";
import { useShop } from "../Shop";
import { cartSummary, money, price } from "../utils/productUtils";
import { emptyDraft, validateOrderForm } from "../utils/formValidation";
import FormField from "../components/FormField";
import useStored from "../hooks/useStored";
import useProducts from "../hooks/useProducts";
import LoadState from "../components/LoadState";

function OrderForm({ products }) {
  const [params] = useSearchParams();
  const { cart, promo, clearCart } = useShop();
  const { rows, total } = cartSummary(products, cart, promo);
  const [draft, setDraft, failed] = useStored("polka.draft.v5", null, (d) =>
    Object.keys(emptyDraft).every((k) => typeof d[k] === "string"),
  );
  const choices = products
    .filter((p) => p.isAvailable)
    .map((p) => ({ value: String(p.id), label: p.title + " · " + money(price(p)), amount: price(p) }));
  if (rows.length) choices.unshift({ value: "cart", label: "Вся корзина · " + money(total), amount: total });
  const [formData, setFormData] = useState(() => {
    const desired = params.has("cart") ? "cart" : (params.get("book") ?? draft?.choice);
    return {
      ...emptyDraft,
      ...draft,
      consent: false,
      choice: choices.some((x) => x.value === desired) ? desired : "",
    };
  });
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const { name, email, phone, choice, comment } = formData;
    setDraft(name || email || phone || choice || comment ? { name, email, phone, choice, comment } : null);
  }, [formData, setDraft]);
  function change(event) {
    const { name, value, checked } = event.target;
    setFormData((old) => ({ ...old, [name]: name === "consent" ? checked : value }));
  }
  const errors = validateOrderForm(formData);
  const field = (name) => ({
    name,
    value: formData[name],
    onChange: change,
    disabled: sending,
    error: attempted ? errors[name] : undefined,
  });
  function reset() {
    setFormData({ ...emptyDraft, consent: false });
    setAttempted(false);
    setDraft(null);
  }
  function submit(event) {
    event.preventDefault();
    setAttempted(true);
    if (sending || Object.keys(errors).length) return;
    const chosen = choices.find((c) => c.value === formData.choice);
    if (!chosen) return;
    setSending(true);
    timer.current = setTimeout(() => {
      setSuccess("Заявка на сумму " + money(chosen.amount) + " подготовлена. Данные не отправлены.");
      if (chosen.value === "cart") clearCart();
      reset();
      setSending(false);
    }, 650);
  }
  if (success)
    return (
      <>
        <Alert severity="success">{success}</Alert>
        <Button component={Link} to="/catalog">
          Вернуться в каталог
        </Button>
      </>
    );
  return (
    <form className="panel stack order" noValidate onSubmit={submit}>
      <Alert severity="info">
        Учебная заявка без оплаты. Черновик хранится на этом устройстве. Используйте вымышленные контакты.
      </Alert>
      {failed && <Alert severity="warning">Черновик не удалось сохранить.</Alert>}
      <FormField select label="Книга или корзина" {...field("choice")}>
        {choices.map((c) => (
          <MenuItem key={c.value} value={c.value}>
            {c.label}
          </MenuItem>
        ))}
      </FormField>
      {formData.choice === "cart" && (
        <div>
          {rows.map((p) => (
            <div key={p.id}>
              {p.title} × {p.qty}
            </div>
          ))}
          {promo && <strong>Промокод POLKA10 учтён</strong>}
        </div>
      )}
      <FormField label="Имя" {...field("name")} />
      <FormField label="Электронная почта" type="email" {...field("email")} />
      <FormField label="Телефон" type="tel" hint="+7 (900) 000-00-00" {...field("phone")} />
      <FormField
        label="Комментарий"
        multiline
        rows={3}
        hint="Необязательно, от 10 символов"
        {...field("comment")}
      />
      <div>
        <FormControlLabel
          control={
            <Checkbox
              required
              name="consent"
              checked={formData.consent}
              onChange={change}
              disabled={sending}
              inputProps={{ "aria-describedby": "consent-help" }}
            />
          }
          label="Согласен на обработку данных"
        />
        <FormHelperText error id="consent-help">
          {attempted && errors.consent}
        </FormHelperText>
      </div>
      <div className="actions">
        <Button disabled={sending} variant="contained" type="submit">
          {sending ? "Подготовка…" : "Отправить заявку"}
        </Button>
        <Button disabled={sending} onClick={reset}>
          Очистить
        </Button>
      </div>
    </form>
  );
}
export default function OrderPage() {
  const resource = useProducts();
  return (
    <div className="order-wrap">
      <h1>Оформление заявки</h1>
      <LoadState resource={resource}>{(products) => <OrderForm products={products} />}</LoadState>
    </div>
  );
}
