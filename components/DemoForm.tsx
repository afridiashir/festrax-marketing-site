"use client";

import { useRef, useState, type FormEvent } from "react";

type Field = "name" | "hall" | "city" | "phone";
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Other"];

export default function DemoForm() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", hall: "", city: "", phone: "" });
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [showError, setShowError] = useState(false);
  const [done, setDone] = useState<{ name: string; hall: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (invalid[field] && value.trim()) setInvalid((i) => ({ ...i, [field]: false }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const bad: Partial<Record<Field, boolean>> = {
      name: !values.name.trim(),
      hall: !values.hall.trim(),
      city: !values.city,
      phone: values.phone.replace(/\D/g, "").length < 10,
    };
    setInvalid(bad);
    const firstBad = (Object.keys(bad) as Field[]).find((k) => bad[k]);
    if (firstBad) {
      setShowError(true);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    setShowError(false);

    // TODO: send the lead to your backend or CRM, e.g.
    // await fetch("/api/demo-requests", { method: "POST", body: JSON.stringify(values) });

    setDone({ name: values.name.trim().split(" ")[0], hall: values.hall.trim() });
  }

  if (done) {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h3>Shukriya, {done.name}.</h3>
        <p>We&apos;ll WhatsApp you within one working day to set up a demo for {done.hall}.</p>
      </div>
    );
  }

  return (
    <form className="demo-form" noValidate onSubmit={onSubmit} ref={formRef}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={invalid.name || undefined}
          />
        </div>
        <div className="field">
          <label htmlFor="f-hall">Hall or marquee name</label>
          <input
            id="f-hall"
            name="hall"
            type="text"
            autoComplete="organization"
            required
            value={values.hall}
            onChange={(e) => update("hall", e.target.value)}
            aria-invalid={invalid.hall || undefined}
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-city">City</label>
          <select
            id="f-city"
            name="city"
            required
            value={values.city}
            onChange={(e) => update("city", e.target.value)}
            aria-invalid={invalid.city || undefined}
          >
            <option value="" disabled>
              Choose a city
            </option>
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-phone">WhatsApp number</label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="03XX XXXXXXX"
            required
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={invalid.phone || undefined}
          />
        </div>
      </div>
      {showError && (
        <p className="form-error" role="alert">
          Please fill in all four fields so we can reach you.
        </p>
      )}
      <button className="btn btn-primary btn-block" type="submit">
        Book a free demo
      </button>
      <p className="caption">We&apos;ll WhatsApp you within one working day. No spam, ever.</p>
    </form>
  );
}
