/**
 * pages/Perfil.jsx
 *
 * Muestra el perfil del usuario logueado.
 * Si no está logueado, muestra un mensaje.
 */

import { Link } from 'react-router-dom'
import {
  Container, Typography, Box, Paper,
  Avatar, Button, Divider, Chip,
} from '@mui/material'
import ShoppingCartIcon  from '@mui/icons-material/ShoppingCart'
import EmailIcon         from '@mui/icons-material/Email'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { useUser } from '../contexts/UserContext'
import { useCart } from '../contexts/CartContext'
import LoadingSpinner from '../components/ui/LoadingSpinner'

export default function Perfil() {
  const { usuario, logout, loading } = useUser()
  const { cantidadItems }   = useCart()
  if (loading) return <LoadingSpinner message="Cargando perfil..." />
  if (!usuario) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <AccountCircleIcon sx={{ fontSize: 80, color: '#e2e8f0', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
          No estás logueado
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Iniciá sesión para ver tu perfil.
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/login"
          sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' }, mr: 2 }}
        >
          Iniciar sesión
        </Button>
        <Button variant="outlined" component={Link} to="/registro">
          Registrarse
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={0} sx={{ p: 5, border: '1px solid #e2e8f0', borderRadius: 3 }}>

        {/* Avatar y nombre */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Avatar
            src={usuario.avatar}
            sx={{ width: 100, height: 100, mb: 2, bgcolor: '#6366f1', fontSize: '2.5rem' }}
          >
            {usuario.name?.[0]?.toUpperCase()}
          </Avatar>
          <Typography variant="h5" fontWeight={700}>{usuario.name}</Typography>
          <Chip
            label={usuario.role || 'cliente'}
            size="small"
            sx={{ mt: 1, bgcolor: 'rgba(99,102,241,0.1)', color: '#6366f1', fontWeight: 600 }}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Info */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <EmailIcon sx={{ color: '#6366f1' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">Email</Typography>
              <Typography fontWeight={600}>{usuario.email}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ShoppingCartIcon sx={{ color: '#6366f1' }} />
            <Box>
              <Typography variant="caption" color="text.secondary">Productos en carrito</Typography>
              <Typography fontWeight={600}>{cantidadItems} items</Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            component={Link}
            to="/carrito"
            fullWidth
          >
            Ver carrito
          </Button>
          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={logout}
          >
            Cerrar sesión
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}