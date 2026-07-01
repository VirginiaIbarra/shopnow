/**
 * pages/NotFound.jsx
 *
 * Página 404 — se muestra cuando la ruta no existe.
 */

import { Link } from 'react-router-dom'
import { Container, Typography, Button, Box } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
      <Typography
        variant="h1"
        sx={{ fontSize: '8rem', fontWeight: 900, color: '#e2e8f0', lineHeight: 1 }}
      >
        404
      </Typography>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
        Página no encontrada
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 5 }}>
        La página que buscás no existe o fue movida.
      </Typography>
      <Button
        variant="contained"
        size="large"
        startIcon={<HomeIcon />}
        component={Link}
        to="/"
        sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
      >
        Volver al inicio
      </Button>
    </Container>
  )
}