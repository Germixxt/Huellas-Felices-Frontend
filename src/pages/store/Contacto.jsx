import { useState } from 'react';
import Aviso from '../../components/common/Aviso';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';

export function Contacto() {
  const [form, setForm] = useState({ nombre: '', correo: '', asunto: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.correo.trim() || !form.mensaje.trim()) return;
    setEnviado(true);
    setForm({ nombre: '', correo: '', asunto: '', mensaje: '' });
  };

  return (
    <main style={{ maxWidth: '1050px', margin: '30px auto' }}>
      <h1 className="fw-bold mb-2" style={{ color: '#ff6b9d' }}>
        📞 Contacto — Huellas Felices
      </h1>
      <p className="text-muted mb-4">
        ¿Tienes preguntas sobre tu pedido, productos o adopciones? ¡Escríbenos o visítanos en nuestras sucursales!
      </p>

      <div className="row g-4">
        <div className="col-12 col-md-5">
          <div className="contacto-info mt-0">
            <h5 className="fw-bold">📞 Teléfono</h5>
            <p className="mb-0">
              <strong>+56 9 1831733</strong> — Lun a Vie, 09:00 a 18:00 hrs
            </p>
          </div>

          <div className="contacto-info">
            <h5 className="fw-bold">📧 Email</h5>
            <p className="mb-0">
              <strong>contacto@huellasfelices.com</strong>
            </p>
          </div>

          <div className="contacto-info">
            <h5 className="fw-bold">📍 Sucursales</h5>
            <p className="mb-0">
              Sucursal Principal: San Joaquín 567<br />
              Sucursal La Florida: Walker Martínez 678<br />
              Sucursal Providencia: Pedro de Valdivia 481
            </p>
          </div>

          <div className="contacto-info mb-0">
            <h5 className="fw-bold">🕐 Horarios</h5>
            <p className="mb-0">
              Lunes a Viernes: 09:00 - 18:00<br />
              Sábado: 10:00 - 16:00 | Domingo: Cerrado
            </p>
          </div>
        </div>

        <div className="col-12 col-md-7">
          <div className="card border-0 shadow-sm p-4 bg-light">
            <h4 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
              ✉️ Envíanos un Mensaje
            </h4>

            {enviado && (
              <Aviso
                tipo="exito"
                titulo="¡Mensaje recibido!"
                mensaje="Nuestro equipo de atención a clientes de Huellas Felices te responderá a la brevedad."
                onCerrar={() => setEnviado(false)}
              />
            )}

            <form onSubmit={handleSubmit}>
              <CampoFormulario
                name="nombre"
                etiqueta="Nombre Completo"
                placeholder="Tu nombre"
                valor={form.nombre}
                onChange={handleChange}
                requerido
              />
              <CampoFormulario
                name="correo"
                etiqueta="Correo Electrónico"
                tipo="email"
                placeholder="tu@correo.cl"
                valor={form.correo}
                onChange={handleChange}
                requerido
              />
              <CampoFormulario
                name="asunto"
                etiqueta="Asunto"
                placeholder="Consulta sobre producto o pedido"
                valor={form.asunto}
                onChange={handleChange}
              />
              <CampoFormulario
                name="mensaje"
                etiqueta="Mensaje"
                tipo="textarea"
                filas={4}
                placeholder="Escribe tu consulta aquí..."
                valor={form.mensaje}
                onChange={handleChange}
                requerido
              />
              <Boton tipo="submit" variante="primario" className="w-100">
                📨 Enviar Consulta
              </Boton>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contacto;
