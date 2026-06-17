export default function AdminDashboard({ onNavigate }) {
  return (
    <main className="adminLayout">
      <aside className="adminSidebar">
        <strong>ANRO Admin</strong>
        <button type="button">Dashboard</button>
        <button type="button" onClick={() => onNavigate("gestionar")}>
          Terrenos
        </button>
        <button type="button">Solicitudes</button>
        <button type="button">Citas</button>
        <button type="button" onClick={() => onNavigate("inicio")}>
          Ver sitio
        </button>
      </aside>

      <section className="adminContent">
        <p className="eyebrow">Panel administrativo</p>
        <h1>Resumen general</h1>

        <div className="adminStats">
          <article>
            <span>Disponibles</span>
            <strong>24</strong>
          </article>
          <article>
            <span>Apartados</span>
            <strong>4</strong>
          </article>
          <article>
            <span>Vendidos</span>
            <strong>8</strong>
          </article>
          <article>
            <span>Solicitudes</span>
            <strong>6</strong>
          </article>
        </div>

        <div className="adminTable">
          <div>
            <strong>Cliente</strong>
            <strong>Terreno</strong>
            <strong>Estado</strong>
          </div>
          <div>
            <span>Carlos Hidalgo</span>
            <span>Las Palmas</span>
            <span>Nueva</span>
          </div>
          <div>
            <span>Maria Lopez</span>
            <span>Monte Real</span>
            <span>En seguimiento</span>
          </div>
          <div>
            <span>Jose Hernandez</span>
            <span>San Angel</span>
            <span>Atendida</span>
          </div>
        </div>
      </section>
    </main>
  );
}

