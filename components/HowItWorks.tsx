export default function HowItWorks() {
  return (
    <>
      <section className="section section-blush" id="how">
        <div className="container">
          <div className="s-head">
            <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">How it works</p>
            <h2>
              Up and running <span className="script">in one afternoon</span>
            </h2>
            <p className="lead">
              No new hardware and no training course. If your manager can use WhatsApp, they can use Festrax.
            </p>
          </div>
          <div className="arches">
            <svg className="arches-path" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M60 60 C 250 0, 350 0, 500 40 S 750 80, 940 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="3 9"
                strokeLinecap="round"
              />
            </svg>
            <ol className="arch-list">
              <li className="arch">
                <span className="arch-num">1</span>
                <span className="arch-icon">
                  <svg className="icon">
                    <use href="#i-building" />
                  </svg>
                </span>
                <h3>Add your halls and packages</h3>
                <p>Enter halls, capacities, menus and prices, or send us your rate card and we'll set it up.</p>
              </li>
              <li className="arch">
                <span className="arch-num">2</span>
                <span className="arch-icon">
                  <svg className="icon">
                    <use href="#i-calendar" />
                  </svg>
                </span>
                <h3>Take bookings and advances</h3>
                <p>Add a booking in under a minute, take the advance and hand over a printed or WhatsApp receipt.</p>
              </li>
              <li className="arch">
                <span className="arch-num">3</span>
                <span className="arch-icon">
                  <svg className="icon">
                    <use href="#i-chart" />
                  </svg>
                </span>
                <h3>Track payments and events</h3>
                <p>Follow balances, menus and staff for every event, and see your month's income at a glance.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
