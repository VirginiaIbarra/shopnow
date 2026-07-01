/**
 * components/ui/LoadingSpinner.jsx
 *
 * Indicador de carga reutilizable.
 */

import { Box, CircularProgress, Typography } from '@mui/material'

export default function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, gap: 2 }}>
      <CircularProgress sx={{ color: '#6366f1' }} />
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  )
}