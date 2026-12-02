import { useState } from 'react';
import { validarCheckout } from '../../utils/validaciones';
import CampoFormulario from '../common/CampoFormulario';
import Boton from '../common/Boton';

export function FormularioCheckout({
  direccionInicial = '',
  cargando = false,
  onSubmit,
}) {
  const [form, setForm] = useState({
    direccionEnvio: direccionInicial || '',
    metodoPago: 'Tarjeta de Crédito',
    notas: '',
  });
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarCheckout(form);
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
      return;
    }
    if (onSubmit) {
      onSubmit({
        direccionEnvio: form.direccionEnvio.trim(),
        metodoPago: form.metodoPago,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card border-0 shadow-sm p-4">
      <h4 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
        🚚 Datos de Despacho y Pago
      </h4>

      <CampoFormulario
        name="direccionEnvio"
        etiqueta="Dirección de Envío"
        placeholder="Ej: Av. Pedro de Valdivia 481, Providencia"
        valor={form.direccionEnvio}
        onChange={handleChange}
        error={errores.direccionEnvio}
        requerido
      />

      <CampoFormulario
        name="metodoPago"
        etiqueta="Método de Pago"
        tipo="select"
        valor={form.metodoPago}
        onChange={handleChange}
        error={errores.metodoPago}
        requerido
        opciones={[
          { value: 'Tarjeta de Crédito', label: '💳 Tarjeta de Crédito (Webpay)' },
          { value: 'Débito Redcompra', label: '🏦 Tarjeta de Débito (Redcompra)' },
          { value: 'Transferencia Bancaria', label: '📲 Transferencia Electrónica' },
        ]}
      />

      <CampoFormulario
        name="notas"
        etiqueta="Indicaciones adicionales para el repartidor (opcional)"
        tipo="textarea"
        filas={2}
        placeholder="Ej: Dejar en conserjería o llamar al llegar..."
        valor={form.notas}
        onChange={handleChange}
      />

      <Boton
        tipo="submit"
        variante="primario"
        cargando={cargando}
        className="w-100 py-2 mt-2"
      >
        🔒 Confirmar Compra y Generar Boleta
      </Boton>
    </form>
  );
}

export default FormularioCheckout;
