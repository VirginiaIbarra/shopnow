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
  InputAdornment, IconButton, Button, Alert, Chip,
} from '@mui/material'
import SearchIcon         from '@mui/icons-material/Search'
import ClearIcon          from '@mui/icons-material/Clear'
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore'
import NavigateNextIcon   from '@mui/icons-material/NavigateNext'
import ProductCard    from '../components/ui/ProductCard'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { useProducts }   from '../hooks/useProducts'
import { useCategories } from '../hooks/useCategories'

const ITEMS_POR_PAGINA = 12

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams()

  // La categoría vive en la URL, así siempre está sincronizada
  const categoria = searchParams.get('category') || ''

  const [busqueda,          setBusqueda]          = useState('')
  const [busquedaDebounced, setBusquedaDebounced] = useState('')
  const [pagina,            setPagina]            = useState(1)

  const { categories, error: errorCategorias } = useCategories()

  // Debounce: espera 500ms después de que el usuario deja de escribir
  useEffect(() => {
    const timer = setTimeout(() => {
      setBusquedaDebounced(busqueda)
      setPagina(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [busqueda])

  // Si cambia la categoría, vuelve a la primera página
  useEffect(() => {
    setPagina(1)
  }, [categoria])

  // Pedimos 1 producto de más para saber si existe una página siguiente
  const params = {
    limit:  ITEMS_POR_PAGINA + 1,
    offset: (pagina - 1) * ITEMS_POR_PAGINA,
    ...(busquedaDebounced && { title: busquedaDebounced }),
    ...(categoria         && { categoryId: categoria }),
  }

  const { products, loading, error } = useProducts(params)

  const productosVisibles = products.slice(0, ITEMS_POR_PAGINA)
  const haySiguiente      = products.length > ITEMS_POR_PAGINA
  const categoriaActual   = categories.find(c => String(c.id) === categoria)
  const hayFiltros        = Boolean(busquedaDebounced || categoria)

  function handleCategoria(e) {
    const valor = e.target.value
    setSearchParams(valor ? { category: valor } : {})
  }

  function limpiarBusqueda() {
    setBusqueda('')
    setBusquedaDebounced('')
    setPagina(1)
  }

  function limpiarFiltros() {
    limpiarBusqueda()
    setSearchParams({})
  }

  function cambiarPagina(nueva) {
    setPagina(nueva)
    window.scrollTo(0, 0)
  }

  function mensajeVacio() {
    if (pagina > 1)         return 'No hay más productos para mostrar.'
    if (busquedaDebounced)  return 'No encontramos productos que coincidan con tu búsqueda.'
    if (categoria)          return 'Esta categoría todavía no tiene productos.'
    return 'No hay productos disponibles por el momento.'
  }

  const barraPaginacion = (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 6 }}>
      <Button
        variant="outlined"
        startIcon={<NavigateBeforeIcon />}
        disabled={pagina === 1}
        onClick={() => cambiarPagina(pagina - 1)}
      >
        Anterior
      </Button>
      <Typography fontWeight={600}>Página {pagina}</Typography>
      <Button
        variant="outlined"
        endIcon={<NavigateNextIcon />}
        disabled={!haySiguiente}
        onClick={() => cambiarPagina(pagina + 1)}
      >
        Siguiente
      </Button>
    </Box>
  )

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>Productos</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Encontrá lo que estás buscando
      </Typography>

      {/* Filtros */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <TextField
          label="Buscar productos"
          placeholder="Ej: zapatillas, camisa..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 200 }}
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: busqueda ? (
                <InputAdornment position="end">
                  <IconButton aria-label="Borrar búsqueda" onClick={limpiarBusqueda} edge="end">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="categoria-label">Categoría</InputLabel>
          <Select
            labelId="categoria-label"
            id="categoria-select"
            value={categoria}
            label="Categoría"
            onChange={handleCategoria}
          >
            <MenuItem value="">Todas</MenuItem>
            {categories.map(cat => (
              <MenuItem key={cat.id} value={String(cat.id)}>{cat.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {errorCategorias && (
        <Alert severity="warning" sx={{ mb: 2 }}>{errorCategorias}</Alert>
      )}

      {/* Estado actual del filtro */}
      {categoriaActual && (
        <Box sx={{ mb: 2 }}>
          <Chip
            label={`Categoría: ${categoriaActual.name}`}
            color="primary"
            onDelete={() => setSearchParams({})}
          />
        </Box>
      )}

      {/* Resultados */}
      <Box sx={{ mt: 2 }}>
        {loading ? (
          <LoadingSpinner message="Cargando productos..." />
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : productosVisibles.length === 0 ? (
          <>
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                {mensajeVacio()}
              </Typography>
              {hayFiltros && (
                <Button variant="outlined" onClick={limpiarFiltros}>
                  Limpiar filtros
                </Button>
              )}
            </Box>
            {pagina > 1 && barraPaginacion}
          </>
        ) : (
          <>
            <Grid container spacing={3}>
              {productosVisibles.map(product => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
            {barraPaginacion}
          </>
        )}
      </Box>
    </Container>
  )
}