/**
 * pages/Contacto.jsx
 *
 * Formulario de contacto con validaciones y mensaje de éxito.
 */

import { useState } from 'react'
import {
  Container, Typography, Box, TextField,
  Button, Alert, Paper,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

export default function Contacto() {
  const [form, setForm]     = useState({ nombre: '', email: '', asunto: '', mensaje: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrores(prev => ({ ...prev, [e.target.name]: '' }))
  }

  function validar() {
  const e = {}
  if (!form.nombre.trim())  e.nombre  = 'El nombre es requerido'
  if (!form.email.trim())   e.email   = 'El email es requerido'
  if (!form.asunto.trim())  e.asunto  = 'El asunto es requerido'
  if (!form.mensaje.trim()) e.mensaje = 'El mensaje no puede estar vacío'
  if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Ingresá un email válido (ej: nombre@mail.com)'
  setErrores(e)
  return Object.keys(e).length === 0
}

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return
    setEnviado(true)
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' })
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h4" fontWeight={700} align="center" sx={{ mb: 1 }}>
        Contacto
      </Typography>
      <Typography color="text.secondary" align="center" sx={{ mb: 5 }}>
        Completá el formulario y te respondemos a la brevedad.
      </Typography>

      {enviado && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setEnviado(false)}>
          ¡Mensaje enviado con éxito! Te contactaremos pronto.
        </Alert>
      )}

      <Paper elevation={0} sx={{ p: 4, border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            error={!!errores.nombre}
            helperText={errores.nombre}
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
            label="Asunto"
            name="asunto"
            value={form.asunto}
            onChange={handleChange}
            error={!!errores.asunto}
            helperText={errores.asunto}
            fullWidth
          />
          <TextField
            label="Mensaje"
            name="mensaje"
            multiline
            rows={4}
            value={form.mensaje}
            onChange={handleChange}
            error={!!errores.mensaje}
            helperText={errores.mensaje}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<SendIcon />}
            sx={{ py: 1.5, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
          >
            Enviar mensaje
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}