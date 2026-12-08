export function Boton({
  children,
  tipo = 'button',
  variante = 'primario',
  tamano = '',
  deshabilitado = false,
  cargando = false,
  className = '',
  onClick,
  ...rest
}) {
  const estilosVariante = {
    primario: { backgroundColor: '#ff6b9d', color: '#fff', border: 'none' },
    secundario: { backgroundColor: '#457b9d', color: '#fff', border: 'none' },
    oscuro: { backgroundColor: '#333', color: '#fff', border: 'none' },
    peligro: { backgroundColor: '#e63946', color: '#fff', border: 'none' },
    contorno: { backgroundColor: 'transparent', color: '#ff6b9d', border: '2px solid #ff6b9d' },
  };

  const tamanoClase = tamano === 'sm' ? 'btn-sm' : tamano === 'lg' ? 'btn-lg' : '';

  return (
    <button
      type={tipo}
      disabled={deshabilitado || cargando}
      onClick={onClick}
      className={`btn fw-semibold ${tamanoClase} ${className}`.trim()}
      style={{
        borderRadius: '6px',
        transition: '0.2s ease',
        ...(estilosVariante[variante] || estilosVariante.primario),
      }}
      {...rest}
    >
      {cargando ? '⏳ Procesando...' : children}
    </button>
  );
}

export default Boton;
