/**
 * App.jsx
 *
 * Define todas las rutas de la aplicación con React Router v6.
 * Usa el componente Layout como wrapper de todas las páginas,
 * lo que garantiza que Navbar y Footer siempre estén presentes.
 */

import { Routes, Route } from 'react-router-dom'
import Layout            from './components/layout/Layout'
import Home              from './pages/Home'
import Productos         from './pages/Productos'
import ProductoDetalle   from './pages/ProductoDetalle'
import Login             from './pages/Login'
import Registro          from './pages/Registro'
import Carrito           from './pages/Carrito'
import Perfil            from './pages/Perfil'
import Contacto          from './pages/Contacto'
import NotFound          from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index                   element={<Home />} />
        <Route path="productos"        element={<Productos />} />
        <Route path="producto/:id"     element={<ProductoDetalle />} />
        <Route path="login"            element={<Login />} />
        <Route path="registro"         element={<Registro />} />
        <Route path="carrito"          element={<Carrito />} />
        <Route path="perfil"           element={<Perfil />} />
        <Route path="contacto"         element={<Contacto />} />
        <Route path="*"                element={<NotFound />} />
      </Route>
    </Routes>
  )
}