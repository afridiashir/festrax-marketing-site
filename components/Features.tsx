export default function Features() {
  return (
    <>
      <section className="section section-blush" id="features">
        <svg className="sprig sprig-tl" viewBox="0 0 160 160" aria-hidden="true">
          <use href="#floral-sprig" />
        </svg>
        <svg className="sprig sprig-br" viewBox="0 0 160 160" aria-hidden="true">
          <use href="#floral-sprig" />
        </svg>
        <div className="container">
          <div className="s-head">
            <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Features</p>
            <h2>
              Everything your hall runs on, <span className="script">in one place</span>
            </h2>
            <p className="lead">
              Bookings, payments, menus, staff and records, all connected, so nothing falls between the diary and the
              phone.
            </p>
          </div>

          <div className="team">
            <ul className="team-col team-left">
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-calendar" />
                  </svg>
                </span>
                <div>
                  <h3>Booking calendar</h3>
                  <p>See every hall and every date at a glance. Hold, confirm or cancel a booking in two taps.</p>
                  <p className="note">Hall-wise · holds · no double bookings</p>
                </div>
              </li>
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-wallet" />
                  </svg>
                </span>
                <div>
                  <h3>Advances and payments</h3>
                  <p>Advances, instalments and balances for every booking, with due-date reminders.</p>
                  <p className="note">Cash · bank transfer · JazzCash · Easypaisa</p>
                </div>
              </li>
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-utensils" />
                  </svg>
                </span>
                <div>
                  <h3>Catering and menus</h3>
                  <p>Build menu packages, set per-head prices and send final guest counts to the kitchen.</p>
                  <p className="note">Silver, Gold, Royal or your own</p>
                </div>
              </li>
            </ul>

            <div className="team-hub" aria-hidden="true">
              <div className="halo">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <img src="/festrax-mark.svg" alt="" width="120" height="120" />
              <svg className="hub-ring" viewBox="0 0 300 300">
                <circle
                  cx="150"
                  cy="150"
                  r="146"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="2 8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <ul className="team-col team-right">
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-users" />
                  </svg>
                </span>
                <div>
                  <h3>Staff management</h3>
                  <p>Roster waiters, cooks and decorators for each event, and keep track of attendance and wages.</p>
                  <p className="note">Shifts · attendance · wages</p>
                </div>
              </li>
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-file" />
                  </svg>
                </span>
                <div>
                  <h3>Invoices and receipts</h3>
                  <p>Print or WhatsApp branded invoices and receipts, in English or Urdu.</p>
                  <p className="note">Your logo, your terms</p>
                </div>
              </li>
              <li className="member">
                <span className="badge">
                  <svg className="icon">
                    <use href="#i-chart" />
                  </svg>
                </span>
                <div>
                  <h3>Reports and records</h3>
                  <p>Daily cash book, monthly income, pending balances and your best-selling packages.</p>
                  <p className="note">Export to Excel or PDF</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
