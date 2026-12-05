"use client";

import { useEffect, useRef, useState } from "react";

import { CONTACT, repairs, useLang } from "./i18n";

const Bolt = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
  </svg>
);

const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

/** Hero, option A ("photo stage"): the work, large, under a deep-blue fade, with one yellow action. */
export function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="hero__photo">
        {/* stand-in photograph until Bijay Electronics sends its own workshop pictures */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sites/bijay/hero-standin-1376.webp" srcSet="/sites/bijay/hero-standin-800.webp 800w, /sites/bijay/hero-standin-1376.webp 1376w" sizes="(max-width: 960px) 100vw, 62vw" alt="" width={1376} height={768} fetchPriority="high" />
      </div>
      <div className="container">
        <div className="hero__copy" data-enter>
          <p className="hero__eyebrow" style={{ ["--i" as string]: 0 }}><Bolt />{t.hero.eyebrow}</p>
          <h1 id="hero-h" style={{ ["--i" as string]: 1 }}>
            {t.hero.h1a} <em>{t.hero.h1b}</em>
          </h1>
          <p className="lead" style={{ ["--i" as string]: 2 }}>{t.hero.lead}</p>
          <div className="hero__actions" style={{ ["--i" as string]: 3 }}>
            <a className="btn btn--primary" href="#book">{t.book}</a>
            <a className="btn btn--on-field" href={CONTACT.phone ? `tel:${CONTACT.phone}` : "#contact"}><PhoneIcon />{t.call}</a>
          </div>
          <ul className="hero__ticks" style={{ ["--i" as string]: 4 }}>
            {t.hero.ticks.map((x) => <li key={x}><Tick />{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;
const WHEN = ["today", "tomorrow", "week", "any"] as const;
type Field = "name" | "phone" | "device" | "problem";
type Form = { name: string; phone: string; device: string; problem: string; area: (typeof AREAS)[number]; visit: "home" | "shop"; when: (typeof WHEN)[number]; address: string; website: string };
const blank: Form = { name: "", phone: "", device: "", problem: "", area: "Kathmandu", visit: "home", when: "any", address: "", website: "" };

/** Digits only, without Nepal's +977, at most 10: handles "+977 98400-51000" pasted or typed. */
const cleanPhone = (v: string) => {
  const d = v.replace(/\D/g, "");
  return (d.length > 10 && d.startsWith("977") ? d.slice(3) : d).slice(0, 10);
};

function check(f: Form): Field[] {
  const bad: Field[] = [];
  if (f.name.trim().length < 2) bad.push("name");
  if (!/^9\d{9}$/.test(f.phone)) bad.push("phone");
  if (!f.device) bad.push("device");
  if (f.problem.trim().length < 3) bad.push("problem");
  return bad;
}

/** The booking form, right under the hero: every "Book a repair" on the page lands here. It emails Bijay. */
export function BookRepair() {
  const { t, lang } = useLang();
  const b = t.booking;
  const [f, setF] = useState<Form>(blank);
  const [bad, setBad] = useState<Field[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);
  const problemBox = useRef<HTMLTextAreaElement>(null);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((x) => ({ ...x, [k]: v }));
    if (bad.includes(k as Field)) setBad((x) => x.filter((y) => y !== k));
  };

  // a repair card's "Book" picks its device here and brings the form into view
  useEffect(() => {
    const onBook = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setF((x) => ({ ...x, device: id }));
      setBad((x) => x.filter((y) => y !== "device"));
      setState("idle");
      form.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      problemBox.current?.focus({ preventScroll: true });
    };
    window.addEventListener("bijay:book", onBook);
    return () => window.removeEventListener("bijay:book", onBook);
  }, []);

  const deviceEn = f.device === "other" ? "Other" : (repairs.find((r) => r.id === f.device)?.en[0] ?? "");
  const waText = `${b.h2}: ${deviceEn}. ${f.problem.trim()} (${f.name.trim()}, ${f.phone}, ${f.area})`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const wrong = check(f);
    setBad(wrong);
    if (wrong.length) {
      form.current?.querySelector<HTMLElement>(`[name="${wrong[0]}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, device: deviceEn, lang }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  const err = (k: Field) => (bad.includes(k) ? <p className="field__err" id={`err-${k}`}>{b.err[k]}</p> : null);
  const aria = (k: Field) => (bad.includes(k) ? { "aria-invalid": true as const, "aria-describedby": `err-${k}` } : {});

  return (
    <section className="section booking" aria-labelledby="book-h">
      <div className="container booking__grid">
        <div className="booking__head">
          <h2 id="book-h">{b.h2}</h2>
          <p className="lead">{b.lead}</p>
          <p className="booking__call">
            {b.doneFaster} <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
          </p>
        </div>

        {state === "sent" ? (
          <div className="book book--done" role="status">
            <span className="book__check" aria-hidden="true"><Tick /></span>
            <h3>{b.doneTitle}</h3>
            <p>{b.doneBody.replace("{name}", f.name.trim()).replace("{phone}", f.phone)}</p>
            <p>{b.doneFaster} <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a></p>
            <button className="btn btn--secondary" type="button" onClick={() => { setF(blank); setState("idle"); }}>{b.another}</button>
          </div>
        ) : (
          <form id="book" ref={form} className="book" noValidate onSubmit={submit}>
            <div className="field">
              <label htmlFor="bk-name">{b.name}</label>
              <input id="bk-name" name="name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="bk-phone">{b.phone}</label>
              <div className="tel">
                <span aria-hidden="true">+977</span>
                <input id="bk-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98XXXXXXXX"
                  value={f.phone} onChange={(e) => set("phone", cleanPhone(e.target.value))} {...aria("phone")} />
              </div>
              {err("phone") ?? <p className="field__hint">{b.phoneHint}</p>}
            </div>
            <div className="field">
              <label htmlFor="bk-device">{b.device}</label>
              <select id="bk-device" name="device" value={f.device} onChange={(e) => set("device", e.target.value)} {...aria("device")}>
                <option value="" disabled>{b.devicePick}</option>
                {repairs.map((r) => <option key={r.id} value={r.id}>{r[lang][0]}</option>)}
                <option value="other">{b.deviceOther}</option>
              </select>
              {err("device")}
            </div>
            <div className="field">
              <label htmlFor="bk-area">{b.area}</label>
              <select id="bk-area" name="area" value={f.area} onChange={(e) => set("area", e.target.value as Form["area"])}>
                {AREAS.map((a) => <option key={a} value={a}>{b.areas[a]}</option>)}
              </select>
            </div>
            <div className="field field--wide">
              <label htmlFor="bk-problem">{b.problem}</label>
              <textarea id="bk-problem" ref={problemBox} name="problem" rows={3} placeholder={b.placeholder} value={f.problem} onChange={(e) => set("problem", e.target.value)} {...aria("problem")} />
              {err("problem")}
            </div>
            <fieldset className="field">
              <legend>{b.visit}</legend>
              <div className="seg">
                {(["home", "shop"] as const).map((v) => (
                  <label key={v} className={f.visit === v ? "is-on" : undefined}>
                    <input type="radio" name="visit" value={v} checked={f.visit === v} onChange={() => set("visit", v)} />
                    {v === "home" ? b.visitHome : b.visitShop}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="bk-when">{b.when}</label>
              <select id="bk-when" name="when" value={f.when} onChange={(e) => set("when", e.target.value as Form["when"])}>
                {WHEN.map((w) => <option key={w} value={w}>{b.whenOpts[w]}</option>)}
              </select>
            </div>
            <div className="field field--wide">
              <label htmlFor="bk-address">{b.address} <span className="field__opt">({b.optional})</span></label>
              <input id="bk-address" name="address" autoComplete="street-address" value={f.address} onChange={(e) => set("address", e.target.value)} />
            </div>
            {/* a trap for spam bots: hidden from people and screen readers */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="bk-website">Website</label>
              <input id="bk-website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
            </div>
            <div className="field field--wide book__foot">
              <button className="btn btn--primary" type="submit" disabled={state === "sending"}>{state === "sending" ? b.sending : b.submit}</button>
              <div role="status" aria-live="polite">
                {bad.length > 0 && <p className="field__err">{b.err.fix}</p>}
              </div>
            </div>
            {state === "failed" && (
              <div className="handoff field--wide" role="alert">
                <p>{b.failed}</p>
                <div className="handoff__actions">
                  <a className="btn btn--secondary" href={`tel:${CONTACT.phone}`}><PhoneIcon />{t.call} {CONTACT.phone}</a>
                  <a className="btn btn--secondary" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">{b.whatsapp}</a>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
