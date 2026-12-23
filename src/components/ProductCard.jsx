import { Link } from "react-router-dom";
import { Card, Button, IconButton } from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import AddShoppingCart from "@mui/icons-material/AddShoppingCart";
import { useShop } from "../Shop";
import { price, money, categories, rating } from "../utils/productUtils";
export function Cover({ product: p, large = false }) {
  return (
    <img
      className="cover"
      src={p.image}
      srcSet={p.image.replace(".jpg", "-small.jpg") + " 250w, " + p.image + " 415w"}
      sizes={large ? "(min-width:768px) 310px,190px" : "165px"}
      alt={"Обложка книги «" + p.title + "»"}
    />
  );
}
export function FavoriteButton({ product: p }) {
  const { favorite, favorites } = useShop();
  const on = favorites.includes(p.id);
  return (
    <IconButton
      className="heart"
      aria-label={"Избранное: " + p.title}
      aria-pressed={on}
      onClick={() => favorite(p.id)}
    >
      {on ? <Favorite color="error" /> : <FavoriteBorder />}
    </IconButton>
  );
}
export function Buy({ product: p }) {
  const { cart, add } = useShop();
  return (
    <Button
      startIcon={p.isAvailable ? <AddShoppingCart /> : null}
      variant="contained"
      disabled={!p.isAvailable || cart[p.id] === 99}
      onClick={() => add(p)}
    >
      {!p.isAvailable ? "Нет в наличии" : cart[p.id] ? "В корзине " + cart[p.id] + " шт." : "В корзину"}
    </Button>
  );
}
export function Price({ product: p }) {
  return (
    <span className="price">
      <strong>{money(price(p))}</strong>
      {p.discountPercent > 0 && <del>{money(p.price)}</del>}
    </span>
  );
}
export default function ProductCard({ product: p }) {
  const { reviews } = useShop();
  const target = "/catalog/" + p.id;
  return (
    <Card component="article" className="book">
      <div className={"stage " + p.category}>
        <Link to={target}>
          <Cover product={p} />
        </Link>
        <FavoriteButton product={p} />
        {p.discountPercent > 0 && <span className="discount">−{p.discountPercent}%</span>}
      </div>
      <div className="row meta">
        <Link to={"/category/" + p.category}>{categories[p.category]}</Link>
        <span className="rating">★ {rating(p, reviews[p.id]).toFixed(1).replace(".", ",")}</span>
      </div>
      <h3>
        <Link to={target}>{p.title}</Link>
      </h3>
      <p className="muted">{p.author}</p>
      <div className="row buyline">
        <Price product={p} />
        <Link className="under" to={target}>
          Подробнее
        </Link>
      </div>
      <Buy product={p} />
    </Card>
  );
}
