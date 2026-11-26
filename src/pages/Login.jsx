/**
 * pages/Login.jsx
 *
 * Formulario de inicio de sesión con validaciones básicas.
 */

import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import {
  Container, Box, Typography, TextField,
  Button, Alert, CircularProgress, Paper,
} from '@mui/material'
import { useUser } from '../contexts/UserContext'

export default function Login() {
  const navigate        = useNavigate()
  const location = useLocation()
  const { login, loading, error } = useUser()

  const [form, setForm]         = useState({ email: '', password: '' })
  const [errores, setErrores]   = useState({})

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrores(prev => ({ ...prev, [e.target.name]: '' }))
  }

  function validar() {
    const nuevosErrores = {}
    if (!form.email.trim())    nuevosErrores.email    = 'El usuario o email es requerido'
    if (!form.password.trim()) nuevosErrores.password = 'La contraseña es requerida'
    // Si escribió un email (tiene @), validamos que el formato sea correcto
    if (form.email.includes('@') && !/\S+@\S+\.\S+/.test(form.email.trim()))
      nuevosErrores.email = 'Ingresá un email válido (ej: nombre@mail.com)'
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return
    const ok = await login(form.email, form.password)
    if (ok) navigate('/')
  }

  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper elevation={0} sx={{ p: 5, border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <Typography variant="h4" fontWeight={700} align="center" sx={{ mb: 1 }}>
          Bienvenido
        </Typography>
        <Typography color="text.secondary" align="center" sx={{ mb: 4 }}>
          Ingresá a tu cuenta
        </Typography>

        {location.state?.registrado && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Cuenta creada. Ahora podés iniciar sesión.
          </Alert>
        )}

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Usuario o email"
            name="email"
            type="text"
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
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            fullWidth
            sx={{ py: 1.5, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Ingresar'}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 3 }} color="text.secondary">
          ¿No tenés cuenta?{' '}
          <Box component={Link} to="/registro" sx={{ color: '#6366f1', fontWeight: 600 }}>
            Registrate
          </Box>
        </Typography>

        <Typography align="center" sx={{ mt: 2, fontSize: '0.8rem' }} color="text.secondary">
          Podés usar: emilys / emilyspass
        </Typography>
      </Paper>
    </Container>
  )
}