import { useState, useEffect, useCallback } from 'react';

export function extraerMensajeError(err, fallback = 'Ocurrió un error al procesar la solicitud.') {
  if (!err) return fallback;
  if (typeof err === 'string') return err;
  if (err.response && err.response.data) {
    const data = err.response.data;
    if (data.message) return data.message;
    if (data.error) return data.error;
  }
  if (err.message) {
    if (err.message.includes('Network Error')) {
      return 'No se pudo conectar con el servidor backend. Verifica que esté activo en el puerto 8080.';
    }
    return err.message;
  }
  return fallback;
}

export function useCarga(fnPromesa, dependencias = [], opciones = {}) {
  const { valorInicial = null, inmediato = true } = opciones;
  const [datos, setDatos] = useState(valorInicial);
  const [cargando, setCargando] = useState(inmediato);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  const recargar = useCallback(() => {
    setTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!inmediato && tick === 0) {
      setCargando(false);
      return;
    }

    let activo = true;
    setCargando(true);
    setError(null);

    Promise.resolve()
      .then(() => fnPromesa())
      .then((resultado) => {
        if (activo) {
          setDatos(resultado);
          setCargando(false);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(extraerMensajeError(err));
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencias, tick]);

  return { datos, setDatos, cargando, error, setError, recargar };
}

export default useCarga;
