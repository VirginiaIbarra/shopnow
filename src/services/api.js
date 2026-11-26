/**
 * services/api.js
 *
 * Capa de servicios: centraliza TODAS las llamadas a la API.
 * Los componentes nunca hacen fetch() directamente,
 * siempre llaman a estas funciones.
 */

const BASE_URL = 'https://api.escuelajs.co/api/v1'

// Hace el fetch y, si no hay conexión, lanza un mensaje entendible
async function fetchSeguro(url, options) {
  try {
    return await fetch(url, options)
  } catch {
    throw new Error('No hay conexión con el servidor. Revisá tu conexión a Internet e intentá de nuevo.')
  }
}

// ── PRODUCTOS ──────────────────────────────────────

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams()
  if (params.limit)      query.set('limit',      params.limit)
  if (params.offset)     query.set('offset',     params.offset)
  if (params.title)      query.set('title',      params.title)
  if (params.categoryId) query.set('categoryId', params.categoryId)

  const res = await fetchSeguro(`${BASE_URL}/products?${query.toString()}`)
  if (!res.ok) throw new Error('No se pudieron cargar los productos.')
  return res.json()
}

export async function fetchProductById(id) {
  const res = await fetchSeguro(`${BASE_URL}/products/${id}`)
  if (res.status === 400 || res.status === 404) {
    throw new Error('El producto solicitado no existe.')
  }
  if (!res.ok) throw new Error('Ocurrió un error al cargar el producto.')
  return res.json()
}

// ── CATEGORÍAS ─────────────────────────────────────

export async function fetchCategories() {
  const res = await fetchSeguro(`${BASE_URL}/categories`)
  if (!res.ok) throw new Error('No se pudieron cargar las categorías.')
  return res.json()
}

// ── AUTENTICACIÓN ──────────────────────────────────

export async function loginUser(email, password) {
  const res = await fetchSeguro(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (res.status === 401) throw new Error('Email o contraseña incorrectos.')
  if (!res.ok) throw new Error('No se pudo iniciar sesión. Intentá de nuevo.')
  return res.json()
}

export async function fetchUserProfile(token) {
  const res = await fetchSeguro(`${BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Tu sesión expiró. Iniciá sesión nuevamente.')
  return res.json()
}

// ── USUARIOS ───────────────────────────────────────

export async function registerUser(userData) {
  const res = await fetchSeguro(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name:     userData.name,
      email:    userData.email,
      password: userData.password,
      avatar:   'https://api.dicebear.com/7.x/avataaars/svg?seed=' + userData.name,
    }),
  })
  if (!res.ok) {
    let mensaje = 'No se pudo completar el registro. Intentá de nuevo.'
    try {
      const err = await res.json()
      if (typeof err.message === 'string') mensaje = err.message
    } catch { /* se usa el mensaje por defecto */ }
    throw new Error(mensaje)
  }
  return res.json()
}