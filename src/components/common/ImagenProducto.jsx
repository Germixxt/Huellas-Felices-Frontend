import { useState, useEffect } from 'react';

const FALLBACK_IMAGES = {
  PET001: '/img/collar.png',
  PET002: '/img/placa.png',
  PET003: '/img/cama.png',
  PET004: '/img/juguete.png',
  PET005: '/img/plato.png',
  PET006: '/img/collar.png',
  PET007: '/img/cama.png',
  PET008: '/img/juguete.png',
  PET009: '/img/plato.png',
  PET010: '/img/placa.png',
  PET011: '/img/cama.png',
  PET012: '/img/juguete.png',
};

export function ImagenProducto({
  src,
  alt = 'Producto Huellas Felices',
  codigo = '',
  className = '',
  style = {},
  onClick,
}) {
  const fallbackLocal = (codigo && FALLBACK_IMAGES[codigo.toUpperCase()]) || '/img/collar.png';
  const [imgSrc, setImgSrc] = useState(src || fallbackLocal);
  const [usandoPlaceholderSvg, setUsandoPlaceholderSvg] = useState(false);

  useEffect(() => {
    setImgSrc(src || fallbackLocal);
    setUsandoPlaceholderSvg(false);
  }, [src, fallbackLocal]);

  const handleError = () => {
    if (imgSrc !== fallbackLocal) {
      setImgSrc(fallbackLocal);
    } else {
      setUsandoPlaceholderSvg(true);
    }
  };

  if (usandoPlaceholderSvg) {
    return (
      <div
        className={`d-flex flex-column align-items-center justify-content-center bg-light text-secondary rounded ${className}`}
        style={{ minHeight: '120px', cursor: onClick ? 'pointer' : 'default', ...style }}
        onClick={onClick}
        role="img"
        aria-label={alt}
      >
        <span style={{ fontSize: '2.2rem' }}>🐾</span>
        <small className="text-muted text-center px-2">{alt}</small>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={{ objectFit: 'contain', cursor: onClick ? 'pointer' : 'default', ...style }}
      onError={handleError}
      onClick={onClick}
    />
  );
}

export default ImagenProducto;
