import { useState, useEffect } from 'react';
import { validarProducto } from '../../utils/validaciones';
import CampoFormulario from '../common/CampoFormulario';
import Boton from '../common/Boton';

const ESTADO_INICIAL = {
  codigo: '',
  nombre: '',
  descripcion: '',
  especie: 'Perros y Gatos',
  precio: '',
  precioOferta: '',
  stock: '',
  stockCritico: 5,
  imagenUrl: 'http://localhost:8080/img/productos/PET001.png',
  categoriaId: '',
};

export function FormularioProducto({
  productoInicial = null,
  categorias = [],
  cargando = false,
  onSubmit,
  onCancelar,
}) {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (productoInicial) {
      setForm({
        codigo: productoInicial.codigo || '',
        nombre: productoInicial.nombre || '',
        descripcion: productoInicial.descripcion || '',
        especie: productoInicial.especie || 'Perros y Gatos',
        precio: productoInicial.precio ?? '',
        precioOferta: productoInicial.precioOferta ?? '',
        stock: productoInicial.stock ?? '',
        stockCritico: productoInicial.stockCritico ?? 5,
        imagenUrl: productoInicial.imagenUrl || 'http://localhost:8080/img/productos/PET001.png',
        categoriaId: productoInicial.categoriaId ?? (categorias[0]?.id || ''),
      });
    } else {
      setForm({
        ...ESTADO_INICIAL,
        categoriaId: categorias[0]?.id || '',
      });
    }
    setErrores({});
  }, [productoInicial, categorias]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarProducto(form);
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
      return;
    }

    const payload = {
      codigo: form.codigo.trim().toUpperCase(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      especie: form.especie.trim() || 'Perros y Gatos',
      precio: Number(form.precio),
      precioOferta: form.precioOferta !== '' && Number(form.precioOferta) > 0 ? Number(form.precioOferta) : null,
      stock: Number(form.stock),
      stockCritico: form.stockCritico !== '' ? Number(form.stockCritico) : 5,
      imagenUrl: form.imagenUrl.trim(),
      categoriaId: Number(form.categoriaId),
    };

    if (onSubmit) {
      onSubmit(payload);
    }
  };

  const opcionesCategorias = [
    { value: '', label: '-- Selecciona categoría --' },
    ...categorias.map((c) => ({ value: c.id, label: `${c.icono || '🐾'} ${c.nombre}` })),
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="card border-0 shadow-sm p-4 mb-4">
      <h5 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
        {productoInicial ? `✏️ Editar Producto (${productoInicial.codigo})` : '➕ Nuevo Producto'}
      </h5>

      <div className="row g-3">
        <div className="col-12 col-md-4">
          <CampoFormulario
            name="codigo"
            etiqueta="Código"
            placeholder="PET013"
            valor={form.codigo}
            onChange={handleChange}
            error={errores.codigo}
            requerido
          />
        </div>
        <div className="col-12 col-md-8">
          <CampoFormulario
            name="nombre"
            etiqueta="Nombre del Producto"
            placeholder="Ej: Arnés Reflectante Acolchado"
            valor={form.nombre}
            onChange={handleChange}
            error={errores.nombre}
            requerido
          />
        </div>

        <div className="col-12 col-md-6">
          <CampoFormulario
            name="categoriaId"
            etiqueta="Categoría"
            tipo="select"
            valor={form.categoriaId}
            onChange={handleChange}
            error={errores.categoriaId}
            opciones={opcionesCategorias}
            requerido
          />
        </div>

        <div className="col-12 col-md-6">
          <CampoFormulario
            name="especie"
            etiqueta="Especie / Subtipo"
            tipo="select"
            valor={form.especie}
            onChange={handleChange}
            opciones={[
              { value: 'Perros y Gatos', label: '🐾 Perros y Gatos' },
              { value: 'Perros', label: '🐕 Perros' },
              { value: 'Gatos', label: '🐱 Gatos' },
            ]}
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <CampoFormulario
            name="precio"
            etiqueta="Precio Normal (CLP)"
            tipo="number"
            valor={form.precio}
            onChange={handleChange}
            error={errores.precio}
            requerido
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <CampoFormulario
            name="precioOferta"
            etiqueta="Precio Oferta (Opcional)"
            tipo="number"
            valor={form.precioOferta}
            onChange={handleChange}
            error={errores.precioOferta}
            ayuda="Dejar vacío si no está en oferta"
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <CampoFormulario
            name="stock"
            etiqueta="Stock Disponible"
            tipo="number"
            valor={form.stock}
            onChange={handleChange}
            error={errores.stock}
            requerido
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <CampoFormulario
            name="stockCritico"
            etiqueta="Umbral Stock Crítico"
            tipo="number"
            valor={form.stockCritico}
            onChange={handleChange}
            error={errores.stockCritico}
          />
        </div>

        <div className="col-12">
          <CampoFormulario
            name="imagenUrl"
            etiqueta="URL de Imagen"
            placeholder="http://localhost:8080/img/productos/PET001.png"
            valor={form.imagenUrl}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <CampoFormulario
            name="descripcion"
            etiqueta="Descripción"
            tipo="textarea"
            filas={2}
            valor={form.descripcion}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="d-flex justify-content-end gap-2 mt-3">
        {onCancelar && (
          <Boton variante="oscuro" onClick={onCancelar}>
            Cancelar
          </Boton>
        )}
        <Boton tipo="submit" variante="primario" cargando={cargando}>
          💾 Guardar Producto
        </Boton>
      </div>
    </form>
  );
}

export default FormularioProducto;
