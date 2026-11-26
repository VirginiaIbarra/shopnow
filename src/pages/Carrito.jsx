/**
 * pages/Carrito.jsx
 *
 * Muestra los productos en el carrito con cantidades,
 * subtotales, total y opciones para eliminar o vaciar.
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Container, Typography, Box, Button, IconButton,
  Divider, Paper, Snackbar,
} from '@mui/material'
import DeleteIcon        from '@mui/icons-material/Delete'
import AddIcon           from '@mui/icons-material/Add'
import RemoveIcon        from '@mui/icons-material/Remove'
import ShoppingCartIcon  from '@mui/icons-material/ShoppingCart'
import ArrowForwardIcon  from '@mui/icons-material/ArrowForward'
import { useCart } from '../contexts/CartContext'
import { getImageUrl } from '../utils/getImageUrl'

const PLACEHOLDER = 'https://placehold.co/80x80?text=?'

export default function Carrito() {
  const { carrito, eliminarProducto, vaciarCarrito, cambiarCantidad, total } = useCart()
  const [avisoCompra, setAvisoCompra] = useState(false)

  if (carrito.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <ShoppingCartIcon sx={{ fontSize: 80, color: '#e2e8f0', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Tu carrito está vacío</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Agregá productos para verlos acá.
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/productos"
          sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
        >
          Ver productos
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 4 }}>Mi carrito</Typography>

      <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' } }}>

        {/* Lista de productos */}
        <Box sx={{ flexGrow: 1 }}>
          {carrito.map(item => (
            <Paper
              key={item.id}
              elevation={0}
              sx={{ p: 2, mb: 2, border: '1px solid #e2e8f0', borderRadius: 2, display: 'flex', gap: 2, alignItems: 'center' }}
            >
              <Box
                component="img"
                src={getImageUrl(item.images, PLACEHOLDER)}
                alt={item.title}
                onError={(e) => { e.target.src = PLACEHOLDER }}
                sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, flexShrink: 0 }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography fontWeight={600} sx={{ mb: 0.5 }}>{item.title}</Typography>
                <Typography color="primary" fontWeight={700}>${item.price}</Typography>
              </Box>

              {/* Controles de cantidad */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  size="small"
                  aria-label={`Disminuir cantidad de ${item.title}`}
                  onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography fontWeight={600} sx={{ minWidth: 24, textAlign: 'center' }}>
                  {item.cantidad}
                </Typography>
                <IconButton
                  size="small"
                  aria-label={`Aumentar cantidad de ${item.title}`}
                  onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Subtotal */}
              <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: 'right' }}>
                ${(item.price * item.cantidad).toFixed(2)}
              </Typography>

              {/* Eliminar */}
              <IconButton
                color="error"
                aria-label={`Eliminar ${item.title} del carrito`}
                onClick={() => eliminarProducto(item.id)}
              >
                <DeleteIcon />
              </IconButton>
            </Paper>
          ))}

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 1 }}>
            <Button variant="outlined" component={Link} to="/productos">
              Seguir comprando
            </Button>
            <Button variant="outlined" color="error" onClick={vaciarCarrito}>
              Vaciar carrito
            </Button>
          </Box>
        </Box>

        {/* Resumen */}
        <Paper
          elevation={0}
          sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, minWidth: 300, height: 'fit-content' }}
        >
          <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>Resumen</Typography>

          {carrito.map(item => (
            <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 160 }}>
                {item.title} x{item.cantidad}
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                ${(item.price * item.cantidad).toFixed(2)}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>Total</Typography>
            <Typography variant="h6" fontWeight={700} color="primary">
              ${total.toFixed(2)}
            </Typography>
          </Box>

          <Button
            variant="contained"
            fullWidth
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => setAvisoCompra(true)}
            sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
          >
            Finalizar compra
          </Button>
        </Paper>
      </Box>

      <Snackbar
        open={avisoCompra}
        autoHideDuration={3000}
        onClose={() => setAvisoCompra(false)}
        message="La finalización de la compra todavía no está disponible."
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  )
}