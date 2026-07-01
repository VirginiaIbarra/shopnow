/**
 * contexts/CartContext.jsx
 *
 * Maneja el estado global del carrito de compras.
 * Expone: carrito, agregarProducto, eliminarProducto,
 * vaciarCarrito, cambiarCantidad, total, cantidadItems
 */

import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([])

  function agregarProducto(producto) {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === producto.id)
      if (existe) {
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  function eliminarProducto(id) {
    setCarrito(prev => prev.filter(item => item.id !== id))
  }

  function vaciarCarrito() {
    setCarrito([])
  }

  function cambiarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
      eliminarProducto(id)
      return
    }
    setCarrito(prev =>
      prev.map(item =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    )
  }

  const total = carrito.reduce(
    (acc, item) => acc + item.price * item.cantidad, 0
  )

  const cantidadItems = carrito.reduce(
    (acc, item) => acc + item.cantidad, 0
  )

  return (
    <CartContext.Provider value={{
      carrito,
      agregarProducto,
      eliminarProducto,
      vaciarCarrito,
      cambiarCantidad,
      total,
      cantidadItems,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}