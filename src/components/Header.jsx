import { useState } from "react";
import { AppBar, IconButton, Badge, Drawer } from "@mui/material";
import { NavLink, Link } from "react-router-dom";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import Close from "@mui/icons-material/Close";
import { useShop } from "../Shop";
export default function Header() {
  const [open, setOpen] = useState(false);
  const { count, favorites, toggleTheme, dark } = useShop();
  const links = [
    ["/", "Главная"],
    ["/catalog", "Каталог"],
    ["/popular", "Популярное"],
    ["/faq", "Вопросы"],
    ["/order", "Заявка"],
  ];
  const navigation = (
    <nav aria-label="Основное меню">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} onClick={() => setOpen(false)}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className="top">
      <div className="wrap bar">
        <Link to="/" className="logo">
          <svg width="35" height="32" viewBox="0 0 36 32" aria-hidden="true">
            <path fill="currentColor" d="M1 4Q10 3 16 9V31Q10 25 1 26ZM35 4Q26 3 20 9V31Q26 25 35 26Z" />
            <path fill="#d55c37" d="M23 1H30V16L26.5 13L23 16Z" />
          </svg>
          Полка
        </Link>
        {navigation}
        <div className="tools">
          <IconButton aria-label={dark ? "Светлая тема" : "Тёмная тема"} onClick={toggleTheme}>
            {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
          </IconButton>
          <IconButton component={Link} to="/favorites" aria-label={"Избранное, книг: " + favorites.length}>
            <Badge badgeContent={favorites.length} color="primary">
              <FavoriteBorder />
            </Badge>
          </IconButton>
          <IconButton component={Link} to="/cart" aria-label={"Корзина, книг: " + count}>
            <Badge badgeContent={count} color="primary">
              <ShoppingBagOutlined />
            </Badge>
          </IconButton>
          <IconButton className="hamburger" aria-label="Открыть меню" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        </div>
      </div>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <div className="drawer">
          <IconButton aria-label="Закрыть меню" onClick={() => setOpen(false)}>
            <Close />
          </IconButton>
          {navigation}
        </div>
      </Drawer>
    </AppBar>
  );
}
