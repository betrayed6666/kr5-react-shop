import { useState } from "react";
import { Link } from "react-router-dom";
import { TextField, Button, IconButton, Alert } from "@mui/material";
import DeleteOutline from "@mui/icons-material/DeleteOutline";
import { cartSummary, price, money } from "../utils/productUtils";
import { useShop } from "../Shop";
import useProducts from "../hooks/useProducts";
import LoadState from "../components/LoadState";
export default function CartPage() {
  const resource = useProducts();
  const { cart, promo, setPromo, quantity, clearCart } = useShop();
  const [code, setCode] = useState(promo ? "POLKA10" : "");
  const [error, setError] = useState(false);
  function apply(e) {
    e.preventDefault();
    if (code.trim().toUpperCase() !== "POLKA10") {
      setError(true);
      return;
    }
    setPromo(true);
    setError(false);
  }
  return (
    <>
      <h1>Корзина</h1>
      <LoadState resource={resource}>
        {(items) => {
          const { rows, subtotal, discount, total } = cartSummary(items, cart, promo);
          if (!rows.length)
            return (
              <>
                <Alert severity="info">В корзине пока нет доступных книг.</Alert>
                <Button component={Link} to="/catalog">
                  В каталог →
                </Button>
              </>
            );
          return (
            <div className="split">
              <div>
                {rows.map((p) => (
                  <article key={p.id} className="cart-item">
                    <img src={p.image} alt={"Обложка «" + p.title + "»"} />
                    <div>
                      <h2>
                        <Link to={"/catalog/" + p.id}>{p.title}</Link>
                      </h2>
                      <p className="muted">{p.author}</p>
                      <div className="actions">
                        <IconButton
                          aria-label={"Уменьшить количество: " + p.title}
                          onClick={() => quantity(p.id, p.qty - 1)}
                        >
                          −
                        </IconButton>
                        <strong>{p.qty}</strong>
                        <IconButton
                          aria-label={"Увеличить количество: " + p.title}
                          disabled={p.qty >= 99}
                          onClick={() => quantity(p.id, p.qty + 1)}
                        >
                          +
                        </IconButton>
                        <IconButton aria-label={"Удалить: " + p.title} onClick={() => quantity(p.id, 0)}>
                          <DeleteOutline />
                        </IconButton>
                      </div>
                      <b>{money(price(p) * p.qty)}</b>
                    </div>
                  </article>
                ))}
                <Button
                  onClick={() => {
                    clearCart();
                    setCode("");
                    setError(false);
                  }}
                >
                  Очистить корзину
                </Button>
              </div>
              <aside className="panel stack">
                <h2>Ваш заказ</h2>
                {promo ? (
                  <Alert
                    severity="success"
                    action={
                      <Button
                        onClick={() => {
                          setPromo(false);
                          setCode("");
                        }}
                      >
                        Снять
                      </Button>
                    }
                  >
                    POLKA10 · скидка 10 %
                  </Alert>
                ) : (
                  <form className="stack" onSubmit={apply}>
                    <TextField
                      label="Промокод"
                      value={code}
                      error={error}
                      helperText={error ? "Промокод не найден" : "Введите POLKA10 для скидки 10 %"}
                      onChange={(e) => {
                        setCode(e.target.value);
                        setError(false);
                      }}
                    />
                    <Button type="submit" variant="outlined">
                      Применить
                    </Button>
                  </form>
                )}
                <span>Книги · {money(subtotal)}</span>
                {promo && <span>Скидка · −{money(discount)}</span>}
                <strong className="total">Итого: {money(total)}</strong>
                <Button component={Link} to="/order?cart=1" variant="contained">
                  Оформить заявку
                </Button>
              </aside>
            </div>
          );
        }}
      </LoadState>
    </>
  );
}
