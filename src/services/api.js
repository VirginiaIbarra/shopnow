/**
 * services/api.js
 *
 * Capa de servicios: centraliza TODAS las llamadas a la API.
 * Los componentes nunca hacen fetch() directamente,
 * siempre llaman a estas funciones.
 *
 * API usada: DummyJSON (https://dummyjson.com)
 * Las respuestas se "traducen" (normalizan) acá mismo para que el resto
 * de la app siga recibiendo productos con la forma:
 *   { id, title, price, description, images: [url], category: { id, name } }
 * y usuarios con la forma:
 *   { id, name, email, avatar, role }
 */

const BASE_URL = 'https://dummyjson.com'

// Hace el fetch y, si no hay conexión, lanza un mensaje entendible
async function fetchSeguro(url, options) {
  try {
    return await fetch(url, options)
  } catch {
    throw new Error('No hay conexión con el servidor. Revisá tu conexión a Internet e intentá de nuevo.')
  }
}

// ── NORMALIZACIÓN ──────────────────────────────────

// "mens-shirts" -> "Mens Shirts"
function formatearNombre(slug) {
  return String(slug)
    .split('-')
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ')
}

// DummyJSON: category es un texto (slug). La app espera { id, name }.
function normalizarProducto(p) {
  const images = Array.isArray(p.images) && p.images.length > 0
    ? p.images
    : (p.thumbnail ? [p.thumbnail] : [])
  return {
    id:          p.id,
    title:       p.title,
    price:       p.price,
    description: p.description,
    images,
    category:    p.category ? { id: p.category, name: formatearNombre(p.category) } : null,
  }
}

// DummyJSON: devuelve { products: [...], total, skip, limit }
function normalizarListado(data) {
  return data.products.map(normalizarProducto)
}

// ── PRODUCTOS ──────────────────────────────────────

export async function fetchProducts(params = {}) {
  const limit  = params.limit  || 12
  const offset = params.offset || 0
  const titulo = (params.title || '').trim()

  let url
  let filtrarEnCliente = false

  if (params.categoryId && titulo) {
    // DummyJSON no permite combinar categoría + búsqueda en una sola llamada:
    // pedimos toda la categoría y filtramos por título acá.
    url = `${BASE_URL}/products/category/${encodeURIComponent(params.categoryId)}?limit=0`
    filtrarEnCliente = true
  } else if (params.categoryId) {
    url = `${BASE_URL}/products/category/${encodeURIComponent(params.categoryId)}?limit=${limit}&skip=${offset}`
  } else if (titulo) {
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(titulo)}&limit=${limit}&skip=${offset}`
  } else {
    url = `${BASE_URL}/products?limit=${limit}&skip=${offset}`
  }

  const res = await fetchSeguro(url)
  if (!res.ok) throw new Error('No se pudieron cargar los productos.')
  const productos = normalizarListado(await res.json())

  if (filtrarEnCliente) {
    const q = titulo.toLowerCase()
    return productos
      .filter(p => p.title.toLowerCase().includes(q))
      .slice(offset, offset + limit)
  }
  return productos
}

export async function fetchProductById(id) {
  const res = await fetchSeguro(`${BASE_URL}/products/${encodeURIComponent(id)}`)
  if (res.status === 400 || res.status === 404) {
    throw new Error('El producto solicitado no existe.')
  }
  if (!res.ok) throw new Error('Ocurrió un error al cargar el producto.')
  return normalizarProducto(await res.json())
}

// ── CATEGORÍAS ─────────────────────────────────────

export async function fetchCategories() {
  const res = await fetchSeguro(`${BASE_URL}/products/categories`)
  if (!res.ok) throw new Error('No se pudieron cargar las categorías.')
  const data = await res.json()
  // Según la versión, DummyJSON devuelve textos o { slug, name, url }
  return data.map(c =>
    typeof c === 'string'
      ? { id: c, name: formatearNombre(c) }
      : { id: c.slug, name: c.name || formatearNombre(c.slug) }
  )
}

// ── USUARIOS REGISTRADOS (simulado) ────────────────
// DummyJSON NO guarda los usuarios que se crean (POST /users/add es de mentira).
// Para que el flujo "registrarse -> iniciar sesión" funcione, guardamos las
// cuentas creadas en localStorage. Es solo para este proyecto de práctica.

const CLAVE_USUARIOS = 'usuariosRegistrados'

function leerUsuariosLocales() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) || []
  } catch {
    return []
  }
}

function guardarUsuariosLocales(lista) {
  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista))
}

// ── AUTENTICACIÓN ──────────────────────────────────

// "identificador" puede ser el usuario de DummyJSON (ej: emilys)
// o el email con el que se registró la persona en la app.
export async function loginUser(identificador, password) {
  const id = identificador.trim()

  // 1) ¿Es una cuenta creada en esta app?
  const local = leerUsuariosLocales().find(
    u => u.email.toLowerCase() === id.toLowerCase() && u.password === password
  )
  if (local) return { access_token: `local-${local.id}` }

  // 2) Si no, probamos con los usuarios de DummyJSON
  const res = await fetchSeguro(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: id, password, expiresInMins: 60 }),
  })
  if (res.status === 400 || res.status === 401) {
    throw new Error('Usuario o contraseña incorrectos.')
  }
  if (!res.ok) throw new Error('No se pudo iniciar sesión. Intentá de nuevo.')
  const data = await res.json()
  // La app guarda el token como "access_token"
  return { access_token: data.accessToken || data.token }
}

export async function fetchUserProfile(token) {
  // Cuenta creada en esta app
  if (token.startsWith('local-')) {
    const local = leerUsuariosLocales().find(u => `local-${u.id}` === token)
    if (!local) throw new Error('Tu sesión expiró. Iniciá sesión nuevamente.')
    return {
      id:     local.id,
      name:   local.name,
      email:  local.email,
      avatar: local.avatar,
      role:   'cliente',
    }
  }

  // Usuario de DummyJSON
  const res = await fetchSeguro(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error('Tu sesión expiró. Iniciá sesión nuevamente.')
  const u = await res.json()
  return {
    id:     u.id,
    name:   `${u.firstName} ${u.lastName}`.trim(),
    email:  u.email,
    avatar: u.image,
    role:   u.role || 'cliente',
  }
}

// ── REGISTRO ───────────────────────────────────────

export async function registerUser(userData) {
  const email = userData.email.trim()

  if (leerUsuariosLocales().some(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Ya existe una cuenta con ese email.')
  }

  const [firstName, ...resto] = userData.name.trim().split(' ')

  const res = await fetchSeguro(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName,
      lastName: resto.join(' '),
      email,
      username: email,
      password: userData.password,
    }),
  })
  if (!res.ok) throw new Error('No se pudo completar el registro. Intentá de nuevo.')

  // DummyJSON no lo guarda de verdad, así que lo guardamos nosotros
  const nuevo = {
    id:       Date.now(),
    name:     userData.name.trim(),
    email,
    password: userData.password,
    avatar:   'https://api.dicebear.com/7.x/avataaars/svg?seed=' + encodeURIComponent(userData.name.trim()),
  }
  guardarUsuariosLocales([...leerUsuariosLocales(), nuevo])
  return nuevo
}