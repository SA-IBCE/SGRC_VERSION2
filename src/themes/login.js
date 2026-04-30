'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: "#34153b",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            backgroundImage: "linear-gradient(#34153b, #34153b, #674568)",
          },
        },
      },
    },
  });

export default theme;
