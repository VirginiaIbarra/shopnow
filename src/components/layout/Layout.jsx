/**
 * components/layout/Layout.jsx
 *
 * Wrapper general de la aplicación.
 * Todas las páginas se renderizan dentro de este componente.
 * El <Outlet /> es donde React Router inyecta la página actual.
 */

import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  )
}