import type { CSSProperties } from "react";

export default function Payments() {
  return (
    <>
      <section className="section" id="payments">
        <div className="container split">
          <div>
            <svg className="ornament ornament-left" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Payments</p>
            <h2>
              Know who has paid, <span className="t-maroon">and who hasn't</span>
            </h2>
            <p className="lead">
              Record every advance, instalment and refund against its booking. Festrax works out the balance, reminds
              you before the due date and prints the receipt.
            </p>
            <ul className="check-list">
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-wallet" />
                  </svg>
                </span>
                <div>
                  <h3>Advances and instalments</h3>
                  <p>Any number of payments per booking, by cash, bank or mobile wallet.</p>
                </div>
              </li>
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-bell" />
                  </svg>
                </span>
                <div>
                  <h3>Due-date reminders</h3>
                  <p>See what's due this week, and send the family a polite WhatsApp reminder.</p>
                </div>
              </li>
              <li>
                <span className="badge badge-sm">
                  <svg className="icon">
                    <use href="#i-file" />
                  </svg>
                </span>
                <div>
                  <h3>Receipts in English and Urdu</h3>
                  <p>Every payment gets a numbered receipt with your hall's name and logo.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rules-wrap">
            <svg className="sprig sprig-card" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#floral-sprig" />
            </svg>
            <div className="frame ledger" aria-label="Example payment record for a booking">
              <div className="ledger-head">
                <div>
                  <p className="console-title">Malik family · Barat</p>
                  <p className="console-sub">Sat 14 Dec · Hall A · 400 guests · Gold package</p>
                </div>
                <span className="pill pill-confirmed">Confirmed</span>
              </div>
              <div className="ledger-sum">
                <div className="sum">
                  <p className="sum-label">Total</p>
                  <p className="sum-value" data-count="1120000">
                    Rs 1,120,000
                  </p>
                </div>
                <div className="sum">
                  <p className="sum-label">Paid</p>
                  <p className="sum-value" data-count="650000">
                    Rs 650,000
                  </p>
                </div>
                <div className="sum">
                  <p className="sum-label">Balance</p>
                  <p className="sum-value t-maroon" data-count="470000">
                    Rs 470,000
                  </p>
                </div>
              </div>
              <div className="progress" role="img" aria-label="58% paid">
                <span style={{ "--w": "58%" } as CSSProperties}></span>
              </div>
              <p className="progress-label">58% paid</p>
              <ul className="pay-list">
                <li>
                  <span className="pay-date">02 Nov</span>
                  <span className="pay-desc">
                    <strong>Advance</strong>Cash · Receipt #1042
                  </span>
                  <span className="pay-amt">Rs 150,000</span>
                  <span className="pill pill-confirmed">Paid</span>
                </li>
                <li>
                  <span className="pay-date">20 Nov</span>
                  <span className="pay-desc">
                    <strong>Instalment</strong>Bank transfer · Receipt #1078
                  </span>
                  <span className="pay-amt">Rs 500,000</span>
                  <span className="pill pill-confirmed">Paid</span>
                </li>
                <li>
                  <span className="pay-date">10 Dec</span>
                  <span className="pay-desc">
                    <strong>Final balance</strong>Reminder set for 7 Dec
                  </span>
                  <span className="pay-amt">Rs 470,000</span>
                  <span className="pill pill-tentative">Pending</span>
                </li>
              </ul>
              <div className="ledger-actions">
                <span className="btn btn-secondary btn-sm">Send receipt</span>
                <span className="btn btn-primary btn-sm">Record payment</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
