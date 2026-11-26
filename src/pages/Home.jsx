/**
 * pages/Home.jsx
 *
 * Página principal. Muestra hero, categorías y 8 productos aleatorios.
 */

import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Box, Container, Typography, Button, Grid,
  Chip, Skeleton,
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import LocalOfferIcon   from '@mui/icons-material/LocalOffer'
import ProductCard      from '../components/ui/ProductCard'
import { useCategories } from '../hooks/useCategories'
import { fetchProducts }  from '../services/api'

export default function Home() {
  const navigate = useNavigate()
  const { categories, error: errorCategorias } = useCategories()
  const [featured, setFeatured]               = useState([])
  const [errorFeatured, setErrorFeatured]     = useState(null)
  const [loadingFeatured, setLoadingFeatured] = useState(true)

  useEffect(() => {
    fetchProducts({ limit: 100 })
      .then(data => {
        const shuffled = data.sort(() => Math.random() - 0.5).slice(0, 8)
        setFeatured(shuffled)
      })
      .catch(err => setErrorFeatured(err.message))
      .finally(() => setLoadingFeatured(false))
  }, [])

  return (
    <Box>
      {/* HERO */}
      <Box sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        color: 'white',
        py: { xs: 8, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Box sx={{
          position: 'absolute', top: '-20%', right: '-10%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 650 }}>
            <Chip
              icon={<LocalOfferIcon />}
              label="Nuevos productos disponibles"
              sx={{ mb: 3, bgcolor: 'rgba(99,102,241,0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.4)' }}
            />
            <Typography variant="h2" sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              lineHeight: 1.15,
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
            }}>
              Descubrí los mejores{' '}
              <Box component="span" sx={{ color: '#818cf8' }}>productos</Box>{' '}
              para vos
            </Typography>
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.65)', mb: 5, fontWeight: 400, lineHeight: 1.7 }}>
              Miles de productos de las mejores marcas al mejor precio con envío a todo el país.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                component={Link}
                to="/productos"
                sx={{ bgcolor: '#6366f1', px: 4, py: 1.5, '&:hover': { bgcolor: '#4f46e5' } }}
              >
                Ver productos
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/contacto"
                sx={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white', px: 4, py: 1.5 }}
              >
                Contactarnos
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* CATEGORÍAS */}
      <Box sx={{ bgcolor: '#f8fafc', py: 5 }}>
        <Container maxWidth="lg">
          <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: 2 }}>
            Explorar por
          </Typography>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Categorías</Typography>
          {errorCategorias && (
            <Typography color="error" sx={{ mb: 2 }}>{errorCategorias}</Typography>
          )}
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <Chip
                key={cat.id}
                label={cat.name}
                clickable
                onClick={() => navigate(`/productos?category=${cat.id}`)}
                sx={{
                  fontSize: '0.9rem', py: 2.5, px: 1,
                  bgcolor: 'white', border: '1px solid #e2e8f0', fontWeight: 500,
                  '&:hover': { bgcolor: '#6366f1', color: 'white', borderColor: '#6366f1' },
                }}
              />
            ))}
          </Box>
        </Container>
      </Box>

      {/* PRODUCTOS DESTACADOS */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
          <Box>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: 2 }}>
              Selección especial
            </Typography>
            <Typography variant="h4" fontWeight={700}>Productos destacados</Typography>
          </Box>
          <Button endIcon={<ArrowForwardIcon />} component={Link} to="/productos" sx={{ color: '#6366f1' }}>
            Ver todos
          </Button>
        </Box>

        {errorFeatured && (
          <Typography color="error" sx={{ mb: 2 }}>{errorFeatured}</Typography>
        )}

        <Grid container spacing={3}>
          {loadingFeatured
            ? Array.from({ length: 8 }).map((_, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Skeleton variant="rectangular" height={340} sx={{ borderRadius: 2 }} />
                </Grid>
              ))
            : featured.map(product => (
                <Grid item xs={12} sm={6} md={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))
          }
        </Grid>
      </Container>

      {/* BANNER CTA */}
      <Box sx={{ bgcolor: '#0f172a', py: 8 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ color: 'white', fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 2 }}>
            ¿Primera vez con nosotros?
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.65)', mb: 4, fontSize: '1.1rem' }}>
            Registrate y empezá a comprar. Más de 200 productos en todas las categorías.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/registro"
            sx={{ bgcolor: '#6366f1', px: 5, py: 1.5, '&:hover': { bgcolor: '#4f46e5' } }}
          >
            Crear cuenta gratis
          </Button>
        </Container>
      </Box>
    </Box>
  )
}