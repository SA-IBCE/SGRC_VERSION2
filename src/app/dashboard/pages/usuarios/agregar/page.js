import * as React from 'react';
import Grid from '@mui/material/Grid';

//import { config } from '@/config';

//export const metadata = { title: `Overview | Dashboard | ${config.site.name}` };

export default function Page() {
  return (
    <Grid container spacing={3}>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <h1>Agregar usuario</h1>
      </Grid>

    </Grid>
  );
}
