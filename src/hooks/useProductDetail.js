/**
 * hooks/useProductDetail.js
 *
 * Hook para obtener el detalle de un producto por su ID.
 * Se usa en la página /producto/:id
 *
 * Uso: const { product, loading, error } = useProductDetail(id)
 * Si el id cambia, re-fetchea automáticamente.
 */

import { useState, useEffect } from 'react'
import { fetchProductById } from '../services/api'

export function useProductDetail(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!id) return

    setLoading(true)
    setError(null)

    fetchProductById(id)
      .then(data => setProduct(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))

  }, [id])

  return { product, loading, error }
}