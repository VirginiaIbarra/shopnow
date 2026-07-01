/**
 * hooks/useProducts.js
 *
 * Hook personalizado para obtener productos de la API.
 * Encapsula loading, error y el array de productos.
 *
 * Uso: const { products, loading, error } = useProducts({ limit: 12 })
 * Cuando los parámetros cambian, re-fetchea automáticamente.
 */

import { useState, useEffect } from 'react'
import { fetchProducts } from '../services/api'

export function useProducts(params = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProducts(params)
        if (!cancelled) setProducts(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()

    return () => { cancelled = true }

  }, [JSON.stringify(params)]) // eslint-disable-line

  return { products, loading, error }
}