function Salud() {
  const tipsPerros = [
    { titulo: 'Vacunación y Desparasitación', texto: 'Mantén al día la vacuna óctuple y antirrábica. Desparasita interna y externamente cada 3 meses.' },
    { titulo: 'Paseos y Ejercicio Diario', texto: 'Al menos 30 a 45 minutos de caminata para evitar ansiedad, sobrepeso y mantener articulaciones sanas.' },
    { titulo: 'Higiene Dental', texto: 'Cepilla sus dientes con pasta dental canina o usa snacks dentales para evitar la acumulación de sarro.' },
  ];

  const tipsGatos = [
    { titulo: 'Control de Bolas de Pelo', texto: 'Cepilla su pelaje regularmente y ofrécele malta o alimento con fibra para favorecer la digestión.' },
    { titulo: 'Hidratación Constante', texto: 'Los gatos beben poca agua estancada. Prefiere fuentes de agua en movimiento y combina alimento húmedo.' },
    { titulo: 'Enriquecimiento Ambiental', texto: 'Rascadores verticales y zonas altas reducen el estrés y protegen tus muebles de arañazos.' },
  ];

  const curiosidades = [
    '🐶 La nariz de cada perro es única, semejante a la huella dactilar de un ser humano.',
    '🐱 Los gatos pasan cerca del 70% de sus vidas durmiendo y el 15% acicalándose.',
    '🐶 Los perros tienen un sentido del olfato entre 10.000 y 100.000 veces más agudo que el humano.',
    '🐱 El ronroneo de los gatos emite una frecuencia (20-140 Hz) que promueve la regeneración ósea y alivio de tejidos.',
  ];

  return (
    <main>
      <section>
        <h1 className="text-center mb-3">🏥 Salud y Bienestar Animal</h1>
        <p className="text-center text-muted mb-5">
          Guía práctica de prevención, cuidados veterinarios y bienestar para tus mascotas.
        </p>

        <div className="row g-4 mb-5">
          <div className="col-12 col-md-6">
            <div className="card h-100 shadow-sm border-0 p-3" style={{ borderRadius: '10px' }}>
              <h4 className="fs-5 fw-bold mb-3" style={{ color: '#ff6b9d' }}>🐶 Cuidados Esenciales para Perros</h4>
              <ul className="list-group list-group-flush">
                {tipsPerros.map((tip, idx) => (
                  <li key={idx} className="list-group-item px-0">
                    <strong>{tip.titulo}:</strong> <span className="text-muted">{tip.texto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="card h-100 shadow-sm border-0 p-3" style={{ borderRadius: '10px' }}>
              <h4 className="fs-5 fw-bold mb-3" style={{ color: '#ff6b9d' }}>🐱 Cuidados Esenciales para Gatos</h4>
              <ul className="list-group list-group-flush">
                {tipsGatos.map((tip, idx) => (
                  <li key={idx} className="list-group-item px-0">
                    <strong>{tip.titulo}:</strong> <span className="text-muted">{tip.texto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="p-4" style={{ backgroundColor: '#fff3f7', borderRadius: '10px', borderLeft: '5px solid #ff6b9d' }}>
          <h4 className="fs-5 fw-bold mb-3" style={{ color: '#ff6b9d' }}>✨ Datos Curiosos del Mundo Animal</h4>
          <ul className="mb-0 text-muted" style={{ lineHeight: '1.8' }}>
            {curiosidades.map((dato, idx) => (
              <li key={idx}>{dato}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Salud;
