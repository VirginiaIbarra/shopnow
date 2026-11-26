/**
 * pages/ProductoDetalle.jsx
 *
 * Detalle de un producto individual.
 * Obtiene el id de la URL con useParams.
 */

import { useState } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import {
  Container, Grid, Box, Typography, Button,
  Chip, Alert, Skeleton,
} from '@mui/material'
import ArrowBackIcon       from '@mui/icons-material/ArrowBack'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import { useProductDetail } from '../hooks/useProductDetail'
import { useCart }          from '../contexts/CartContext'
import { getImageUrl }      from '../utils/getImageUrl'

const PLACEHOLDER = 'https://placehold.co/600x450?text=Producto'

export default function ProductoDetalle() {
  const { id }      = useParams()
  const navigate    = useNavigate()
  const location    = useLocation()
  const { agregarProducto } = useCart()
  const { product, loading, error } = useProductDetail(id)
  const [agregado, setAgregado] = useState(false)

  const imageUrl = product ? getImageUrl(product.images, PLACEHOLDER) : PLACEHOLDER

  function handleAgregar() {
    agregarProducto(product)
    setAgregado(true)
    setTimeout(() => setAgregado(false), 2000)
  }

  // Si el usuario llegó directo por URL no hay "página anterior" dentro de la app
  function handleVolver() {
    if (location.key === 'default') {
      navigate('/productos')
    } else {
      navigate(-1)
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={handleVolver}
        sx={{ mb: 4, color: '#6366f1' }}
      >
        Volver a productos
      </Button>

      {error ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Alert severity="error" sx={{ mb: 3, justifyContent: 'center' }}>{error}</Alert>
          <Button variant="contained" component={Link} to="/productos"
            sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}>
            Ver productos
          </Button>
        </Box>
      ) : (
        <Grid container spacing={6}>
          {/* Imagen */}
          <Grid item xs={12} md={6}>
            {loading ? (
              <Skeleton variant="rectangular" height={450} sx={{ borderRadius: 3 }} />
            ) : (
              <Box
                component="img"
                src={imageUrl}
                alt={product?.title}
                onError={(e) => { e.target.src = PLACEHOLDER }}
                sx={{ width: '100%', height: 450, objectFit: 'cover', borderRadius: 3, boxShadow: 4 }}
              />
            )}
          </Grid>

          {/* Info */}
          <Grid item xs={12} md={6}>
            {loading ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Skeleton height={40} />
                <Skeleton height={30} width="40%" />
                <Skeleton height={100} />
                <Skeleton height={50} />
              </Box>
            ) : product ? (
              <Box>
                {product.category && (
                  <Chip
                    label={product.category.name}
                    sx={{ mb: 2, bgcolor: 'rgba(99,102,241,0.1)', color: '#6366f1', fontWeight: 600 }}
                  />
                )}
                <Typography variant="h4" fontWeight={700} sx={{ mb: 2, lineHeight: 1.3 }}>
                  {product.title}
                </Typography>
                <Typography variant="h4" color="primary" fontWeight={700} sx={{ mb: 3 }}>
                  ${product.price}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                  {product.description}
                </Typography>

                {agregado && (
                  <Alert severity="success" sx={{ mb: 2 }}>
                    ¡Producto agregado al carrito!
                  </Alert>
                )}

                <Button
                  variant="contained"
                  size="large"
                  startIcon={<AddShoppingCartIcon />}
                  onClick={handleAgregar}
                  fullWidth
                  sx={{ py: 1.5, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
                >
                  Agregar al carrito
                </Button>
              </Box>
            ) : null}
          </Grid>
        </Grid>
      )}
    </Container>
  )
}