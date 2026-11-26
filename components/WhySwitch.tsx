export default function WhySwitch() {
  return (
    <>
      <section className="section" id="why">
        <div className="container">
          <div className="s-head">
            <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
              <use href="#ornament" />
            </svg>
            <p className="kicker">Why halls switch</p>
            <h2>
              No more double bookings, <span className="t-maroon">lost diaries or missed advances</span>
            </h2>
            <p className="lead">
              Your diary, your manager's phone and a drawer of receipts can't keep up in shaadi season. Festrax keeps it
              all in one place.
            </p>
          </div>

          <div className="before-after">
            <figure className="ba-side">
              <div className="diary" aria-label="A paper booking diary with crossed-out entries">
                <p className="diary-title">December · Hall A</p>
                <ul className="diary-lines">
                  <li>
                    <span>14 Dec</span> Malik sahab, barat, 400 guests
                  </li>
                  <li className="struck">
                    <span>14 Dec</span> Ahmed family, walima??
                  </li>
                  <li>
                    <span>18 Dec</span> Advance? Call Qureshi sahab
                  </li>
                  <li className="struck">
                    <span>20 Dec</span> Mehndi enquiry, number lost
                  </li>
                  <li>
                    <span></span>&nbsp;
                  </li>
                </ul>
                <span className="stamp">Double booked</span>
              </div>
              <figcaption>
                <strong>Before:</strong> a diary, three phones and a lot of hope.
              </figcaption>
            </figure>

            <svg className="ba-arrow" viewBox="0 0 120 60" aria-hidden="true">
              <path
                d="M6 40 C 36 6, 78 6, 110 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              <path
                d="M100 22 L111 31 L98 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <figure className="ba-side">
              <div className="cal-card" aria-label="Festrax booking calendar for December">
                <div className="cal-head">
                  <p className="console-title">December 2026 · Hall A</p>
                  <span className="live">
                    <span className="live-dot"></span>Live
                  </span>
                </div>
                <div className="cal-grid" aria-hidden="true">
                  <b>M</b>
                  <b>T</b>
                  <b>W</b>
                  <b>T</b>
                  <b>F</b>
                  <b>S</b>
                  <b>S</b>
                  <i></i>
                  <i>1</i>
                  <i>2</i>
                  <i>3</i>
                  <i className="c">4</i>
                  <i className="c">5</i>
                  <i className="c">6</i>
                  <i>7</i>
                  <i>8</i>
                  <i>9</i>
                  <i>10</i>
                  <i className="c">11</i>
                  <i className="c">12</i>
                  <i className="h">13</i>
                  <i>14</i>
                  <i>15</i>
                  <i>16</i>
                  <i>17</i>
                  <i className="c">18</i>
                  <i className="c">19</i>
                  <i className="c">20</i>
                  <i>21</i>
                  <i>22</i>
                  <i>23</i>
                  <i>24</i>
                  <i className="c">25</i>
                  <i className="c">26</i>
                  <i className="h">27</i>
                  <i>28</i>
                  <i>29</i>
                  <i>30</i>
                  <i className="h">31</i>
                </div>
                <ul className="cal-legend">
                  <li>
                    <span className="sw c"></span>Confirmed
                  </li>
                  <li>
                    <span className="sw h"></span>Tentative
                  </li>
                  <li>
                    <span className="sw"></span>Free
                  </li>
                </ul>
              </div>
              <figcaption>
                <strong>With Festrax:</strong> one calendar your whole team shares, so a date can only be booked once.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
