import { useEffect, useMemo } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { muiTheme } from "./theme/muiTheme";
import { useShop } from "./Shop";
import Header from "./components/Header";
import HomePage, { FAQ } from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";
export default function App() {
  const { dark } = useShop();
  const theme = useMemo(() => muiTheme(dark), [dark]);
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Полка — книжный магазин";
  }, [pathname]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className={dark ? "app dark" : "app"}>
        <a href="#main" className="skip">
          Перейти к содержанию
        </a>
        <Header />
        <main className="wrap" id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage key="catalog" />} />
            <Route path="/category/:category" element={<CatalogPage key={pathname} />} />
            <Route path="/popular" element={<CatalogPage key="hits" mode="hits" />} />
            <Route path="/favorites" element={<CatalogPage key="saved" mode="saved" />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order" element={<OrderPage key={search} />} />
            <Route path="/faq" element={<FAQ full />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer>
          <div className="wrap row">
            <strong>Полка · 2026</strong>
            <Link to="/catalog">Каталог</Link>
            <Link to="/faq">Частые вопросы</Link>
            <Link to="/order">Заявка</Link>
            <span>Учебный магазин</span>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}
