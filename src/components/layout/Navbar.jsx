/**
 * components/layout/Navbar.jsx
 *
 * Barra de navegación principal.
 * Muestra badge con cantidad de items en el carrito.
 * Muestra nombre del usuario si está logueado.
 * En mobile muestra un menú hamburguesa.
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Badge, Box, Menu, MenuItem, Drawer, List,
  ListItem, ListItemText, ListItemButton,
  useMediaQuery, useTheme,
} from '@mui/material'
import ShoppingCartIcon  from '@mui/icons-material/ShoppingCart'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import MenuIcon          from '@mui/icons-material/Menu'
import StoreIcon         from '@mui/icons-material/Store'
import { useCart } from '../../contexts/CartContext'
import { useUser } from '../../contexts/UserContext'

export default function Navbar() {
  const { cantidadItems }   = useCart()
  const { usuario, logout } = useUser()
  const navigate            = useNavigate()
  const theme               = useTheme()
  const isMobile            = useMediaQuery(theme.breakpoints.down('md'))

  const [anchorEl, setAnchorEl]     = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleUserMenu  = (e) => setAnchorEl(e.currentTarget)
  const handleCloseMenu = () => setAnchorEl(null)

  function handleLogout() {
    logout()
    handleCloseMenu()
    navigate('/')
  }

  const navLinks = [
    { label: 'Inicio',    path: '/' },
    { label: 'Productos', path: '/productos' },
    { label: 'Contacto', path: '/contacto' },
  ]

  return (
    <AppBar position="sticky" sx={{ bgcolor: '#0f172a' }}>
      <Toolbar sx={{ gap: 1 }}>

        {/* Logo */}
        <StoreIcon sx={{ color: '#6366f1', mr: 1 }} />
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: 'white',
            textDecoration: 'none',
            flexGrow: isMobile ? 1 : 0,
            mr: 3,
          }}
        >
          ShopNow
        </Typography>

        {/* Links desktop */}
        {!isMobile && (
          <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
            {navLinks.map(link => (
              <Button
                key={link.path}
                component={Link}
                to={link.path}
                sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'white' } }}
              >
                {link.label}
              </Button>
            ))}
          </Box>
        )}

        {/* Ícono carrito */}
        <IconButton color="inherit" component={Link} to="/carrito">
          <Badge badgeContent={cantidadItems} color="error">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>

        {/* Usuario logueado */}
        {usuario ? (
          <>
            <IconButton color="inherit" onClick={handleUserMenu}>
              <AccountCircleIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu}>
              <MenuItem disabled sx={{ fontWeight: 600 }}>{usuario.name}</MenuItem>
              <MenuItem component={Link} to="/perfil" onClick={handleCloseMenu}>Mi perfil</MenuItem>
              <MenuItem onClick={handleLogout}>Cerrar sesión</MenuItem>
            </Menu>
          </>
        ) : (
          !isMobile && (
            <Button
              variant="outlined"
              component={Link}
              to="/login"
              sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', ml: 1 }}
            >
              Ingresar
            </Button>
          )
        )}

        {/* Hamburguesa mobile */}
        {isMobile && (
          <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>

      {/* Drawer mobile */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240 }}>
          <List>
            {navLinks.map(link => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  component={Link}
                  to={link.path}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
            {!usuario ? (
              <ListItem disablePadding>
                <ListItemButton component={Link} to="/login" onClick={() => setDrawerOpen(false)}>
                  <ListItemText primary="Ingresar" />
                </ListItemButton>
              </ListItem>
            ) : (
              <ListItem disablePadding>
                <ListItemButton onClick={() => { handleLogout(); setDrawerOpen(false) }}>
                  <ListItemText primary="Cerrar sesión" />
                </ListItemButton>
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}