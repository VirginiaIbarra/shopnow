/**
 * services/api.js
 *
 * Capa de servicios: centraliza TODAS las llamadas a la API.
 * Los componentes nunca hacen fetch() directamente,
 * siempre llaman a estas funciones.
 */

const BASE_URL = 'https://api.escuelajs.co/api/v1'

// ── PRODUCTOS ──────────────────────────────────────

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams()
  if (params.limit)      query.set('limit',      params.limit)
  if (params.offset)     query.set('offset',     params.offset)
  if (params.title)      query.set('title',      params.title)
  if (params.categoryId) query.set('categoryId', params.categoryId)

  const res = await fetch(`${BASE_URL}/products?${query.toString()}`)
  if (!res.ok) throw new Error('Error al obtener productos')
  return res.json()
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error('Producto no encontrado')
  return res.json()
}

// ── CATEGORÍAS ─────────────────────────────────────

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/categories`)
  if (!res.ok) throw new Error('Error al obtener categorías')
  return res.json()
}

// ── AUTENTICACIÓN ──────────────────────────────────

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('Credenciales inválidas')
  return res.json()
}

export async function fetchUserProfile(token) {
  const res = await fetch(`${BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Sesión expirada')
  return res.json()
}

// ── USUARIOS ───────────────────────────────────────

export async function registerUser(userData) {
  const res = await fetch(`${BASE_URL}/users`, {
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
    const err = await res.json()
    throw new Error(err.message || 'Error al registrar usuario')
  }
  return res.json()
}