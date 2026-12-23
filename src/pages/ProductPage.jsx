import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button, TextField, Rating, Alert } from "@mui/material";
import useProducts from "../hooks/useProducts";
import LoadState from "../components/LoadState";
import { FavoriteButton, Buy, Price, Cover } from "../components/ProductCard";
import { categories, rating } from "../utils/productUtils";
import { useShop } from "../Shop";
import NotFoundPage from "./NotFoundPage";

function Reviews({ product }) {
  const { reviews, addReview } = useShop();
  const [name, setName] = useState(""),
    [text, setText] = useState(""),
    [stars, setStars] = useState(0);
  const [message, setMessage] = useState(null);
  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !text.trim() || !stars) {
      setMessage("Укажите имя, оценку и текст отзыва.");
      return;
    }
    addReview(product.id, { name: name.trim(), text: text.trim(), stars });
    setName("");
    setText("");
    setStars(0);
    setMessage("ok");
  }
  return (
    <section>
      <h2>Отзывы читателей</h2>
      <div className="split">
        <div>
          {[...(reviews[product.id] || []), ...product.reviews].map((r, i) => (
            <article className="review" key={i}>
              <strong>
                {r.name} · {r.stars} из 5
              </strong>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <form className="panel stack" onSubmit={submit}>
          <h3>Оставить отзыв</h3>
          <TextField
            label="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            slotProps={{ htmlInput: { maxLength: 40 } }}
          />
          <Rating
            name="stars"
            value={stars}
            onChange={(_, v) => setStars(v || 0)}
            getLabelText={(n) => n + " из 5"}
          />
          <TextField
            label="Отзыв"
            multiline
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            slotProps={{ htmlInput: { maxLength: 800 } }}
          />
          {message && (
            <Alert severity={message === "ok" ? "success" : "error"}>
              {message === "ok" ? "Отзыв сохранён в этом браузере." : message}
            </Alert>
          )}
          <Button type="submit" variant="contained">
            Добавить отзыв
          </Button>
        </form>
      </div>
    </section>
  );
}
export default function ProductPage() {
  const { productId } = useParams();
  const resource = useProducts(productId);
  const { reviews } = useShop();
  return (
    <LoadState resource={resource}>
      {(p) =>
        p ? (
          <>
            <Link className="under" to="/catalog">
              ← Назад в каталог
            </Link>
            <article className="detail">
              <div className={"stage " + p.category}>
                <Cover product={p} large />
                <FavoriteButton product={p} />
              </div>
              <div>
                <div className="row">
                  <Link className="under" to={"/category/" + p.category}>
                    {categories[p.category]}
                  </Link>
                  <span className="rating">★ {rating(p, reviews[p.id]).toFixed(1)} из 5</span>
                </div>
                <h1>{p.title}</h1>
                <p className="muted">{p.author}</p>
                <p>{p.description}</p>
                <dl>
                  {[
                    ["Первая публикация", p.year],
                    ["Переплёт", p.binding],
                    ["Наличие", p.isAvailable ? "В наличии" : "Нет в наличии"],
                  ].map(([label, v]) => (
                    <div key={label} className="row">
                      <dt>{label}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="actions">
                  <Price product={p} />
                  <Buy product={p} />
                  {p.isAvailable && (
                    <Button component={Link} to={"/order?book=" + p.id}>
                      Купить сразу
                    </Button>
                  )}
                </div>
              </div>
            </article>
            <Reviews key={p.id} product={p} />
          </>
        ) : (
          <NotFoundPage product />
        )
      }
    </LoadState>
  );
}
