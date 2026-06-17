const menuItems = [
  { id: "inicio", label: "Inicio" },
  { id: "catalogo", label: "Terrenos" },
  { id: "detalle", label: "Detalle" },
  { id: "contacto", label: "Contacto" },
  { id: "admin", label: "Admin" },
];

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => onNavigate("inicio")}>
        <span className="brandMark">A</span>
        <span>
          <strong>ANRO</strong>
          <small>Terrenos Residenciales</small>
        </span>
      </button>

      <nav className="navLinks">
        {menuItems.map((item) => (
          <button
            className={currentPage === item.id ? "active" : ""}
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="navCta" type="button" onClick={() => onNavigate("agendar")}>
        Agendar visita
      </button>
    </header>
  );
}

