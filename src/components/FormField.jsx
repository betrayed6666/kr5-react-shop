import { TextField } from "@mui/material";
export default function FormField({ error, hint, ...props }) {
  return (
    <TextField {...props} required={props.name !== "comment"} error={!!error} helperText={error || hint} />
  );
}
