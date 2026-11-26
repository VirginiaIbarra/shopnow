/**
 * components/ui/ProductCard.jsx
 *
 * Tarjeta de producto reutilizable.
 * Se usa en Home y en la página de Productos.
 */

import { useState } from 'react'
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Chip, Snackbar } from '@mui/material'
import { useNavigate, Link } from 'react-router-dom'
import VisibilityIcon       from '@mui/icons-material/Visibility'
import AddShoppingCartIcon  from '@mui/icons-material/AddShoppingCart'
import { useCart } from '../../contexts/CartContext'
import { getImageUrl } from '../../utils/getImageUrl'

const PLACEHOLDER = 'https://placehold.co/400x300?text=Producto'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { agregarProducto } = useCart()
  const [avisoAbierto, setAvisoAbierto] = useState(false)

  const imageUrl = getImageUrl(product.images, PLACEHOLDER)

  function handleAddToCart(e) {
    e.stopPropagation()
    agregarProducto(product)
    setAvisoAbierto(true)
  }

  function handleCerrarAviso(_, reason) {
    if (reason === 'clickaway') return
    setAvisoAbierto(false)
  }

  return (
    <>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(99,102,241,0.15)',
          },
          cursor: 'pointer',
          borderRadius: 2,
        }}
        onClick={() => navigate(`/producto/${product.id}`)}
      >
        <CardMedia
          component="img"
          height="200"
          image={imageUrl}
          alt={product.title}
          sx={{ objectFit: 'cover' }}
          onError={(e) => { e.target.src = PLACEHOLDER }}
        />

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          {product.category && (
            <Chip
              label={product.category.name}
              size="small"
              sx={{
                mb: 1,
                bgcolor: 'rgba(99,102,241,0.1)',
                color: '#6366f1',
                fontSize: '0.7rem',
                fontWeight: 600,
              }}
            />
          )}
          <Typography
            variant="subtitle1"
            fontWeight={600}
            sx={{
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.4,
              mb: 1,
            }}
          >
            {product.title}
          </Typography>
          <Typography variant="h6" fontWeight={700} color="primary">
            ${product.price}
          </Typography>
        </CardContent>

        <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<VisibilityIcon />}
            aria-label={`Ver detalle de ${product.title}`}
            onClick={(e) => { e.stopPropagation(); navigate(`/producto/${product.id}`) }}
            sx={{ flex: 1 }}
          >
            Ver
          </Button>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddShoppingCartIcon />}
            aria-label={`Agregar ${product.title} al carrito`}
            onClick={handleAddToCart}
            sx={{ flex: 1, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
          >
            Agregar
          </Button>
        </CardActions>
      </Card>

      {/* Fuera del Card para que sus clics no activen la navegación al detalle */}
      <Snackbar
        open={avisoAbierto}
        autoHideDuration={2500}
        onClose={handleCerrarAviso}
        message="Producto agregado al carrito"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        action={
          <Button component={Link} to="/carrito" color="inherit" size="small">
            Ver carrito
          </Button>
        }
      />
    </>
  )
}