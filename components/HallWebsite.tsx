export default function HallWebsite() {
  return (
    <>
      <section className="section section-blush" id="website">
        <svg className="sprig sprig-tl" viewBox="0 0 160 160" aria-hidden="true">
          <use href="#floral-sprig" />
        </svg>
        <div className="container split split-site">
          <div className="site-copy">
            <svg className="ornament ornament-left" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Your hall website</p>
            <h2>
              Your hall's own website, <span className="script">on your own domain</span>
            </h2>
            <p className="lead">
              Launch a beautiful website for your marquee in minutes. Connect your domain, show live availability and
              receive enquiries straight into Festrax.
            </p>
            <ul className="check-list">
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-globe" />
                  </svg>
                </span>
                <div>
                  <h3>Connect your own domain</h3>
                  <p>Use www.yourhall.pk, or start free on yourhall.festrax.pk. Secure HTTPS included.</p>
                </div>
              </li>
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-calendar" />
                  </svg>
                </span>
                <div>
                  <h3>Live availability</h3>
                  <p>Families see free dates straight from your Festrax calendar, so nobody asks for a booked day.</p>
                </div>
              </li>
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-message" />
                  </svg>
                </span>
                <div>
                  <h3>Enquiries land in Festrax</h3>
                  <p>Every website enquiry arrives as a new booking lead with name, date and guest count.</p>
                </div>
              </li>
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-building" />
                  </svg>
                </span>
                <div>
                  <h3>Halls, menus and gallery</h3>
                  <p>Ready-made pages for your halls, packages and photos, in English and Urdu.</p>
                </div>
              </li>
            </ul>
            <ol className="site-steps">
              <li>
                <span>1</span>Pick a design
              </li>
              <li>
                <span>2</span>Connect your domain
              </li>
              <li>
                <span>3</span>Go live
              </li>
            </ol>
          </div>

          <div className="site-stage">
            <div className="browser" aria-label="Example hall website built with Festrax">
              <div className="browser-bar">
                <span className="dots" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="url">
                  <svg className="icon">
                    <use href="#i-lock" />
                  </svg>
                  www.yourhall.pk
                </span>
              </div>
              <div className="site">
                <div className="site-nav">
                  <span className="site-logo">Your Marquee</span>
                  <span className="site-links">
                    <i>Halls</i>
                    <i>Menus</i>
                    <i>Gallery</i>
                    <i>Contact</i>
                  </span>
                </div>
                <div className="site-hero">
                  <p className="site-hero-kicker">Weddings · Mehndi · Walima</p>
                  <p className="site-hero-title">
                    Celebrate at <span>our</span> beautiful marquee
                  </p>
                  <span className="site-btn">Check availability</span>
                </div>
                <div className="site-avail">
                  <p className="site-avail-title">Choose your date</p>
                  <ul>
                    <li>
                      <b>Sat 14 Dec</b>
                      <span className="pill pill-cancelled">Booked</span>
                    </li>
                    <li>
                      <b>Sun 15 Dec</b>
                      <span className="pill pill-confirmed">Available</span>
                    </li>
                    <li>
                      <b>Fri 20 Dec</b>
                      <span className="pill pill-tentative">Few slots</span>
                    </li>
                  </ul>
                  <span className="site-btn site-btn-dark">Send enquiry</span>
                </div>
                <div className="site-gallery" aria-hidden="true">
                  <span className="g1">
                    <svg viewBox="0 0 160 160">
                      <use href="#floral-sprig" />
                    </svg>
                  </span>
                  <span className="g2">
                    <img src="/festrax-mark.svg" alt="" />
                  </span>
                  <span className="g3">
                    <svg viewBox="-210 -210 420 420">
                      <use href="#mandala" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <div className="float-chip site-chip-1" aria-hidden="true">
              <span className="chip-icon chip-ok">
                <svg className="icon">
                  <use href="#i-check" />
                </svg>
              </span>
              <span>
                <strong>Domain connected</strong>
                <small>yourhall.pk · HTTPS secure</small>
              </span>
            </div>
            <div className="float-chip site-chip-2" aria-hidden="true">
              <span className="chip-icon">
                <svg className="icon">
                  <use href="#i-bell" />
                </svg>
              </span>
              <span>
                <strong>New website enquiry</strong>
                <small>Rana family · Sun 15 Dec · 350 guests</small>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
