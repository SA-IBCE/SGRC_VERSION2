'use client';

import * as React from 'react';
import RouterLink from 'next/link';
import { usePathname } from 'next/navigation';

import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';

import { isNavItemActive } from '@/lib/is-nav-item-active';
import { Logo } from '@/components/core/logo';

import { navIcons } from './nav-icons';

const PRIMARY_COLOR = '#386c5c';
const WHITE = '#FFFFFF';
const ACCENT_COLOR = '#d7b56d';

export function BaseSideNav({ navItems }) {
  const pathname = usePathname();
  const buildDate = process.env.NEXT_PUBLIC_BUILD_DATE?.slice(0, 10) ?? 'N/A';

  return (
    <>
      {/* Header */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          p: 2,
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          component={RouterLink}
          href="/"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 54,
            height: 54,
            borderRadius: 3,
            backgroundColor: 'rgba(255,255,255,0.10)',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.22)',
            backdropFilter: 'blur(12px)',
            textDecoration: 'none',
            flex: '0 0 auto',
          }}
        >
          <Logo urlImage="/assets/IBCE.png" height={42} width={42} />
        </Box>

        <Box
          component={RouterLink}
          href="/"
          sx={{
            display: 'inline-flex',
            flexDirection: 'column',
            textDecoration: 'none',
            minWidth: 0,
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: WHITE,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            IBCE
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: 'rgba(255,255,255,0.58)',
              fontWeight: 500,
              lineHeight: 1.3,
            }}
          >
            Servicios Administrativos
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      {/* Navigation */}
      <Box
        component="nav"
        sx={{
          flex: '1 1 auto',
          p: '12px',
          overflowY: 'auto',
          position: 'relative',
          zIndex: 1,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        }}
      >
        <RenderNavItems items={navItems} pathname={pathname} />
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      {/* Footer */}
      <Stack spacing={2} sx={{ p: '12px', position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            borderRadius: 3,
            p: 1.5,
            backgroundColor: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 10px 28px rgba(0,0,0,0.18)',
          }}
        >
          <Typography color="rgba(255,255,255,0.62)" variant="body2">
            <b>Version:</b> Alpha:v1
          </Typography>

          <Typography color="rgba(255,255,255,0.50)" variant="body2">
            <b>Last updated:</b> {buildDate}
          </Typography>
        </Box>
      </Stack>
    </>
  );
}

function RenderNavItems({ items = [], pathname, level = 0 }) {
  return (
    <Stack
      component="ul"
      spacing={0.75}
      sx={{
        listStyle: 'none',
        m: 0,
        p: 0,
      }}
    >
      {items.map((item) => (
        <NavItem
          key={item.key}
          item={item}
          pathname={pathname}
          level={level}
        />
      ))}
    </Stack>
  );
}

function NavItem({ item, pathname, level = 0 }) {
  const {
    title,
    href,
    icon,
    disabled,
    external,
    matcher,
    children: childItems = [],
  } = item;

  const hasChildren = childItems.length > 0;
  const childActive = hasActiveChild(childItems, pathname);

const active = isItemActive({
  disabled,
  external,
  href,
  matcher,
  pathname,
  level,
});

const shouldAutoOpen = childActive && pathname !== '/';

const itemIsActive = active || shouldAutoOpen;

const [open, setOpen] = React.useState(shouldAutoOpen);

React.useEffect(() => {
  if (shouldAutoOpen) {
    setOpen(true);
  }

  if (pathname === '/') {
    setOpen(false);
  }
}, [shouldAutoOpen, pathname]);

  const Icon = icon ? navIcons[icon] : null;

  const handleToggle = () => {
    if (disabled) return;
    setOpen((prev) => !prev);
  };

  return (
    <li>
      <Box
        {...getItemProps({
          href,
          external,
          disabled,
          hasChildren,
          onToggle: handleToggle,
          open,
        })}
        sx={{
          width: '100%',
          alignItems: 'center',
          appearance: 'none',
          border: 0,
          borderRadius: '14px',
          color: itemIsActive
            ? 'var(--NavItem-active-color)'
            : 'var(--NavItem-color)',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          flex: '0 0 auto',
          font: 'inherit',
          gap: 1,
          minHeight: 44,
          px: 1.5,
          py: 0.75,
          pl: `${16 + level * 18}px`,
          position: 'relative',
          textAlign: 'left',
          textDecoration: 'none',
          whiteSpace: 'nowrap',
          background: itemIsActive
            ? 'var(--NavItem-active-background)'
            : 'transparent',
          opacity: disabled ? 0.55 : 1,
          overflow: 'hidden',
          transition:
            'background 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',

          ...(itemIsActive && {
            boxShadow: '0 12px 28px rgba(56, 108, 92, 0.34)',
          }),

          ...(itemIsActive && {
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 4,
              height: 24,
              borderRadius: '0 999px 999px 0',
              backgroundColor: ACCENT_COLOR,
            },
          }),

          '&:hover': {
            background: itemIsActive
              ? 'var(--NavItem-active-background)'
              : 'var(--NavItem-hover-background)',
            color: WHITE,
            transform: disabled ? 'none' : 'translateX(2px)',
          },

          '&:focus-visible': {
            outline: `2px solid ${ACCENT_COLOR}`,
            outlineOffset: 2,
          },
        }}
      >
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            justifyContent: 'center',
            flex: '0 0 auto',
            minWidth: 24,
          }}
        >
          {Icon ? (
            <Icon
              fill={
                itemIsActive
                  ? 'var(--NavItem-icon-active-color)'
                  : 'var(--NavItem-icon-color)'
              }
              fontSize="var(--icon-fontSize-md)"
              weight={itemIsActive ? 'fill' : undefined}
            />
          ) : null}
        </Box>

        <Box sx={{ flex: '1 1 auto', minWidth: 0 }}>
          <Typography
            component="span"
            sx={{
              color: 'inherit',
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: itemIsActive ? 700 : 500,
              lineHeight: '28px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </Typography>
        </Box>

        {hasChildren ? (
          <Box
            sx={{
              alignItems: 'center',
              color: 'inherit',
              display: 'flex',
              flex: '0 0 auto',
              opacity: 0.85,
              transition: 'transform 0.2s ease',
            }}
          >
            {open ? (
              <KeyboardArrowDownRoundedIcon fontSize="small" />
            ) : (
              <KeyboardArrowRightRoundedIcon fontSize="small" />
            )}
          </Box>
        ) : null}
      </Box>

      {hasChildren ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <Box
            sx={{
              mt: 0.75,
              ml: 1.2,
              pl: 1,
              borderLeft: '1px solid rgba(255,255,255,0.10)',
            }}
          >
            <RenderNavItems
              items={childItems}
              pathname={pathname}
              level={level + 1}
            />
          </Box>
        </Collapse>
      ) : null}
    </li>
  );
}

function getItemProps({
  href,
  external,
  disabled,
  hasChildren,
  onToggle,
  open,
}) {
  if (disabled) {
    return {
      component: 'button',
      type: 'button',
      disabled: true,
      'aria-disabled': true,
    };
  }

  if (hasChildren) {
    return {
      component: 'button',
      type: 'button',
      onClick: onToggle,
      'aria-expanded': open,
    };
  }

  if (href) {
    return {
      component: external ? 'a' : RouterLink,
      href,
      target: external ? '_blank' : undefined,
      rel: external ? 'noreferrer' : undefined,
    };
  }

  return {
    component: 'button',
    type: 'button',
  };
}

function isItemActive({ disabled, external, href, matcher, pathname, level = 0 }) {
  if (disabled || external || !href) {
    return false;
  }

  if (matcher) {
    try {
      return matcher(pathname);
    } catch {
      return false;
    }
  }

  /**
   * Solo el item principal Inicio puede estar activo con "/".
   * Esto evita que hijos con href "/" se marquen activos.
   */
  if (href === '/') {
    return level === 0 && pathname === '/';
  }

  return pathname === href || pathname?.startsWith(`${href}/`);
}

function hasActiveChild(items = [], pathname) {
  return items.some((item) => {
    const active = isItemActive({
      disabled: item.disabled,
      external: item.external,
      href: item.href,
      matcher: item.matcher,
      pathname,
      level: 1,
    });

    if (active) {
      return true;
    }

    if (item.children?.length) {
      return hasActiveChild(item.children, pathname);
    }

    return false;
  });
}