import { Link } from 'react-router-dom';

export function CategoryCard({ categoria, cantidadProductos, onClick }) {
  if (!categoria) return null;

  return (
    <div
      className="card h-100 border-0 shadow-sm text-center p-3"
      style={{
        borderRadius: '12px',
        borderTop: `4px solid ${categoria.color || '#ff6b9d'}`,
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
      }}
      onClick={() => onClick && onClick(categoria)}
    >
      <div className="fs-1 mb-2">{categoria.icono || '🐾'}</div>
      <h5 className="fw-bold mb-1" style={{ color: categoria.color || '#ff6b9d' }}>
        {categoria.nombre}
      </h5>
      {categoria.descripcion && (
        <p className="text-muted small mb-2">{categoria.descripcion}</p>
      )}
      {cantidadProductos !== undefined && (
        <span className="badge bg-light text-dark border mb-2">
          {cantidadProductos} productos
        </span>
      )}
      <div className="mt-auto">
        <Link
          to={`/productos?categoriaId=${categoria.id}`}
          className="btn btn-sm fw-semibold text-white"
          style={{ backgroundColor: categoria.color || '#ff6b9d', borderRadius: '6px' }}
          onClick={(e) => e.stopPropagation()}
        >
          Ver productos →
        </Link>
      </div>
    </div>
  );
}

export default CategoryCard;
