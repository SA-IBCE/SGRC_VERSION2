import * as React from 'react';
import Grid from '@mui/material/Grid';

//import { config } from '@/config';

//export const metadata = { title: `Overview | Dashboard | ${config.site.name}` };

export default function CambiaContrasena() {
  return (
    <Grid container spacing={3}>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <h1>Cambiar contraseña</h1>
      </Grid>

    </Grid>
  );
}
