'use client';

import * as React from 'react';
import { signOut, useSession } from 'next-auth/react';

import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { BellIcon } from '@phosphor-icons/react/dist/ssr/Bell';
import { ListIcon } from '@phosphor-icons/react/dist/ssr/List';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { SignOutIcon } from '@phosphor-icons/react/dist/ssr/SignOut';
import { UserCircleIcon } from '@phosphor-icons/react/dist/ssr/UserCircle';
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';

import { MobileNav } from './mobile-nav';

const PRIMARY_COLOR = '#386c5c';
const PRIMARY_DARK = '#24483d';
const PRIMARY_SOFT = 'rgba(56, 108, 92, 0.10)';
const WHITE = '#FFFFFF';
const TEXT_DARK = '#10241f';

export function Navbar() {
  const [openNav, setOpenNav] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const { data: session } = useSession();

  const openUserMenu = Boolean(anchorEl);

  const userName = session?.user?.name || 'Usuario';
  const userEmail = session?.user?.email || 'usuario@empresa.com';
  const userImage = session?.user?.image || '/assets/avatar.png';

  const handleOpenUserMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleCloseUserMenu();

    await signOut({
      callbackUrl: '/auth/login',
    });
  };

  return (
    <React.Fragment>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 'var(--mui-zIndex-appBar)',
          backgroundColor: 'rgba(255, 255, 255, 0.86)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(56, 108, 92, 0.14)',
          boxShadow: '0 8px 28px rgba(16, 36, 31, 0.08)',
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '68px',
            px: { xs: 2, lg: 3 },
          }}
        >
          {/* Left section */}
          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
            <Tooltip title="Abrir menú">
              <IconButton
                onClick={() => {
                  setOpenNav(true);
                }}
                sx={{
                  display: { lg: 'none' },
                  color: PRIMARY_COLOR,
                  backgroundColor: PRIMARY_SOFT,
                  border: '1px solid rgba(56, 108, 92, 0.16)',
                  '&:hover': {
                    backgroundColor: 'rgba(56, 108, 92, 0.16)',
                  },
                }}
              >
                <ListIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Buscar">
              <IconButton
                sx={{
                  color: PRIMARY_COLOR,
                  backgroundColor: PRIMARY_SOFT,
                  border: '1px solid rgba(56, 108, 92, 0.14)',
                  '&:hover': {
                    backgroundColor: 'rgba(56, 108, 92, 0.16)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <MagnifyingGlassIcon />
              </IconButton>
            </Tooltip>

            <Box sx={{ display: { xs: 'none', md: 'block' }, ml: 1 }}>
              <Typography
                sx={{
                  color: TEXT_DARK,
                  fontWeight: 800,
                  fontSize: 18,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                }}
              >
                Panel administrativo
              </Typography>

              <Typography
                sx={{
                  color: 'rgba(16, 36, 31, 0.58)',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Servicios Administrativos IBCE
              </Typography>
            </Box>
          </Stack>

          {/* Right section */}
          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1.25}>
            <Tooltip title="Contactos">
              <IconButton
                sx={{
                  color: PRIMARY_COLOR,
                  backgroundColor: PRIMARY_SOFT,
                  border: '1px solid rgba(56, 108, 92, 0.14)',
                  '&:hover': {
                    backgroundColor: 'rgba(56, 108, 92, 0.16)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <UsersIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Notificaciones">
              <IconButton
                sx={{
                  color: PRIMARY_COLOR,
                  backgroundColor: PRIMARY_SOFT,
                  border: '1px solid rgba(56, 108, 92, 0.14)',
                  '&:hover': {
                    backgroundColor: 'rgba(56, 108, 92, 0.16)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <Badge
                  badgeContent={4}
                  variant="dot"
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#d7b56d',
                      color: '#d7b56d',
                      boxShadow: `0 0 0 2px ${WHITE}`,
                    },
                  }}
                >
                  <BellIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            <Box
              onClick={handleOpenUserMenu}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                py: 0.5,
                pl: 0.75,
                pr: { xs: 0.75, sm: 1.25 },
                borderRadius: 999,
                cursor: 'pointer',
                backgroundColor: WHITE,
                border: '1px solid rgba(56, 108, 92, 0.16)',
                boxShadow: '0 8px 22px rgba(16, 36, 31, 0.08)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(56, 108, 92, 0.06)',
                  transform: 'translateY(-1px)',
                },
              }}
            >
              <Avatar
                src={userImage}
                alt={userName}
                sx={{
                  width: 38,
                  height: 38,
                  bgcolor: PRIMARY_COLOR,
                  border: `2px solid ${PRIMARY_COLOR}`,
                }}
              />

              <Box sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 0 }}>
                <Typography
                  sx={{
                    color: TEXT_DARK,
                    fontSize: 13,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    maxWidth: 150,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {userName}
                </Typography>

                <Typography
                  sx={{
                    color: 'rgba(16, 36, 31, 0.56)',
                    fontSize: 12,
                    fontWeight: 500,
                    lineHeight: 1.2,
                    maxWidth: 150,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {userEmail}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={openUserMenu}
        onClose={handleCloseUserMenu}
        onClick={handleCloseUserMenu}
        PaperProps={{
          elevation: 8,
          sx: {
            mt: 1.5,
            minWidth: 260,
            borderRadius: 3,
            overflow: 'hidden',
            border: '1px solid rgba(56, 108, 92, 0.14)',
            boxShadow: '0 18px 50px rgba(16, 36, 31, 0.18)',
          },
        }}
        transformOrigin={{
          horizontal: 'right',
          vertical: 'top',
        }}
        anchorOrigin={{
          horizontal: 'right',
          vertical: 'bottom',
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.75,
            background: `linear-gradient(135deg, ${PRIMARY_COLOR}, ${PRIMARY_DARK})`,
            color: WHITE,
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 800,
              lineHeight: 1.2,
            }}
          >
            {userName}
          </Typography>

          <Typography
            sx={{
              mt: 0.25,
              fontSize: 12,
              color: 'rgba(255,255,255,0.76)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {userEmail}
          </Typography>
        </Box>

        <MenuItem
          sx={{
            py: 1.2,
            color: TEXT_DARK,
            '&:hover': {
              backgroundColor: PRIMARY_SOFT,
            },
          }}
        >
          <ListItemIcon>
            <UserCircleIcon size={22} color={PRIMARY_COLOR} />
          </ListItemIcon>
          Mi perfil
        </MenuItem>

        <Divider sx={{ borderColor: 'rgba(56, 108, 92, 0.12)' }} />

        <MenuItem
          onClick={handleLogout}
          sx={{
            py: 1.2,
            color: '#b42318',
            fontWeight: 700,
            '&:hover': {
              backgroundColor: 'rgba(180, 35, 24, 0.08)',
            },
          }}
        >
          <ListItemIcon>
            <SignOutIcon size={22} color="#b42318" />
          </ListItemIcon>
          Cerrar sesión
        </MenuItem>
      </Menu>

      <MobileNav
        onClose={() => {
          setOpenNav(false);
        }}
        open={openNav}
      />
    </React.Fragment>
  );
}