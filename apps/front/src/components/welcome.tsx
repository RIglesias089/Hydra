import welcomeImage from '../assets/images/banner-test.png';

function Welcome() {
  return (
    <main>
      <section className="welcome-container">
        <div className="welcome-text">
          <p className="top-text">Nuestra selección de temporada</p>

          <h1 className="main-text">
            Para tu ritmo, dentro y fuera del turno.
          </h1>

          <p className="second-text">
            Termos, uniformes FIGS y estetoscopios. Elige tus favoritos,
            resérvalos en línea y coordina el pago por WhatsApp.
          </p>

          <a href="#termos" className="cta-button">
            Explorar catálogo <span>↗</span>
          </a>
        </div>

        <div className="welcome-image">
          <img
            src={welcomeImage}
            alt="Termo rosa, uniformes médicos y estetoscopio"
          />
        </div>
      </section>
    </main>
  );
}

export default Welcome;
