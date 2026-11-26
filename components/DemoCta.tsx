import DemoForm from "./DemoForm";

export default function DemoCta() {
  return (
    <>
      <section className="section section-maroon cta" id="demo">
        <div className="container">
          <div className="invite">
            <svg className="sprig invite-tl" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#floral-sprig" />
            </svg>
            <svg className="sprig invite-br" viewBox="0 0 160 160" aria-hidden="true">
              <use href="#floral-sprig" />
            </svg>
            <div className="invite-inner">
              <svg className="ornament" viewBox="0 0 160 20" aria-hidden="true">
                <use href="#ornament" />
              </svg>
              <p className="kicker">You're invited</p>
              <h2>
                Ready to run your hall <span className="script">the smart way?</span>
              </h2>
              <p className="lead">
                Book a free 30-minute demo. We'll set up your halls and packages live on the call, so you can take your
                next booking in Festrax.
              </p>
              <p className="urdu" lang="ur" dir="rtl">
                شادی ہال بکنگ اب آسان
              </p>

              <DemoForm />
            </div>
          </div>
        </div>
        <div className="scallop scallop-maroon" aria-hidden="true"></div>
      </section>
    </>
  );
}
