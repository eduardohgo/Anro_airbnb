import { lands } from "../data/lands.js";

export default function Detail({ selectedId, onNavigate }) {
  const land = lands.find((item) => item.id === selectedId) ?? lands[0];

  return (
    <main className="page detailPage">
      <section className="detailHeader">
        <div>
          <p className="eyebrow">Detalle del terreno</p>
          <h1>{land.title}</h1>
          <p>{land.location}</p>
        </div>
        <strong>{land.price}</strong>
      </section>

      <section className="gallery">
        <img className="mainPhoto" src={land.image} alt={land.title} />
        <div>
          <img src={lands[1].image} alt="Referencia residencial" />
          <img src={lands[2].image} alt="Referencia de acceso" />
        </div>
      </section>

      <section className="detailLayout">
        <article className="detailContent">
          <h2>Informacion general</h2>
          <div className="infoGrid">
            <span>Medidas: {land.size}</span>
            <span>Superficie: {land.area}</span>
            <span>Estado: {land.status}</span>
            <span>Tipo de pago: Contado / financiamiento</span>
          </div>

          <h2>Descripcion</h2>
          <p>{land.description}</p>

          <h2>Servicios</h2>
          <div className="chips big">
            {land.services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </div>

          <h2>Ubicacion</h2>
          <div className="mapMock">Mapa de ubicacion del terreno</div>
        </article>

        <aside className="contactCard">
          <h3>Solicita informacion</h3>
          <p>Un asesor de ANRO puede ayudarte con disponibilidad, visita y formas de pago.</p>
          <button type="button" onClick={() => onNavigate("contacto")}>
            Pedir informacion
          </button>
          <button className="secondary" type="button" onClick={() => onNavigate("agendar")}>
            Agendar visita
          </button>
        </aside>
      </section>
    </main>
  );
}

