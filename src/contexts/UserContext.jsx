/**
 * contexts/UserContext.jsx
 *
 * Maneja el estado de autenticación del usuario.
 * Expone: usuario, token, loading, error, login, logout, registro
 */

import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, fetchUserProfile, registerUser } from '../services/api'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [token, setToken]     = useState(() => localStorage.getItem('token'))
  // Si hay token guardado, arrancamos "cargando" hasta recuperar el perfil
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')))
  const [error, setError]     = useState(null)

  // Al iniciar la app, si hay token guardado, recupera el perfil
  useEffect(() => {
    if (token && !usuario) {
      setLoading(true)
      fetchUserProfile(token)
        .then(data => setUsuario(data))
        .catch(() => {
          localStorage.removeItem('token')
          setToken(null)
        })
        .finally(() => setLoading(false))
    }
  }, []) // eslint-disable-line

  async function login(email, password) {
    setLoading(true)
    setError(null)
    try {
      const data = await loginUser(email, password)
      const accessToken = data.access_token
      setToken(accessToken)
      localStorage.setItem('token', accessToken)
      const perfil = await fetchUserProfile(accessToken)
      setUsuario(perfil)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUsuario(null)
    setToken(null)
    localStorage.removeItem('token')
  }

  // Solo crea la cuenta. El usuario inicia sesión después desde Login.
  async function registro(datos) {
    setLoading(true)
    setError(null)
    try {
      await registerUser(datos)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  return (
    <UserContext.Provider value={{ usuario, token, loading, error, login, logout, registro }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser debe usarse dentro de UserProvider')
  return ctx
}