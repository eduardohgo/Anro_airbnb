export default function Schedule() {
  return (
    <main className="page formPage">
      <section className="pageHero compact">
        <p className="eyebrow">Agenda</p>
        <h1>Agendar visita</h1>
        <p>Formulario visual para pedir una cita con un asesor de ventas.</p>
      </section>

      <form className="formCard">
        <label>
          Terreno
          <select>
            <option>Residencial Las Palmas</option>
            <option>Privada Monte Real</option>
            <option>Residencial San Angel</option>
          </select>
        </label>
        <label>
          Nombre completo
          <input placeholder="Nombre del interesado" />
        </label>
        <label>
          Telefono
          <input placeholder="Numero de WhatsApp" />
        </label>
        <div className="formRow">
          <label>
            Fecha
            <input type="date" />
          </label>
          <label>
            Hora
            <input type="time" />
          </label>
        </div>
        <label>
          Comentarios
          <textarea placeholder="Me interesa conocer el terreno y formas de pago" />
        </label>
        <button type="button">Confirmar visita</button>
      </form>
    </main>
  );
}

