'use client';

import { Button } from '@mui/material';
import { useRouter } from 'next/navigation';

const PRIMARY_COLOR = '#386c5c';
const WHITE = '#FFFFFF';

export function ButtonNotFound() {
  const router = useRouter();

  return (
    <Button
      variant="contained"
      onClick={() => router.push('/')}
      sx={{
        px: 3,
        py: 1.2,
        borderRadius: 2.5,
        textTransform: 'none',
        fontWeight: 700,
        color: WHITE,
        background: `linear-gradient(135deg, ${PRIMARY_COLOR}, #24483d)`,
        boxShadow: '0 12px 28px rgba(56,108,92,0.28)',
        '&:hover': {
          background: 'linear-gradient(135deg, #2f5d50, #1f3f36)',
          boxShadow: '0 14px 32px rgba(56,108,92,0.38)',
        },
      }}
    >
      Regresar al inicio
    </Button>
  );
}