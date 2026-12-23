import {
  Button,
  TextField,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Slider,
} from "@mui/material";
import { categories, money } from "../utils/productUtils";
export function Choice({ name, label, value, options, onChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel id={name + "-label"}>{label}</InputLabel>
      <Select
        labelId={name + "-label"}
        id={name}
        value={value}
        label={label}
        onChange={(e) => onChange(name, e.target.value)}
      >
        {Object.entries(options).map(([v, text]) => (
          <MenuItem key={v} value={v}>
            {text}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
export default function CatalogControls({ state, onChange, reset, fixed }) {
  return (
    <div className="controls">
      <TextField
        type="search"
        label="Книга или автор"
        value={state.query}
        onChange={(e) => onChange("query", e.target.value)}
      />
      {!fixed && (
        <Choice
          name="category"
          label="Жанр"
          value={state.category || "all"}
          options={{ all: "Все жанры", ...categories }}
          onChange={(k, v) => onChange(k, v === "all" ? "" : v)}
        />
      )}
      <Choice
        name="binding"
        label="Переплёт"
        value={state.binding || "all"}
        options={{ all: "Любой", Мягкий: "Мягкий", Твёрдый: "Твёрдый" }}
        onChange={(k, v) => onChange(k, v === "all" ? "" : v)}
      />
      <div>
        Цена до {money(state.limit)}
        <Slider
          min={400}
          max={1300}
          step={10}
          value={state.limit}
          aria-label="Максимальная цена"
          onChange={(_, v) => onChange("limit", v)}
        />
      </div>
      <FormControlLabel
        control={
          <Checkbox checked={state.available} onChange={(e) => onChange("available", e.target.checked)} />
        }
        label="Только в наличии"
      />
      <Button variant="outlined" onClick={reset}>
        Сбросить фильтры
      </Button>
    </div>
  );
}
