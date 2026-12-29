import '../style/footer.css';

function Footer() {
  return (
    <footer className="hydra-footer">
      <div className="hydra-footer__inner">
        <div className="hydra-footer__top">
          <div className="hydra-footer__brand">
            <div className="hydra-footer__logo">
              <span>Hydra</span>
              <span className="hydra-footer__asterisk" aria-hidden="true">
                ✳
              </span>
            </div>
            <p className="hydra-footer__tagline">
              Termos, uniformes y estetoscopios para tu día a día.
            </p>
          </div>

          <div className="hydra-footer__columns">
            <div className="hydra-footer__col">
              <h3 className="hydra-footer__heading">CATÁLOGOS</h3>
              <ul className="hydra-footer__list">
                <li>
                  <a href="#termos">Termos</a>
                </li>
                <li>
                  <a href="#uniformes">Uniformes</a>
                </li>
                <li>
                  <a href="#estetoscopios">Estetoscopios</a>
                </li>
              </ul>
            </div>

            <div className="hydra-footer__col">
              <h3 className="hydra-footer__heading">AYUDA</h3>
              <ul className="hydra-footer__list">
                <li>
                  <a href="#como-reservar">Cómo reservar</a>
                </li>
                <li>
                  <a href="#contacto">Contacto</a>
                </li>
                <li>
                  <a href="#privacidad">Aviso de privacidad</a>
                </li>
                <li>
                  <a href="#politicas">Políticas</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="hydra-footer__divider" />

        <div className="hydra-footer__bottom">
          <span>Hydra · Catálogo de reserva</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
