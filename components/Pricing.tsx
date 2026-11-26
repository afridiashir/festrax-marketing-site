export default function Pricing() {
  return (
    <>
      <section className="section" id="pricing">
        <div className="container">
          <div className="s-head">
            <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Pricing</p>
            <h2>
              One simple plan, <span className="script">everything included</span>
            </h2>
            <p className="lead">No tiers and no hidden charges. Every feature, for every hall you run at your venue.</p>
          </div>

          <div className="price-stage">
            <div className="price-halo" aria-hidden="true"></div>
            <svg className="sprig price-sprig-l" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#floral-sprig" />
            </svg>
            <svg className="sprig price-sprig-r" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#floral-sprig" />
            </svg>

            <article className="price-card">
              <div className="price-top">
                <img src="/festrax-mark.svg" alt="" width="56" height="56" />
                <p className="price-plan">The complete plan</p>
                <p className="price-big">
                  <span className="price-rs">Rs</span>{" "}
                  <span data-count="6999" data-prefix="">
                    6,999
                  </span>
                </p>
                <p className="price-per">per venue, per month</p>
                <span className="pill pill-gold">14-day free trial</span>
              </div>

              <div className="price-divider" aria-hidden="true">
                <svg viewBox="0 0 160 20">
                  <use href="#ornament" />
                </svg>
              </div>

              <ul className="price-features">
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Unlimited bookings and halls
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Shared booking calendar
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Advances, instalments and balances
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Receipts in English and Urdu
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Catering and menu packages
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Staff, shifts and wages
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Reports and daily cash book
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Staff logins and permissions
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  WhatsApp booking assistant
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Priority WhatsApp support
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Your own hall website
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Custom domain and HTTPS
                </li>
              </ul>

              <a className="btn btn-gold btn-lg" href="#demo">
                Start your free trial
              </a>
              <p className="price-alt">
                or <a href="#demo">book a free demo</a> first
              </p>

              <ul className="assurances">
                <li>
                  <svg className="icon">
                    <use href="#i-shield" />
                  </svg>{" "}
                  No setup fee
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-download" />
                  </svg>{" "}
                  Free data import
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>{" "}
                  Cancel anytime
                </li>
              </ul>
            </article>
          </div>
          <p className="caption center pricing-note">Prices exclude tax. Pay yearly and get two months free.</p>
        </div>
      </section>
    </>
  );
}
