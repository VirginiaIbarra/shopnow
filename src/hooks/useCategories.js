/**
 * hooks/useCategories.js
 *
 * Hook personalizado para obtener las categorías de la API.
 * Se ejecuta una sola vez al montar el componente.
 *
 * Uso: const { categories, loading } = useCategories()
 */

import { useState, useEffect } from 'react'
import { fetchCategories } from '../services/api'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  useEffect(() => {
    fetchCategories()
      .then(data => setCategories(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, []) // Array vacío: solo se ejecuta al montar

  return { categories, loading, error }
}