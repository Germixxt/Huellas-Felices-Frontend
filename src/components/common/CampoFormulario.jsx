export function CampoFormulario({
  id,
  name,
  etiqueta,
  tipo = 'text',
  valor,
  onChange,
  placeholder = '',
  error = '',
  requerido = false,
  opciones = [],
  filas = 3,
  ayuda = '',
  ...rest
}) {
  const inputId = id || name;

  return (
    <div className="mb-3 text-start">
      {etiqueta && (
        <label htmlFor={inputId} className="form-label fw-bold mb-1">
          {etiqueta} {requerido && <span className="text-danger">*</span>}
        </label>
      )}

      {tipo === 'textarea' ? (
        <textarea
          id={inputId}
          name={name}
          rows={filas}
          value={valor ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          required={requerido}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          {...rest}
        />
      ) : tipo === 'select' ? (
        <select
          id={inputId}
          name={name}
          value={valor ?? ''}
          onChange={onChange}
          required={requerido}
          className={`form-select ${error ? 'is-invalid' : ''}`}
          {...rest}
        >
          {opciones.map((op) => (
            <option key={op.value} value={op.value}>
              {op.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={inputId}
          name={name}
          type={tipo}
          value={valor ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          required={requerido}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          {...rest}
        />
      )}

      {ayuda && !error && <div className="form-text text-muted small">{ayuda}</div>}
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default CampoFormulario;
