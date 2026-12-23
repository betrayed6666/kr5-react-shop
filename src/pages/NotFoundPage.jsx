import { Button } from "@mui/material";
import { Link } from "react-router-dom";
export default function NotFoundPage({ product = false }) {
  return (
    <section className="empty">
      <h1>{product ? "Товар не найден" : "404 · Страница не найдена"}</h1>
      <p>{product ? "Такой книги нет в каталоге." : "Проверьте адрес или перейдите к выбору книг."}</p>
      <Button variant="contained" component={Link} to="/catalog">
        Вернуться в каталог
      </Button>
    </section>
  );
}
