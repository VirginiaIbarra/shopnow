/**
 * pages/Productos.jsx
 *
 * Listado de productos con buscador, filtro por categoría y paginado.
 */

import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Container, Typography, Grid, Box, TextField,
  MenuItem, Select, FormControl, InputLabel,
  Pagination, InputAdornment,
} from '@mui/material'
import SearchIcon    from '@mui/icons-material/Search'
import ProductCard   from '../components/ui/ProductCard'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { useProducts }   from '../hooks/useProducts'
import { useCategories } from '../hooks/useCategories'

const ITEMS_POR_PAGINA = 12

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [busqueda,   setBusqueda]   = useState('')
  const [categoria,  setCategoria]  = useState(searchParams.get('category') || '')
  const [pagina,     setPagina]     = useState(1)
  const [busquedaDebounced, setBusquedaDebounced] = useState('')

  const { categories } = useCategories()

  // Debounce: espera 500ms después de que el usuario deja de escribir
  useEffect(() => {
    const timer = setTimeout(() => {
      setBusquedaDebounced(busqueda)
      setPagina(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [busqueda])

  const params = {
    limit:  ITEMS_POR_PAGINA,
    offset: (pagina - 1) * ITEMS_POR_PAGINA,
    ...(busquedaDebounced && { title: busquedaDebounced }),
    ...(categoria         && { categoryId: categoria }),
  }

  const { products, loading, error } = useProducts(params)

  function handleCategoria(e) {
    setCategoria(e.target.value)
    setPagina(1)
    if (e.target.value) {
      setSearchParams({ category: e.target.value })
    } else {
      setSearchParams({})
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>Productos</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Encontrá lo que estás buscando
      </Typography>

      {/* Filtros */}
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 200 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Categoría</InputLabel>
          <Select value={categoria} label="Categoría" onChange={handleCategoria}>
            <MenuItem value="">Todas</MenuItem>
            {categories.map(cat => (
              <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Resultados */}
      {loading ? (
        <LoadingSpinner message="Cargando productos..." />
      ) : error ? (
        <Typography color="error" align="center">{error}</Typography>
      ) : products.length === 0 ? (
        <Typography align="center" color="text.secondary" sx={{ py: 10 }}>
          No se encontraron productos.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map(product => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Pagination
              count={10}
              page={pagina}
              onChange={(_, value) => { setPagina(value); window.scrollTo(0, 0) }}
              color="primary"
            />
          </Box>
        </>
      )}
    </Container>
  )
}