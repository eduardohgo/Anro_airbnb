export default function Contact() {
  return (
    <main className="page formPage">
      <section className="pageHero compact">
        <p className="eyebrow">Contacto</p>
        <h1>Solicita informacion</h1>
        <p>Esta ventana sera visual por ahora; despues guardara solicitudes en la base de datos.</p>
      </section>

      <form className="formCard">
        <label>
          Nombre completo
          <input placeholder="Escribe tu nombre" />
        </label>
        <label>
          Telefono
          <input placeholder="Numero de contacto" />
        </label>
        <label>
          Correo
          <input placeholder="correo@ejemplo.com" />
        </label>
        <label>
          Terreno de interes
          <select>
            <option>Residencial Las Palmas</option>
            <option>Privada Monte Real</option>
            <option>Residencial San Angel</option>
          </select>
        </label>
        <label>
          Mensaje
          <textarea placeholder="Quiero recibir mas informacion..." />
        </label>
        <button type="button">Enviar solicitud</button>
      </form>
    </main>
  );
}

