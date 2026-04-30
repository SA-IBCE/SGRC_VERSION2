'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import { BaseSideNav } from './baseSideNav';

const PRIMARY_COLOR = '#386c5c';
const PRIMARY_LIGHT = '#4f8b79';
const PRIMARY_DARK = '#183a31';
const PRIMARY_DARKER = '#081c17';
const WHITE = '#FFFFFF';
const ACCENT_COLOR = '#d7b56d';

export function SideNav({ navItems }) {
  return (
    <Box
      sx={{
        '--SideNav-background': PRIMARY_DARKER,
        '--SideNav-color': WHITE,

        '--NavItem-color': 'rgba(255, 255, 255, 0.74)',
        '--NavItem-hover-background': 'rgba(255, 255, 255, 0.08)',
        '--NavItem-hover-color': WHITE,

        '--NavItem-active-background': `linear-gradient(135deg, ${PRIMARY_COLOR}, ${PRIMARY_LIGHT})`,
        '--NavItem-active-color': WHITE,

        '--NavItem-disabled-color': 'rgba(255, 255, 255, 0.32)',

        '--NavItem-icon-color': 'rgba(255, 255, 255, 0.58)',
        '--NavItem-icon-active-color': WHITE,
        '--NavItem-icon-disabled-color': 'rgba(255, 255, 255, 0.24)',

        bgcolor: 'var(--SideNav-background)',
        color: 'var(--SideNav-color)',
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        height: '100%',
        left: 0,
        maxWidth: '100%',
        overflow: 'hidden',
        position: 'fixed',
        top: 0,
        width: 'var(--SideNav-width)',
        zIndex: 'var(--SideNav-zIndex)',

        background: `
          radial-gradient(circle at 20% 0%, rgba(215, 181, 109, 0.16), transparent 32%),
          radial-gradient(circle at 100% 50%, rgba(56, 108, 92, 0.34), transparent 38%),
          linear-gradient(180deg, ${PRIMARY_DARKER} 0%, ${PRIMARY_DARK} 52%, #0d2923 100%)
        `,

        borderRight: '1px solid rgba(255, 255, 255, 0.10)',
        boxShadow: `
          10px 0 35px rgba(8, 28, 23, 0.36),
          inset -1px 0 0 rgba(255, 255, 255, 0.04)
        `,

        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.08), transparent 18%, transparent 82%, rgba(255,255,255,0.05))',
          opacity: 0.8,
        },

        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '1px',
          height: '100%',
          background: `linear-gradient(180deg, transparent, ${ACCENT_COLOR}, transparent)`,
          opacity: 0.26,
        },

        '& a, & button': {
          borderRadius: '14px',
          transition:
            'background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
        },

        '& a:hover, & button:hover': {
          backgroundColor: 'var(--NavItem-hover-background)',
          color: 'var(--NavItem-hover-color)',
          transform: 'translateX(2px)',
        },
      }}
    >
      <BaseSideNav navItems={navItems} />
    </Box>
  );
}