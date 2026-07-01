/**
 * pages/Registro.jsx
 *
 * Formulario de registro de nuevo usuario con validaciones.
 */

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Container, Box, Typography, TextField,
  Button, Alert, CircularProgress, Paper,
} from '@mui/material'
import { useUser } from '../contexts/UserContext'

export default function Registro() {
  const navigate = useNavigate()
  const { registro, loading, error } = useUser()

  const [form, setForm]       = useState({ name: '', email: '', password: '', confirmar: '' })
  const [errores, setErrores] = useState({})

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrores(prev => ({ ...prev, [e.target.name]: '' }))
  }

  function validar() {
    const e = {}
    if (!form.name)     e.name     = 'El nombre es requerido'
    if (!form.email)    e.email    = 'El email es requerido'
    if (!form.password) e.password = 'La contraseña es requerida'
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email inválido'
    if (form.password && form.password.length < 4) e.password = 'Mínimo 4 caracteres'
    if (form.password !== form.confirmar) e.confirmar = 'Las contraseñas no coinciden'
    setErrores(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!validar()) return
    const ok = await registro({ name: form.name, email: form.email, password: form.password })
    if (ok) navigate('/')
  }

  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper elevation={0} sx={{ p: 5, border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <Typography variant="h4" fontWeight={700} align="center" sx={{ mb: 1 }}>
          Crear cuenta
        </Typography>
        <Typography color="text.secondary" align="center" sx={{ mb: 4 }}>
          Completá tus datos para registrarte
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Nombre completo"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errores.name}
            helperText={errores.name}
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={!!errores.email}
            helperText={errores.email}
            fullWidth
          />
          <TextField
            label="Contraseña"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={!!errores.password}
            helperText={errores.password}
            fullWidth
          />
          <TextField
            label="Confirmar contraseña"
            name="confirmar"
            type="password"
            value={form.confirmar}
            onChange={handleChange}
            error={!!errores.confirmar}
            helperText={errores.confirmar}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            fullWidth
            sx={{ py: 1.5, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Registrarse'}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 3 }} color="text.secondary">
          ¿Ya tenés cuenta?{' '}
          <Box component={Link} to="/login" sx={{ color: '#6366f1', fontWeight: 600 }}>
            Ingresá
          </Box>
        </Typography>
      </Paper>
    </Container>
  )
}