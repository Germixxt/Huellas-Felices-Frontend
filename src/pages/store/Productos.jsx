import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import productoService from '../../services/productoService';
import categoriaService from '../../services/categoriaService';
import FiltrosProductos from '../../components/store/FiltrosProductos';
import ProductList from '../../components/store/ProductList';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Productos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [categoriaId, setCategoriaId] = useState(searchParams.get('categoriaId') || '');
  const [busqueda, setBusqueda] = useState(searchParams.get('q') || '');
  const [soloOfertas, setSoloOfertas] = useState(false);
  const [ordenPrecio, setOrdenPrecio] = useState('');

  useEffect(() => {
    const catParam = searchParams.get('categoriaId') || '';
    const qParam = searchParams.get('q') || '';
    setCategoriaId(catParam);
    setBusqueda(qParam);
  }, [searchParams]);

  const {
    datos: productos,
    cargando,
    error,
    recargar,
  } = useCarga(
    () => productoService.listar(categoriaId ? Number(categoriaId) : null),
    [categoriaId],
    { valorInicial: [] }
  );

  const { datos: categorias } = useCarga(() => categoriaService.listarTodas(), [], { valorInicial: [] });

  const handleCategoriaChange = (nuevoId) => {
    setCategoriaId(nuevoId);
    const params = {};
    if (nuevoId) params.categoriaId = nuevoId;
    if (busqueda) params.q = busqueda;
    setSearchParams(params);
  };

  const handleLimpiar = () => {
    setCategoriaId('');
    setBusqueda('');
    setSoloOfertas(false);
    setOrdenPrecio('');
    setSearchParams({});
  };

  const productosFiltrados = useMemo(() => {
    let lista = [...(productos || [])];

    if (busqueda.trim()) {
      const q = busqueda.trim().toLowerCase();
      lista = lista.filter(
        (p) =>
          p.nombre?.toLowerCase().includes(q) ||
          p.codigo?.toLowerCase().includes(q) ||
          p.descripcion?.toLowerCase().includes(q) ||
          p.especie?.toLowerCase().includes(q)
      );
    }

    if (soloOfertas) {
      lista = lista.filter((p) => p.enOferta);
    }

    if (ordenPrecio === 'asc') {
      lista.sort((a, b) => (a.precioFinal ?? a.precio) - (b.precioFinal ?? b.precio));
    } else if (ordenPrecio === 'desc') {
      lista.sort((a, b) => (b.precioFinal ?? b.precio) - (a.precioFinal ?? a.precio));
    }

    return lista;
  }, [productos, busqueda, soloOfertas, ordenPrecio]);

  return (
    <main style={{ maxWidth: '1240px', margin: '30px auto' }}>
      <div className="text-center mb-4">
        <h1 className="fw-bold mb-1" style={{ color: '#ff6b9d' }}>
          📦 Catálogo de Productos para Mascotas
        </h1>
        <p className="text-muted">
          Accesorios resistentes, camas acolchadas, juguetes dentales y comederos de acero inoxidable.
        </p>
      </div>

      <FiltrosProductos
        categorias={categorias || []}
        categoriaSeleccionada={categoriaId}
        onCategoriaChange={handleCategoriaChange}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        soloOfertas={soloOfertas}
        onSoloOfertasChange={setSoloOfertas}
        ordenPrecio={ordenPrecio}
        onOrdenPrecioChange={setOrdenPrecio}
        onLimpiar={handleLimpiar}
      />

      <MensajeError mensaje={error} onReintentar={recargar} />

      {cargando ? (
        <Cargando texto="Cargando productos del catálogo..." />
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3 px-1">
            <small className="text-muted fw-semibold">
              Mostrando {productosFiltrados.length} producto(s)
            </small>
          </div>
          <ProductList
            productos={productosFiltrados}
            onVerDetalle={(prod) => navigate(`/productos/${prod.id}`)}
            mensajeVacio="No encontramos productos que coincidan con los filtros seleccionados."
          />
        </>
      )}
    </main>
  );
}

export default Productos;
