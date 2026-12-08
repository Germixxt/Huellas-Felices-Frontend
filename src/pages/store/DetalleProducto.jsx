import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import { useCart } from '../../context/CartContext';
import productoService from '../../services/productoService';
import { formatearPrecio } from '../../utils/validaciones';
import ImagenProducto from '../../components/common/ImagenProducto';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';
import Aviso from '../../components/common/Aviso';
import Boton from '../../components/common/Boton';

export function DetalleProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarAlCarrito } = useCart();
  const [cantidad, setCantidad] = useState(1);
  const [agregadoMsg, setAgregadoMsg] = useState('');

  const {
    datos: producto,
    cargando,
    error,
    recargar,
  } = useCarga(() => productoService.obtenerPorId(id), [id]);

  if (cargando) {
    return (
      <main>
        <Cargando texto="Cargando ficha del producto..." />
      </main>
    );
  }

  if (error || !producto) {
    return (
      <main className="container my-4">
        <MensajeError mensaje={error || 'Producto no encontrado'} onReintentar={recargar} />
        <Link to="/productos" className="btn btn-outline-secondary mt-3">
          ← Volver al Catálogo
        </Link>
      </main>
    );
  }

  const sinStock = Number(producto.stock) <= 0;
  const precioFinal = producto.precioFinal ?? producto.precioOferta ?? producto.precio;

  const handleAgregar = () => {
    if (sinStock) return;
    agregarAlCarrito(producto, cantidad);
    setAgregadoMsg(`Se agregaron ${cantidad} unidad(es) de "${producto.nombre}" al carrito.`);
  };

  return (
    <main style={{ maxWidth: '1050px', margin: '30px auto' }}>
      <div className="mb-3">
        <Link to="/productos" className="text-decoration-none fw-semibold" style={{ color: '#ff6b9d' }}>
          ← Volver al catálogo de productos
        </Link>
      </div>

      {agregadoMsg && (
        <Aviso
          tipo="exito"
          titulo="¡Producto añadido!"
          mensaje={agregadoMsg}
          onCerrar={() => setAgregadoMsg('')}
        />
      )}

      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-5 text-center p-4 bg-light rounded">
          <ImagenProducto
            src={producto.imagenUrl}
            alt={producto.nombre}
            codigo={producto.codigo}
            style={{ maxWidth: '260px', maxHeight: '260px' }}
          />
        </div>

        <div className="col-12 col-md-7">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span
              className="badge rounded-pill px-3 py-2"
              style={{ backgroundColor: producto.categoriaColor || '#ff6b9d', color: 'white' }}
            >
              {producto.categoriaNombre}
            </span>
            <span className="badge bg-secondary">Código: {producto.codigo}</span>
            {producto.especie && <span className="badge bg-light text-dark border">🐾 {producto.especie}</span>}
          </div>

          <h1 className="h2 fw-bold mb-2">{producto.nombre}</h1>
          <p className="text-secondary mb-3">{producto.descripcion}</p>

          <div className="p-3 bg-light rounded mb-3">
            <div className="d-flex align-items-baseline gap-3">
              <span className="fs-2 fw-bold" style={{ color: '#ff6b9d' }}>
                {formatearPrecio(precioFinal)}
              </span>
              {producto.enOferta && (
                <>
                  <span className="text-muted text-decoration-line-through fs-5">
                    {formatearPrecio(producto.precio)}
                  </span>
                  <span className="badge bg-danger">¡Precio Oferta!</span>
                </>
              )}
            </div>
            <div className="mt-2 small">
              <strong>Disponibilidad:</strong>{' '}
              {sinStock ? (
                <span className="text-danger fw-bold">Agotado temporalmente</span>
              ) : (
                <span className="text-success fw-semibold">{producto.stock} unidades disponibles</span>
              )}
              {producto.critico && !sinStock && (
                <span className="badge bg-warning text-dark ms-2">⚡ ¡Últimas unidades!</span>
              )}
            </div>
          </div>

          {!sinStock && (
            <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="cantidadInput" className="fw-semibold">
                  Cantidad:
                </label>
                <input
                  id="cantidadInput"
                  type="number"
                  min={1}
                  max={producto.stock}
                  value={cantidad}
                  onChange={(e) =>
                    setCantidad(Math.max(1, Math.min(producto.stock, Number(e.target.value) || 1)))
                  }
                  className="form-control text-center m-0"
                  style={{ width: '80px' }}
                />
              </div>

              <Boton variante="primario" onClick={handleAgregar}>
                🛒 Añadir al Carrito
              </Boton>

              <Boton
                variante="secundario"
                onClick={() => {
                  agregarAlCarrito(producto, cantidad);
                  navigate('/carrito');
                }}
              >
                💳 Comprar Ahora
              </Boton>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default DetalleProducto;
