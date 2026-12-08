export function SearchBar({ valor = '', onChange, placeholder = 'Buscar producto por nombre, código o especie...' }) {
  return (
    <div className="input-group shadow-sm">
      <span className="input-group-text bg-white border-end-0">🔍</span>
      <input
        type="search"
        className="form-control border-start-0 m-0"
        placeholder={placeholder}
        value={valor}
        onChange={(e) => onChange && onChange(e.target.value)}
        aria-label="Buscar productos"
      />
      {valor && (
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => onChange && onChange('')}
          aria-label="Limpiar búsqueda"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
