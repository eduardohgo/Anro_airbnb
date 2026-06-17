import PropertyCard from "../components/PropertyCard.jsx";
import { lands } from "../data/lands.js";

export default function Catalog({ onViewDetail }) {
  return (
    <main className="page">
      <section className="pageHero compact">
        <p className="eyebrow">Catalogo</p>
        <h1>Terrenos disponibles</h1>
        <p>Explora opciones por precio, ubicacion, medidas y estado.</p>
      </section>

      <section className="filters">
        <select>
          <option>Ciudad</option>
          <option>Huejutla de Reyes</option>
          <option>Poza Rica</option>
        </select>
        <select>
          <option>Precio</option>
          <option>Hasta $500,000</option>
          <option>Hasta $750,000</option>
        </select>
        <select>
          <option>Estado</option>
          <option>Disponible</option>
          <option>Apartado</option>
        </select>
        <button type="button">Aplicar filtros</button>
      </section>

      <section className="propertyGrid catalogGrid">
        {lands.map((land) => (
          <PropertyCard key={land.id} land={land} onViewDetail={onViewDetail} />
        ))}
      </section>
    </main>
  );
}

