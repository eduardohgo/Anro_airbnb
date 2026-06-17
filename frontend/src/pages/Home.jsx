import "../styles/Home.css";

const terrenos = [
  {
    nombre: "Residencial Las Palmas",
    ubicacion: "Huejutla de Reyes, Hidalgo",
    superficie: "200 m²",
    medidas: "10 x 20 m",
    precio: "$380,000 MXN",
    estado: "Disponible",
    imagen:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    nombre: "Privada Monte Real",
    ubicacion: "Huejutla de Reyes, Hidalgo",
    superficie: "250 m²",
    medidas: "12.5 x 20 m",
    precio: "$450,000 MXN",
    estado: "Disponible",
    imagen:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    nombre: "Residencial San Ángel",
    ubicacion: "Huejutla de Reyes, Hidalgo",
    superficie: "180 m²",
    medidas: "9 x 20 m",
    precio: "$320,000 MXN",
    estado: "Apartado",
    imagen:
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  return (
    <div className="homePage">
      <header className="homeNavbar">
        <div className="homeLogo">
          <img src="/img/logo-anro.png" alt="ANRO" />
        </div>

        <nav className="homeMenu">
          <a className="active" href="#">Inicio</a>
          <a href="#">Terrenos</a>
          <a href="#">Mapa</a>
          <a href="#">Financiamiento</a>
          <a href="#">Nosotros</a>
          <a href="#">Contacto</a>
        </nav>

        <button className="advisorButton">☏ Asesor en línea</button>
      </header>

      <section className="homeHero">
        <div className="heroContent">
          <p className="miniTitle">Tu futuro empieza aquí</p>
          <h1>
            Encuentra el terreno ideal para construir
            <span> tu mejor historia</span>
          </h1>
          <p className="heroText">
            Descubre nuestros terrenos residenciales en ubicaciones exclusivas
            y con la seguridad que tu inversión merece.
          </p>
        </div>

        <div className="searchPanel">
          <div className="searchOption">
            <span className="searchIcon">⌖</span>
            <div>
              <small>Ubicación</small>
              <p>Ciudad o zona</p>
            </div>
          </div>

          <div className="searchOption">
            <span className="searchIcon">$</span>
            <div>
              <small>Precio máximo</small>
              <p>Sin límite</p>
            </div>
          </div>

          <div className="searchOption">
            <span className="searchIcon">□</span>
            <div>
              <small>Tamaño mínimo</small>
              <p>m²</p>
            </div>
          </div>

          <div className="searchOption">
            <span className="searchIcon">◇</span>
            <div>
              <small>Estado</small>
              <p>Todos</p>
            </div>
          </div>

          <button className="searchButton">⌕ Buscar terrenos</button>
        </div>
      </section>

      <main className="homeMain">
        <section className="featuredSection">
          <div className="sectionTop">
            <div>
              <p className="sectionLabel">Terrenos destacados</p>
              <h2>Invierte en lugares que lo tienen todo</h2>
            </div>

            <button className="seeAllButton">Ver todos los terrenos →</button>
          </div>

          <div className="landGrid">
            {terrenos.map((terreno) => (
              <article className="landCard" key={terreno.nombre}>
                <div className="landImage">
                  <img src={terreno.imagen} alt={terreno.nombre} />
                  <span className={terreno.estado === "Disponible" ? "tag available" : "tag reserved"}>
                    {terreno.estado}
                  </span>
                  <button className="favoriteButton">♡</button>
                </div>

                <div className="landInfo">
                  <h3>{terreno.nombre}</h3>
                  <p className="landLocation">⌖ {terreno.ubicacion}</p>

                  <div className="landDetails">
                    <span>▣ {terreno.superficie}</span>
                    <span>⌗ {terreno.medidas}</span>
                  </div>

                  <div className="landBottom">
                    <strong>{terreno.precio}</strong>
                    <button>Ver detalles</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="benefitsBar">
          <div className="benefitItem">
            <span>✓</span>
            <div>
              <h4>Seguridad Jurídica</h4>
              <p>Todos nuestros terrenos cuentan con documentación en regla.</p>
            </div>
          </div>

          <div className="benefitItem">
            <span>$</span>
            <div>
              <h4>Facilidades de Pago</h4>
              <p>Planes de financiamiento accesibles y sin complicaciones.</p>
            </div>
          </div>

          <div className="benefitItem">
            <span>⌖</span>
            <div>
              <h4>Ubicaciones Premium</h4>
              <p>Terrenos en zonas de alta plusvalía y crecimiento.</p>
            </div>
          </div>

          <div className="benefitItem">
            <span>▥</span>
            <div>
              <h4>Desarrollos de Calidad</h4>
              <p>Fraccionamientos diseñados para tu comodidad y tranquilidad.</p>
            </div>
          </div>
        </section>

        <section className="advisorSection">
          <div className="advisorText">
            <p className="sectionLabel">¿Tienes dudas?</p>
            <h2>Contacta a uno de nuestros asesores</h2>
            <p>
              Estamos listos para ayudarte a encontrar el terreno perfecto para ti.
            </p>
            <button>☏ Hablar con asesor</button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80"
            alt="Desarrollo residencial"
          />
        </section>
      </main>

      <footer className="homeFooter">
        <div className="footerBrand">
          <img src="/img/logo-anro.png" alt="ANRO" />
          <p>Construimos más que terrenos, construimos tu futuro.</p>
          <div className="socials">
            <span>f</span>
            <span>◎</span>
            <span>☏</span>
          </div>
        </div>

        <div>
          <h4>Ubicación</h4>
          <p>Huejutla de Reyes, Hidalgo, México</p>
        </div>

        <div>
          <h4>Teléfono</h4>
          <p>771 123 4567</p>
        </div>

        <div>
          <h4>Correo</h4>
          <p>contacto@anro.com.mx</p>
        </div>
      </footer>
    </div>
  );
}