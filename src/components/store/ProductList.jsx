import ProductCard from './ProductCard';

export function ProductList({ productos = [], onVerDetalle, mensajeVacio = 'No se encontraron productos disponibles.' }) {
  if (!productos || productos.length === 0) {
    return (
      <div className="text-center py-5 my-3 bg-light rounded border">
        <p className="fs-2 mb-2">🐾</p>
        <p className="text-muted fw-semibold mb-0">{mensajeVacio}</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {productos.map((producto) => (
        <div key={producto.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <ProductCard producto={producto} onVerDetalle={onVerDetalle} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
