import { FAQS } from "@/lib/site";

export default function Faq() {
  return (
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
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <svg className="icon">
                  <use href="#i-chevron" />
                </svg>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
