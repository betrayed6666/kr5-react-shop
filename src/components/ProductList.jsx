import { Alert } from "@mui/material";
import ProductCard from "./ProductCard";
export default function ProductList({
  products,
  empty = "Ничего не найдено. Измените запрос или сбросьте фильтры.",
}) {
  return products.length ? (
    <div className="books">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  ) : (
    <Alert severity="info">{empty}</Alert>
  );
}
