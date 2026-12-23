import { createTheme } from "@mui/material/styles";
export function muiTheme(dark) {
  return createTheme({
    palette: {
      mode: dark ? "dark" : "light",
      primary: { main: dark ? "#96dfbc" : "#165342" },
      background: { default: dark ? "#131f1b" : "#fffefa", paper: dark ? "#1e2e28" : "#ffffff" },
      text: { primary: dark ? "#f7f5eb" : "#192f29", secondary: dark ? "#c5cfc9" : "#51605a" },
    },
    typography: {
      fontFamily: "Manrope, Arial, sans-serif",
      button: { textTransform: "none", fontWeight: 750 },
    },
    shape: { borderRadius: 13 },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { minHeight: 44, paddingInline: 18 } },
      },
      MuiTextField: { defaultProps: { fullWidth: true } },
      MuiCard: { defaultProps: { elevation: 0 } },
    },
  });
}
