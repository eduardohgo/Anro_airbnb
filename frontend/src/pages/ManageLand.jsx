export default function ManageLand() {
  return (
    <main className="page formPage">
      <section className="pageHero compact">
        <p className="eyebrow">Administracion</p>
        <h1>Agregar o editar terreno</h1>
        <p>Formulario visual que despues se conectara con PostgreSQL.</p>
      </section>

      <form className="formCard wide">
        <div className="formRow">
          <label>
            Nombre del terreno
            <input placeholder="Residencial Las Palmas" />
          </label>
          <label>
            Precio
            <input placeholder="$380,000 MXN" />
          </label>
        </div>
        <div className="formRow">
          <label>
            Medidas
            <input placeholder="10 x 20 m" />
          </label>
          <label>
            Superficie
            <input placeholder="200 m2" />
          </label>
        </div>
        <label>
          Ubicacion
          <input placeholder="Ciudad, colonia o referencia" />
        </label>
        <label>
          Estado
          <select>
            <option>Disponible</option>
            <option>Apartado</option>
            <option>Vendido</option>
          </select>
        </label>
        <label>
          Descripcion
          <textarea placeholder="Descripcion comercial del terreno" />
        </label>
        <label>
          Fotos
          <input type="file" multiple />
        </label>
        <button type="button">Guardar terreno</button>
      </form>
    </main>
  );
}

