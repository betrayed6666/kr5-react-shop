import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button, Pagination, useMediaQuery, Drawer, IconButton } from "@mui/material";
import Tune from "@mui/icons-material/Tune";
import Close from "@mui/icons-material/Close";
import ProductList from "../components/ProductList";
import CatalogControls, { Choice } from "../components/CatalogControls";
import LoadState from "../components/LoadState";
import useProducts from "../hooks/useProducts";
import { filterProducts, categories } from "../utils/productUtils";
import { useShop } from "../Shop";
import NotFoundPage from "./NotFoundPage";
const initial = { query: "", sort: "default", binding: "", category: "", available: false, limit: 1300 };
export default function CatalogPage({ mode = "all" }) {
  const { category } = useParams();
  const { favorites, reviews } = useShop();
  const resource = useProducts();
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const mobile = useMediaQuery("(max-width: 979px)");
  if (category && !Object.hasOwn(categories, category)) return <NotFoundPage />;
  const title =
    categories[category] || { all: "Каталог книг", hits: "Популярные книги", saved: "Избранное" }[mode];
  function change(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }
  const controls = (
    <CatalogControls
      fixed={category}
      state={filters}
      onChange={change}
      reset={() => {
        setFilters(initial);
        setPage(1);
      }}
    />
  );
  return (
    <>
      <h1>{title}</h1>
      <nav className="genres" aria-label="Жанры">
        {Object.entries({ all: "Все книги", ...categories }).map(([key, name]) => (
          <Button
            key={key}
            component={Link}
            to={key === "all" ? "/catalog" : "/category/" + key}
            variant={(category || mode) === key ? "contained" : "outlined"}
          >
            {name}
          </Button>
        ))}
      </nav>
      <LoadState resource={resource}>
        {(products) => {
          const pool = products.filter((p) =>
            mode === "hits" ? p.popular : mode === "saved" ? favorites.includes(p.id) : true,
          );
          const visibleProducts = filterProducts(
            pool,
            { ...filters, category: category || filters.category },
            reviews,
          );
          const count = Math.ceil(visibleProducts.length / 6);
          const current = Math.min(page, count || 1);
          return (
            <div className="catalog">
              {mobile ? (
                <Drawer open={open} onClose={() => setOpen(false)}>
                  <div className="drawer">
                    <div className="row">
                      <h2>Фильтры</h2>
                      <IconButton aria-label="Закрыть" onClick={() => setOpen(false)}>
                        <Close />
                      </IconButton>
                    </div>
                    {controls}
                    <Button fullWidth variant="contained" onClick={() => setOpen(false)}>
                      Показать · {visibleProducts.length}
                    </Button>
                  </div>
                </Drawer>
              ) : (
                <aside className="filters">
                  <h2>Фильтры</h2>
                  {controls}
                </aside>
              )}
              <section>
                <div className="row sortbar">
                  <h2 aria-live="polite">Найдено книг: {visibleProducts.length}</h2>
                  {mobile && (
                    <Button startIcon={<Tune />} onClick={() => setOpen(true)}>
                      Фильтры
                    </Button>
                  )}
                  <Choice
                    name="sort"
                    label="Сортировка"
                    value={filters.sort}
                    onChange={change}
                    options={{
                      default: "По умолчанию",
                      asc: "Сначала дешевле",
                      desc: "Сначала дороже",
                      name: "По названию",
                      stars: "По рейтингу",
                    }}
                  />
                </div>
                <ProductList
                  products={visibleProducts.slice((current - 1) * 6, current * 6)}
                  empty={
                    !pool.length && mode === "saved"
                      ? "В избранном пока пусто. Нажмите на сердце рядом с обложкой."
                      : undefined
                  }
                />
                {count > 1 && (
                  <Pagination
                    page={current}
                    count={count}
                    color="primary"
                    onChange={(_, v) => {
                      setPage(v);
                      window.scrollTo(0, 0);
                    }}
                  />
                )}
              </section>
            </div>
          );
        }}
      </LoadState>
    </>
  );
}
