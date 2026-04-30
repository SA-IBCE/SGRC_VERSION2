'use client';

import { useEffect, useState } from 'react';
import {
  Avatar,
  Button,
  Typography,
  Container,
  Paper,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Divider,
  Alert,
  CircularProgress,
  Stack,
} from '@mui/material';
import {
  Google,
  PersonOutline,
  LockOutlined,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import { useSpring, animated } from '@react-spring/web';
import { useSession, signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const PRIMARY_COLOR = '#386c5c';
const WHITE = '#FFFFFF';
const ACCENT_COLOR = '#d7b56d';
const SOFT_GREEN = '#e8f2ee';

export default function Login() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loadingCredentials, setLoadingCredentials] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/');
    }
  }, [session, status, router]);

  const fadeIn = useSpring({
    opacity: 1,
    from: { opacity: 0 },
    config: { tension: 150, friction: 15 },
  });

  const slideUp = useSpring({
    transform: 'translateY(0)',
    from: { transform: 'translateY(50px)' },
    config: { tension: 170, friction: 20 },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError('');
  };

  const handleCredentialsLogin = async (event) => {
    event.preventDefault();

    if (!form.username.trim() || !form.password.trim()) {
      setError('Ingresa tu usuario y contraseña.');
      return;
    }

    try {
      setLoadingCredentials(true);
      setError('');

      const response = await signIn('credentials', {
        username: form.username,
        password: form.password,
        redirect: false,
        callbackUrl: '/',
      });

      if (response?.error) {
        setError('Usuario o contraseña incorrectos.');
        return;
      }

      router.push(response?.url || '/');
    } catch (err) {
      setError('Ocurrió un error al iniciar sesión.');
    } finally {
      setLoadingCredentials(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoadingGoogle(true);
      await signIn('google', { callbackUrl: '/' });
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        overscrollBehavior: 'none',
        backgroundImage: 'url(/background-login.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            `linear-gradient(135deg, rgba(56,108,92,0.92), rgba(18,38,32,0.78)),` +
            `radial-gradient(circle at 20% 10%, rgba(215,181,109,0.18), transparent 45%),` +
            `radial-gradient(circle at 85% 90%, rgba(255,255,255,0.14), transparent 55%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Centered content */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          p: 2,
        }}
      >
        <Container maxWidth="xs" disableGutters>
          <animated.div style={slideUp}>
            <animated.div style={fadeIn}>
              <Paper
                elevation={14}
                sx={{
                  width: '100%',
                  maxWidth: 380,
                  mx: 'auto',
                  p: { xs: 3, sm: 4 },
                  borderRadius: 4,
                  textAlign: 'center',
                  backgroundColor: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255,255,255,0.55)',
                  boxShadow: '0 24px 70px rgba(10, 31, 25, 0.45)',
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    mx: 'auto',
                    mb: 2,
                    borderRadius: 2,
                    display: 'grid',
                    placeItems: 'center',
                    background: `linear-gradient(135deg, ${PRIMARY_COLOR}, #24483d)`,
                    boxShadow: '0 12px 28px rgba(56,108,92,0.35)',
                  }}
                >
                  <Avatar alt="Remy Sharp" src="/assets/IBCE.png" variant="square" sx={{ width: 45, height: 45 }} />
                </Box>

                <Typography
                  variant="h4"
                  sx={{
                    color: PRIMARY_COLOR,
                    mb: 0.5,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                  }}
                >
                  IBCE SGRC
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'rgba(31,41,55,0.72)',
                    mb: 3,
                    fontWeight: 500,
                  }}
                >
                  Servicios Administrativos IBCE, S.A. de C.V.
                </Typography>

                {error && (
                  <Alert
                    severity="error"
                    sx={{
                      mb: 2,
                      textAlign: 'left',
                      borderRadius: 2,
                    }}
                  >
                    {error}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleCredentialsLogin}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      name="username"
                      label="Usuario"
                      placeholder="Ingresa tu usuario"
                      value={form.username}
                      onChange={handleChange}
                      autoComplete="username"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutline sx={{ color: PRIMARY_COLOR }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          backgroundColor: '#f8faf9',
                          '& fieldset': {
                            borderColor: 'rgba(56,108,92,0.28)',
                          },
                          '&:hover fieldset': {
                            borderColor: PRIMARY_COLOR,
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: PRIMARY_COLOR,
                            borderWidth: 2,
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: PRIMARY_COLOR,
                        },
                      }}
                    />

                    <TextField
                      fullWidth
                      name="password"
                      label="Contraseña"
                      placeholder="Ingresa tu contraseña"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      autoComplete="current-password"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlined sx={{ color: PRIMARY_COLOR }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              edge="end"
                              onClick={() => setShowPassword((prev) => !prev)}
                              aria-label="Mostrar u ocultar contraseña"
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          backgroundColor: '#f8faf9',
                          '& fieldset': {
                            borderColor: 'rgba(56,108,92,0.28)',
                          },
                          '&:hover fieldset': {
                            borderColor: PRIMARY_COLOR,
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: PRIMARY_COLOR,
                            borderWidth: 2,
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: PRIMARY_COLOR,
                        },
                      }}
                    />

                    <Button
                      fullWidth
                      type="submit"
                      variant="contained"
                      disabled={loadingCredentials}
                      sx={{
                        py: 1.35,
                        mt: 0.5,
                        borderRadius: 2.5,
                        textTransform: 'none',
                        fontWeight: 700,
                        background: `linear-gradient(135deg, ${PRIMARY_COLOR}, #24483d)`,
                        boxShadow: '0 12px 28px rgba(56,108,92,0.32)',
                        '&:hover': {
                          background: `linear-gradient(135deg, #2f5d50, #1f3f36)`,
                          boxShadow: '0 14px 32px rgba(56,108,92,0.42)',
                        },
                        '&.Mui-disabled': {
                          background: 'rgba(56,108,92,0.45)',
                          color: WHITE,
                        },
                      }}
                    >
                      {loadingCredentials ? (
                        <CircularProgress size={22} sx={{ color: WHITE }} />
                      ) : (
                        'Iniciar sesión'
                      )}
                    </Button>
                  </Stack>
                </Box>

                <Divider
                  sx={{
                    my: 3,
                    color: 'rgba(31,41,55,0.55)',
                    '&::before, &::after': {
                      borderColor: 'rgba(56,108,92,0.18)',
                    },
                  }}
                >
                  o
                </Divider>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={
                    loadingGoogle ? (
                      <CircularProgress size={18} sx={{ color: PRIMARY_COLOR }} />
                    ) : (
                      <Google />
                    )
                  }
                  onClick={handleGoogleLogin}
                  disabled={loadingGoogle}
                  sx={{
                    py: 1.3,
                    borderRadius: 2.5,
                    textTransform: 'none',
                    fontWeight: 700,
                    borderColor: 'rgba(56,108,92,0.45)',
                    color: PRIMARY_COLOR,
                    backgroundColor: SOFT_GREEN,
                    '&:hover': {
                      borderColor: PRIMARY_COLOR,
                      backgroundColor: 'rgba(56,108,92,0.12)',
                    },
                  }}
                >
                  Continuar con Google
                </Button>

                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    mt: 3,
                    color: 'rgba(31,41,55,0.56)',
                  }}
                >
                  Acceso seguro para usuarios autorizados
                </Typography>
              </Paper>
            </animated.div>
          </animated.div>
        </Container>
      </Box>
    </Box>
  );
}