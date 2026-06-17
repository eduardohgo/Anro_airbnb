export default function PropertyCard({ land, onViewDetail }) {
  return (
    <article className="propertyCard">
      <div className="propertyImageWrap">
        <img src={land.image} alt={land.title} />
        <span>{land.badge}</span>
      </div>

      <div className="propertyInfo">
        <div className="propertyMeta">
          <span className={land.status === "Disponible" ? "statusAvailable" : "statusReserved"}>
            {land.status}
          </span>
          <strong>{land.price}</strong>
        </div>

        <h3>{land.title}</h3>
        <p>{land.location}</p>

        <div className="chips">
          <span>{land.size}</span>
          <span>{land.area}</span>
          <span>{land.services[0]}</span>
        </div>

        <button type="button" onClick={() => onViewDetail(land.id)}>
          Ver detalles
        </button>
      </div>
    </article>
  );
}

