import { Link } from "react-router-dom";
import { Button, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ArrowForward from "@mui/icons-material/ArrowForward";
import ExpandMore from "@mui/icons-material/ExpandMore";
import useProducts from "../hooks/useProducts";
import LoadState from "../components/LoadState";
import ProductList from "../components/ProductList";
import { Cover } from "../components/ProductCard";
const faq = [
  [
    "Как найти книгу?",
    "В каталоге введите часть названия или фамилии автора. Выбор можно уточнить по жанру, цене, наличию и переплёту.",
  ],
  [
    "Как получить скидку?",
    "Введите POLKA10 в корзине. Промокод уменьшит стоимость всех книг ещё на 10 % после скидок на отдельные издания.",
  ],
  [
    "Как оформить заявку?",
    "Добавьте книги в корзину, выберите количество и нажмите «Оформить заявку». Можно также заказать одну книгу с её страницы. Это учебный магазин, оплата и отправка данных не выполняются.",
  ],
  [
    "Что сохраняется в браузере?",
    "Корзина, избранное, тема, отзывы и черновик заявки остаются на этом устройстве. После успешного оформления черновик удаляется. Используйте вымышленные контакты.",
  ],
];
export function FAQ({ full = false }) {
  const Title = full ? "h1" : "h2";
  return (
    <section className="faq">
      <Title>Часто задаваемые вопросы</Title>
      {faq.map(([q, a]) => (
        <Accordion key={q} disableGutters elevation={0}>
          <AccordionSummary expandIcon={<ExpandMore />}>{q}</AccordionSummary>
          <AccordionDetails>{a}</AccordionDetails>
        </Accordion>
      ))}
    </section>
  );
}
export default function HomePage() {
  const resource = useProducts();
  return (
    <LoadState resource={resource}>
      {(items) => (
        <>
          <section className="hero">
            <div>
              <div className="eyebrow">Независимый книжный магазин</div>
              <h1>
                Что почитать
                <br />
                <em>сегодня?</em>
              </h1>
              <p>От загадок старого Лондона до далёких планет. Выберите книгу для следующего вечера.</p>
              <Button component={Link} to="/catalog" variant="contained" endIcon={<ArrowForward />}>
                Открыть каталог
              </Button>
            </div>
            <div className="art">
              <div className="fan">
                {[7, 6, 5]
                  .map((id) => items.find((p) => p.id === id))
                  .filter(Boolean)
                  .map((p) => (
                    <Link key={p.id} to={"/catalog/" + p.id}>
                      <Cover product={p} />
                    </Link>
                  ))}
              </div>
              <span aria-hidden="true">✦</span>
            </div>
          </section>
          <section>
            <div className="row section-heading">
              <h2>Популярные книги</h2>
              <Link to="/popular">Смотреть все →</Link>
            </div>
            <ProductList products={items.filter((p) => p.popular).slice(0, 4)} />
          </section>
          <FAQ />
        </>
      )}
    </LoadState>
  );
}
