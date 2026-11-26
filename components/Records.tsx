export default function Records() {
  return (
    <>
      <section className="section section-dark showcase">
        <svg className="sprig sprig-dark sprig-tr" viewBox="0 0 160 160" aria-hidden="true">
          <use href="#floral-sprig" />
        </svg>
        <div className="container split split-records">
          <div className="frame records" aria-label="Example list of booking records">
            <div className="rec-toolbar">
              <span className="rec-search">
                <svg className="icon">
                  <use href="#i-search" />
                </svg>
                Search name, phone or date
              </span>
              <span className="chip">December</span>
              <span className="chip hide-sm">All halls</span>
              <span className="rec-export hide-sm">
                <svg className="icon">
                  <use href="#i-download" />
                </svg>
                Export
              </span>
            </div>
            <table className="rec-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Customer</th>
                  <th className="hide-sm">Event</th>
                  <th className="hide-sm num">Guests</th>
                  <th className="num">Balance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>05 Dec</td>
                  <td>Butt family</td>
                  <td className="hide-sm">Mehndi</td>
                  <td className="hide-sm num">300</td>
                  <td className="num">Rs 0</td>
                  <td>
                    <span className="pill pill-confirmed">Paid</span>
                  </td>
                </tr>
                <tr>
                  <td>06 Dec</td>
                  <td>Rana family</td>
                  <td className="hide-sm">Walima</td>
                  <td className="hide-sm num">550</td>
                  <td className="num">Rs 120,000</td>
                  <td>
                    <span className="pill pill-confirmed">Confirmed</span>
                  </td>
                </tr>
                <tr>
                  <td>11 Dec</td>
                  <td>Qureshi family</td>
                  <td className="hide-sm">Barat</td>
                  <td className="hide-sm num">450</td>
                  <td className="num">Rs 260,000</td>
                  <td>
                    <span className="pill pill-confirmed">Confirmed</span>
                  </td>
                </tr>
                <tr>
                  <td>13 Dec</td>
                  <td>Hassan family</td>
                  <td className="hide-sm">Nikah</td>
                  <td className="hide-sm num">200</td>
                  <td className="num">Rs 80,000</td>
                  <td>
                    <span className="pill pill-tentative">Tentative</span>
                  </td>
                </tr>
                <tr>
                  <td>14 Dec</td>
                  <td>Malik family</td>
                  <td className="hide-sm">Barat</td>
                  <td className="hide-sm num">400</td>
                  <td className="num">Rs 470,000</td>
                  <td>
                    <span className="pill pill-confirmed">Confirmed</span>
                  </td>
                </tr>
                <tr>
                  <td>17 Dec</td>
                  <td>Sheikh family</td>
                  <td className="hide-sm">Dholki</td>
                  <td className="hide-sm num">150</td>
                  <td className="num">Rs 45,000</td>
                  <td>
                    <span className="pill pill-cancelled">Cancelled</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="rec-foot">
              <span>December: 14 bookings</span>
              <span>
                Pending balances <strong data-count="975000">Rs 975,000</strong>
              </span>
            </div>
          </div>

          <div className="showcase-copy">
            <svg className="ornament ornament-left" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Records</p>
            <h2>Every booking and every rupee, on record</h2>
            <p className="lead">
              Customer details, event dates, menus, guest counts, payments and notes, saved together and easy to find
              for years.
            </p>
            <ul className="highlights">
              <li>
                <svg className="icon">
                  <use href="#i-search" />
                </svg>
                <div>
                  <h3>Find any booking in seconds</h3>
                  <p>Search by name, phone number, date or hall, even from last season.</p>
                </div>
              </li>
              <li>
                <svg className="icon">
                  <use href="#i-wallet" />
                </svg>
                <div>
                  <h3>Daily cash book</h3>
                  <p>Every advance, instalment and expense, totalled each evening.</p>
                </div>
              </li>
              <li>
                <svg className="icon">
                  <use href="#i-download" />
                </svg>
                <div>
                  <h3>Export for your accountant</h3>
                  <p>Download bookings and payments as Excel or PDF at month end.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="scallop" aria-hidden="true"></div>
      </section>
    </>
  );
}
