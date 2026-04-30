import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import GlobalStyles from '@mui/material/GlobalStyles';

import { SideNav, Navbar } from '@/components';
//import { AgregarUsuario, CambiaContrasena } from '@/app/dashboard/pages';

export default function Layout({ children }) {

const navItems = [
  {
    key: 'inicio',
    title: 'Inicio',
    href: '/',
    icon: 'chart-pie',
  },
  {
    key: 'usuarios',
    title: 'Usuarios',
    icon: 'chart-pie',
    children: [
      {
        key: 'usuarios-listado',
        title: 'Listado de usuarios',
        href: '/usuarios',
        icon: 'chart-pie',
      },
      {
        key: 'usuarios-crear',
        title: 'Crear usuario',
        href: '/dashboard/pages/usuarios/agregar',
        icon: 'chart-pie',
      },
      {
        key: 'cambiar-contrasena',
        title: 'Cambiar contraseña',
        href: '/dashboard/pages/usuarios/cambiarcontrasena',
        icon: 'chart-pie',
      },
    ],
  },
  {
    key: 'notificaciones',
    title: 'Notificaciones',
    icon: 'chart-pie',
    children: [
      {
        key: 'notificaciones-bandeja',
        title: 'Bandeja',
        href: '/notificaciones',
        icon: 'chart-pie',
      },
      {
        key: 'notificaciones-configuracion',
        title: 'Configuración',
        href: '/notificaciones/configuracion',
        icon: 'chart-pie',
      },
    ],
  },
  {
    key: 'avance_procesar',
    title: 'Avance procesar',
    href: '/avance-procesar',
    icon: 'chart-pie',
  },
  {
    key: 'juicios',
    title: 'Juicios',
    icon: 'chart-pie',
    children: [
      {
        key: 'juicios-listado',
        title: 'Listado',
        href: '/juicios',
        icon: 'chart-pie',
      },
      {
        key: 'juicios-nuevo',
        title: 'Nuevo juicio',
        href: '/juicios/nuevo',
        icon: 'chart-pie',
      },
    ],
  },
];

  return (
    <>
      <GlobalStyles
        styles={{
          body: {
            '--MainNav-height': '56px',
            '--MainNav-zIndex': 1000,
            '--SideNav-width': '280px',
            '--SideNav-zIndex': 1100,
            '--MobileNav-width': '320px',
            '--MobileNav-zIndex': 1100,
          },
        }}
      />
      <Box
        sx={{
          bgcolor: 'var(--mui-palette-background-default)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          minHeight: '100%',
        }}
      >
        <SideNav navItems={navItems} />

        <Box sx={{ display: 'flex', flex: '1 1 auto', flexDirection: 'column', pl: { lg: 'var(--SideNav-width)' } }}>
          <Navbar />
          <main>
            <Container maxWidth="xl" sx={{ py: '64px' }}>
              {children}
            </Container>
          </main>
        </Box>
     
      </Box>
    </>
  );
}
