/**
 * components/layout/Footer.jsx
 *
 * Footer con info de la empresa, navegación,
 * contacto, redes sociales y copyright.
 */

import { Box, Container, Grid, Typography, IconButton, Divider } from '@mui/material'
import { Link } from 'react-router-dom'
import StoreIcon      from '@mui/icons-material/Store'
import EmailIcon      from '@mui/icons-material/Email'
import PhoneIcon      from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import InstagramIcon  from '@mui/icons-material/Instagram'
import TwitterIcon    from '@mui/icons-material/Twitter'
import FacebookIcon   from '@mui/icons-material/Facebook'
import LinkedInIcon   from '@mui/icons-material/LinkedIn'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#0f172a',
        color: 'rgba(255,255,255,0.7)',
        mt: 'auto',
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>

          {/* Columna 1: Marca */}
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <StoreIcon sx={{ color: '#6366f1' }} />
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  color: 'white',
                  fontWeight: 700,
                }}
              >
                ShopNow
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
              Tu destino favorito para encontrar los mejores
              productos al mejor precio. Calidad garantizada.
            </Typography>
          </Grid>

          {/* Columna 2: Navegación */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
              Navegación
            </Typography>
            {[
              { label: 'Inicio',    to: '/' },
              { label: 'Productos', to: '/productos' },
              { label: 'Carrito',   to: '/carrito' },
              { label: 'Contacto',  to: '/contacto' },
            ].map(item => (
              <Box key={item.to} sx={{ mb: 1 }}>
                <Box
                  component={Link}
                  to={item.to}
                  sx={{
                    color: 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    '&:hover': { color: 'white' },
                  }}
                >
                  {item.label}
                </Box>
              </Box>
            ))}
          </Grid>

          {/* Columna 3: Contacto */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <EmailIcon fontSize="small" sx={{ color: '#6366f1' }} />
              <Typography variant="body2">contacto@shopnow.com</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <PhoneIcon fontSize="small" sx={{ color: '#6366f1' }} />
              <Typography variant="body2">+54 11 4567-8900</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <LocationOnIcon fontSize="small" sx={{ color: '#6366f1', mt: 0.3 }} />
              <Typography variant="body2">
                Av. Corrientes 1234<br />Buenos Aires, Argentina
              </Typography>
            </Box>
          </Grid>

          {/* Columna 4: Redes sociales */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
              Seguinos
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { Icon: InstagramIcon, label: 'Instagram' },
                { Icon: TwitterIcon,   label: 'Twitter' },
                { Icon: FacebookIcon,  label: 'Facebook' },
                { Icon: LinkedInIcon,  label: 'LinkedIn' },
              ].map(({ Icon, label }) => (
                <IconButton
                  key={label}
                  aria-label={label}
                  sx={{
                    color: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    '&:hover': {
                      color: '#6366f1',
                      borderColor: '#6366f1',
                      bgcolor: 'rgba(99,102,241,0.1)',
                    },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Box>
          </Grid>

        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 4 }} />

        <Typography variant="body2" align="center">
          © {new Date().getFullYear()} ShopNow. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  )
}