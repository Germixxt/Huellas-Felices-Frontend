import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { STORAGE_KEYS } from '../services/api';

const CartContext = createContext(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return ctx;
}

function cargarCarritoInicial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => cargarCarritoInicial());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
    } catch {
      // Ignorar errores de cuota en storage
    }
  }, [items]);

  const agregarAlCarrito = useCallback((producto, cantidadSolicitada = 1) => {
    if (!producto || !producto.id) return false;
    const cant = Math.max(1, Number(cantidadSolicitada) || 1);
    const stockMax = producto.stock !== undefined && producto.stock !== null ? Number(producto.stock) : 99;
    if (stockMax <= 0) return false;

    const precioUnitario = producto.precioFinal ?? producto.precioOferta ?? producto.precio ?? 0;

    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === producto.id);
      if (idx >= 0) {
        const actual = prev[idx];
        const nuevaCantidad = Math.min(stockMax, actual.cantidad + cant);
        const copia = [...prev];
        copia[idx] = {
          ...actual,
          precio: precioUnitario,
          precioNormal: producto.precio ?? actual.precioNormal,
          enOferta: Boolean(producto.enOferta),
          stock: stockMax,
          cantidad: nuevaCantidad,
        };
        return copia;
      }
      return [
        ...prev,
        {
          id: producto.id,
          codigo: producto.codigo || `PET-${producto.id}`,
          nombre: producto.nombre,
          precio: precioUnitario,
          precioNormal: producto.precio ?? precioUnitario,
          enOferta: Boolean(producto.enOferta),
          imagenUrl: producto.imagenUrl || producto.imagen || '/img/collar.png',
          stock: stockMax,
          cantidad: Math.min(stockMax, cant),
          categoriaNombre: producto.categoriaNombre || '',
        },
      ];
    });
    return true;
  }, []);

  const actualizarCantidad = useCallback((productoId, nuevaCantidad) => {
    const cant = Number(nuevaCantidad);
    if (Number.isNaN(cant)) return;
    if (cant <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productoId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== productoId) return item;
        const max = item.stock !== undefined && item.stock !== null ? Number(item.stock) : 99;
        return { ...item, cantidad: Math.min(max, cant) };
      })
    );
  }, []);

  const quitarDelCarrito = useCallback((productoId) => {
    setItems((prev) => prev.filter((item) => item.id !== productoId && item.cartItemId !== productoId));
  }, []);

  const vaciarCarrito = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + (Number(item.cantidad) || 1), 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 1), 0),
    [items]
  );

  const total = subtotal;

  const value = useMemo(
    () => ({
      items,
      cart: items, // Alias de compatibilidad
      agregarAlCarrito,
      addToCart: agregarAlCarrito, // Alias de compatibilidad
      actualizarCantidad,
      quitarDelCarrito,
      removeFromCart: quitarDelCarrito, // Alias de compatibilidad
      vaciarCarrito,
      clearCart: vaciarCarrito, // Alias de compatibilidad
      totalItems,
      subtotal,
      total,
      cartTotal: total, // Alias de compatibilidad
    }),
    [items, agregarAlCarrito, actualizarCantidad, quitarDelCarrito, vaciarCarrito, totalItems, subtotal, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartContext;
