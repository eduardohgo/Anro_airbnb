export default function Login({ onNavigate }) {
  return (
    <main className="loginPage">
      <section className="loginCard">
        <span className="brandMark large">A</span>
        <p className="eyebrow">Panel ANRO</p>
        <h1>Acceso administrador</h1>
        <p>Entrada visual para el panel. El login real se conectara despues al backend.</p>

        <label>
          Correo
          <input placeholder="admin@anro.com" />
        </label>
        <label>
          Contrasena
          <input type="password" placeholder="********" />
        </label>

        <button type="button" onClick={() => onNavigate("admin")}>
          Iniciar sesion
        </button>
      </section>
    </main>
  );
}

