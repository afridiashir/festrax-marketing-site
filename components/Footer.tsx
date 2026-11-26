export default function Footer() {
  return (
    <>
      <footer className="footer">
        <svg className="sprig sprig-dark footer-sprig" viewBox="0 0 160 160" aria-hidden="true">
          <use href="#floral-sprig" />
        </svg>
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="lockup" href="#top" aria-label="Festrax home">
              <img src="/festrax-mark.svg" alt="" width="36" height="36" />
              <span className="wordmark wordmark-reversed">
                Festra<span>x</span>
              </span>
            </a>
            <p>
              Smart Marquee Management. Bookings, payments and records for marquees, wedding halls and event venues.
            </p>
            <p className="footer-script">Every event, perfectly managed</p>
          </div>
          <div>
            <h3>Product</h3>
            <ul>
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#how">How it works</a>
              </li>
              <li>
                <a href="#website">Hall website</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <a href="#">About Seltrax</a>
              </li>
              <li>
                <a href="#">Privacy</a>
              </li>
              <li>
                <a href="#">Terms</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>

            <ul className="contact-list">
              <li>
                <svg className="icon">
                  <use href="#i-message" />
                </svg>
                <a href="https://wa.me/923001234567">WhatsApp +92 300 1234567</a>
              </li>
              <li>
                <svg className="icon">
                  <use href="#i-mail" />
                </svg>
                <a href="mailto:hello@festrax.pk">hello@festrax.pk</a>
              </li>
              <li>
                <svg className="icon">
                  <use href="#i-pin" />
                </svg>
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>Festrax by Seltrax © 2026</p>
          <ul className="social">
            <li>
              <a href="#">Instagram</a>
            </li>
            <li>
              <a href="#">Facebook</a>
            </li>
            <li>
              <a href="#">LinkedIn</a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
