export default function Faq() {
  return (
    <>
      <section className="section section-blush" id="faq">
        <div className="container">
          <div className="s-head">
            <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Good to know</p>
            <h2>
              Questions <span className="t-maroon">owners ask us</span>
            </h2>
          </div>
          <div className="faq">
            <details>
              <summary>
                Can I bring in my old bookings from a diary or Excel?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Yes. Send us your Excel sheet or photos of your diary pages and our team will enter your upcoming
                bookings and advances for you during setup.
              </p>
            </details>
            <details>
              <summary>
                Does it handle advances and instalments?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Yes. Record as many payments as you like against each booking, by cash, bank transfer, JazzCash or
                Easypaisa. Festrax keeps the balance up to date and shows what's due each week.
              </p>
            </details>
            <details>
              <summary>
                Can invoices and receipts be in Urdu?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Yes. Every invoice and receipt can be printed or sent on WhatsApp in English or Urdu, with your hall's
                name, logo and terms.
              </p>
            </details>
            <details>
              <summary>
                Can my manager and staff have their own logins?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Yes. Give each person their own login and choose what they can see. For example, a manager can take
                bookings without seeing your monthly income.
              </p>
            </details>
            <details>
              <summary>
                What is the WhatsApp booking assistant?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Included in your plan, and optional. It replies to enquiries on your WhatsApp number with availability
                and package prices, and passes serious enquiries to you. You can switch it off at any time.
              </p>
            </details>
            <details>
              <summary>
                Can I connect my own domain to my hall website?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Yes. If you already own a domain like yourhall.pk, point it to Festrax with a simple DNS setting and we
                will guide you through it on WhatsApp. If you don't have one yet, your website goes live straight away
                on a free yourhall.festrax.pk address, and secure HTTPS is included either way.
              </p>
            </details>
            <details>
              <summary>
                Is my data safe?
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>
                Your data is encrypted, backed up daily and never shared with other venues. You can export everything at
                any time, and it's deleted if you leave.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
