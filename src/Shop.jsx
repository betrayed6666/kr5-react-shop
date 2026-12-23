import { createContext, useContext, useState } from "react";
import { Snackbar, Alert } from "@mui/material";
import useStored from "./hooks/useStored";
export const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);
const blank = { cart: {}, favorites: [], reviews: {}, promo: false, dark: false };
function valid(saved) {
  return (
    typeof saved.dark === "boolean" &&
    typeof saved.promo === "boolean" &&
    Array.isArray(saved.favorites) &&
    saved.favorites.every(Number.isInteger) &&
    saved.cart &&
    !Array.isArray(saved.cart) &&
    typeof saved.cart === "object" &&
    Object.entries(saved.cart).every(
      ([id, n]) => /^\d+$/.test(id) && Number.isInteger(n) && n > 0 && n <= 99,
    ) &&
    saved.reviews &&
    typeof saved.reviews === "object" &&
    Object.values(saved.reviews).every(
      (list) =>
        Array.isArray(list) &&
        list.every(
          (r) =>
            typeof r.name === "string" &&
            typeof r.text === "string" &&
            Number.isInteger(r.stars) &&
            r.stars >= 1 &&
            r.stars <= 5,
        ),
    )
  );
}
export default function ShopProvider({ children }) {
  const [shop, setShop, failed] = useStored("polka.shop.v5", blank, valid);
  const [message, setMessage] = useState("");
  const count = Object.values(shop.cart).reduce((a, b) => a + b, 0);
  function quantity(id, value) {
    setShop((prev) => {
      const cart = { ...prev.cart };
      if (value <= 0) delete cart[id];
      else cart[id] = Math.min(99, value);
      return { ...prev, cart, promo: prev.promo && Object.keys(cart).length > 0 };
    });
  }
  function add(p) {
    if (!p.isAvailable) return;
    const n = shop.cart[p.id] || 0;
    quantity(p.id, n + 1);
    setMessage(n >= 99 ? "Не более 99 экземпляров" : "В корзине «" + p.title + "» · " + (n + 1) + " шт.");
  }
  function favorite(id) {
    setShop((s) => ({
      ...s,
      favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id],
    }));
  }
  function addReview(id, item) {
    setShop((s) => ({ ...s, reviews: { ...s.reviews, [id]: [item, ...(s.reviews[id] || [])] } }));
  }
  const context = {
    ...shop,
    count,
    quantity,
    add,
    favorite,
    addReview,
    clearCart: () => setShop((s) => ({ ...s, cart: {}, promo: false })),
    toggleTheme: () => setShop((s) => ({ ...s, dark: !s.dark })),
    setPromo: (promo) => setShop((s) => ({ ...s, promo })),
  };
  return (
    <ShopContext.Provider value={context}>
      {failed && (
        <Alert severity="warning">Хранилище браузера недоступно. Изменения действуют до перезагрузки.</Alert>
      )}
      {children}
      <Snackbar
        key={message}
        open={!!message}
        message={message}
        autoHideDuration={2200}
        onClose={() => setMessage("")}
      />
    </ShopContext.Provider>
  );
}
