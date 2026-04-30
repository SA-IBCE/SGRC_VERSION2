import {
  CssBaseline,
  Box,
  Container,
  Divider,
  Avatar,
  Stack,
  Typography,
  Paper,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import Grid from '@mui/material/Grid';

import { ButtonNotFound } from '@/components';
import theme from '@/themes/login';

const PRIMARY_COLOR = '#386c5c';
const PRIMARY_DARK = '#183a31';
const PRIMARY_DARKER = '#10241f';
const WHITE = '#FFFFFF';
const ACCENT_COLOR = '#d7b56d';

export default function NotFoundPage() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        component="main"
        sx={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          px: 2,
          py: 4,
          background: `
            linear-gradient(135deg, rgba(16, 36, 31, 0.96), rgba(56, 108, 92, 0.88)),
            radial-gradient(circle at 18% 15%, rgba(215, 181, 109, 0.20), transparent 34%),
            radial-gradient(circle at 85% 80%, rgba(255, 255, 255, 0.12), transparent 38%)
          `,
        }}
      >
        <Container maxWidth="md" disableGutters>
          <Paper
            elevation={16}
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: 4,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.45)',
              boxShadow: '0 24px 70px rgba(10, 31, 25, 0.45)',
            }}
          >
            <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack
                  spacing={2.5}
                  sx={{
                    textAlign: { xs: 'center', md: 'left' },
                  }}
                >
                  <Typography
                    sx={{
                      color: ACCENT_COLOR,
                      fontSize: { xs: 13, sm: 14 },
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Página no encontrada
                  </Typography>

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 1.5, sm: 2.5 }}
                    alignItems="center"
                    justifyContent={{ xs: 'center', md: 'flex-start' }}
                  >
                    <Typography
                      component="h1"
                      sx={{
                        color: PRIMARY_DARKER,
                        fontSize: { xs: 82, sm: 100, md: 118 },
                        lineHeight: 0.9,
                        fontWeight: 900,
                        letterSpacing: '-0.08em',
                      }}
                    >
                      404
                    </Typography>

                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        borderColor: PRIMARY_COLOR,
                        borderRightWidth: 3,
                        borderRadius: 999,
                      }}
                    />

                    <Divider
                      sx={{
                        display: { xs: 'block', sm: 'none' },
                        width: 72,
                        mx: 'auto',
                        borderColor: PRIMARY_COLOR,
                        borderBottomWidth: 3,
                        borderRadius: 999,
                      }}
                    />

                    <Typography
                      component="h2"
                      sx={{
                        color: PRIMARY_DARKER,
                        fontSize: { xs: 28, sm: 34, md: 42 },
                        lineHeight: 1.1,
                        fontWeight: 800,
                        letterSpacing: '-0.04em',
                      }}
                    >
                      Page not found
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      color: 'rgba(16, 36, 31, 0.72)',
                      fontSize: { xs: 16, sm: 18 },
                      lineHeight: 1.6,
                      maxWidth: 580,
                      mx: { xs: 'auto', md: 0 },
                    }}
                  >
                    La página que estás buscando no existe, fue movida o ya no
                    se encuentra disponible. Puedes regresar al inicio e intentar
                    nuevamente.
                  </Typography>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Stack
                  spacing={3}
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: 4,
                    background: `
                      linear-gradient(180deg, rgba(56, 108, 92, 0.10), rgba(56, 108, 92, 0.04))
                    `,
                    border: '1px solid rgba(56, 108, 92, 0.16)',
                  }}
                >
                  <Avatar
                    alt="logo"
                    src="/assets/IBCE.png"
                    sx={{
                      width: 92,
                      height: 92,
                      bgcolor: '#386c5c',
                      border: `2px solid ${PRIMARY_COLOR}`,
                      boxShadow: '0 12px 28px rgba(56,108,92,0.22)',
                    }}
                    className="logo"
                  />

                  <Typography
                    sx={{
                      color: PRIMARY_COLOR,
                      fontWeight: 700,
                      fontSize: 15,
                      textAlign: 'center',
                    }}
                  >
                    Ruta no disponible
                  </Typography>

                  <ButtonNotFound />
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}