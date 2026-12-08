import SearchBar from './SearchBar';

export function FiltrosProductos({
  categorias = [],
  categoriaSeleccionada = '',
  onCategoriaChange,
  busqueda = '',
  onBusquedaChange,
  soloOfertas = false,
  onSoloOfertasChange,
  ordenPrecio = '',
  onOrdenPrecioChange,
  onLimpiar,
}) {
  return (
    <div className="card border-0 shadow-sm p-3 mb-4 bg-light" style={{ borderRadius: '12px' }}>
      <div className="row g-3 align-items-center">
        <div className="col-12 col-md-5">
          <SearchBar valor={busqueda} onChange={onBusquedaChange} />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <select
            className="form-select m-0"
            value={categoriaSeleccionada}
            onChange={(e) => onCategoriaChange && onCategoriaChange(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="">🏷️ Todas las categorías</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icono || '🐾'} {c.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="col-6 col-sm-3 col-md-2">
          <select
            className="form-select m-0"
            value={ordenPrecio}
            onChange={(e) => onOrdenPrecioChange && onOrdenPrecioChange(e.target.value)}
            aria-label="Ordenar por precio"
          >
            <option value="">Orden por defecto</option>
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>
        </div>

        <div className="col-6 col-sm-3 col-md-2 d-flex align-items-center justify-content-between gap-2">
          <div className="form-check form-switch m-0">
            <input
              className="form-check-input"
              type="checkbox"
              id="filtroOfertasSwitch"
              checked={soloOfertas}
              onChange={(e) => onSoloOfertasChange && onSoloOfertasChange(e.target.checked)}
            />
            <label className="form-check-label small fw-semibold" htmlFor="filtroOfertasSwitch">
              🔥 Ofertas
            </label>
          </div>

          {(categoriaSeleccionada || busqueda || soloOfertas || ordenPrecio) && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={onLimpiar}
              title="Restablecer filtros"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FiltrosProductos;
