"use client";

import type { ReactNode } from "react";

import { PhoneIcon } from "./hero";
import { CONTACT, prices, repairPages, repairs, requestBooking, reviews, useLang } from "./i18n";

/* line icons, 24px grid, drawn in currentColor */
const ICONS: Record<string, ReactNode> = {
  washing: <><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M8 6h.01M11 6h.01" /></>,
  fridge: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M6 10h12M9 5v2M9 13v3" /></>,
  oven: <><rect x="2" y="5" width="20" height="14" rx="2" /><rect x="5" y="8" width="10" height="8" rx="1" /><path d="M18 9h.01M18 12h.01M18 15h.01" /></>,
  geyser: <><path d="M8 6a4 4 0 0 1 8 0v10a4 4 0 0 1-8 0z" /><path d="M12 20v2M10 9h4M12 9v4" /></>,
  pump: <><circle cx="9" cy="14" r="6" /><path d="M15 14h6M18 11v6M9 8V4h4" /><circle cx="9" cy="14" r="2" /></>,
  tv: <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  laptop: <><rect x="4" y="4" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>,
  inverter: <><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M21 11v2M11.5 9l-2 3h3l-2 3" /></>,
  sound: <><rect x="6" y="2" width="12" height="20" rx="2" /><circle cx="12" cy="14" r="4" /><circle cx="12" cy="7" r="1.5" /></>,
  wiring: <><path d="M9 2v6M15 2v6M12 18v4" /><path d="M6 8h12v4a6 6 0 0 1-12 0z" /></>,
  voltage: <><path d="M12 3v8M7 11h10M8.5 14h7M10.5 17h3" /><path d="M3 21h18" /></>,
  install: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" /></>,
  cctv: <><path d="M3 7l14-3 2 6-14 3z" /><path d="M7 12l1 4h4M3 21h4v-5" /></>,
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const groups = ["home", "gadgets", "electrical"] as const;

export function Repairs() {
  const { t, lang } = useLang();
  return (
    <section className="section repairs" id="repairs" aria-labelledby="repairs-h">
      <div className="container">
        <div className="head head--split">
          <h2 id="repairs-h">{t.repairs.h2}</h2>
          <p className="lead">{t.repairs.lead}</p>
        </div>

        <div className="sos">
          <span className="sos__icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>
          </span>
          <div className="sos__text">
            <h3>{t.repairs.emergencyTitle}</h3>
            <p>{t.repairs.emergencyText}</p>
          </div>
          {CONTACT.phone ? (
            <a className="btn btn--primary" href={`tel:${CONTACT.phone}`}><PhoneIcon />{t.repairs.emergencyCall}</a>
          ) : (
            <a className="btn btn--primary" href="#contact"><PhoneIcon />{t.repairs.emergencyNoPhone}</a>
          )}
        </div>

        {groups.map((g) => (
          <div className="rgroup" key={g}>
            <h3 className="rgroup__h">{t.repairs.groups[g]}</h3>
            <ul className="rgrid">
              {repairs.filter((r) => r.group === g).map((r) => {
                const [name, line] = r[lang];
                return (
                  <li key={r.id}>
                    <button className={r.photo ? "rcard rcard--photo" : "rcard"} type="button" onClick={() => requestBooking(r.id)}>
                      {r.photo ? (
                        <span className="rcard__pic" aria-hidden="true">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={r.photo} alt="" width={800} height={800} loading="lazy" />
                        </span>
                      ) : (
                        <span className="rcard__icon" aria-hidden="true">
                          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            {ICONS[r.id]}
                          </svg>
                        </span>
                      )}
                      <span className="rcard__name">{name}</span>
                      <span className="rcard__line">{line}</span>
                      <span className="rcard__from">{t.repairs.from(r.from)}</span>
                      <span className="rcard__go">{t.repairs.bookThis}<Arrow /></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="repairs__guides">
          <p>{t.service.guides}</p>
          <ul className="svc-links">
            {repairPages.map((p) => (
              <li key={p.slug}><a href={lang === "ne" ? `/ne/${p.slug}` : `/${p.slug}`}>{p[lang]}</a></li>
            ))}
          </ul>
        </div>

        <p className="repairs__missing">
          {t.repairs.missing} <a className="link" href="#book">{t.repairs.missingAsk}</a>
        </p>
      </div>
    </section>
  );
}

/** The numbers, right under the hero. 20+ years is Bijay's; the repair count is an estimate from it, to confirm. */
export function Proof() {
  const { t } = useLang();
  return (
    <section className="proof" aria-label={t.nav.about}>
      <div className="container">
        <ul className="proof__list">
          {t.proof.map(([n, label]) => (
            <li key={label}>
              <b>{n}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="section about" id="about" aria-labelledby="about-h">
      <div className="container about__grid">
        <div className="about__mark" aria-hidden="true">
          <b>{t.proof[0][0]}</b>
          <span>{a.years}</span>
        </div>
        <div>
          <h2 id="about-h">{a.h2}</h2>
          <p className="lead">{a.p1}</p>
          <p className="about__p2">{a.p2}</p>
          <ul className="about__points">
            {a.points.map(([h, p]) => (
              <li key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Real customer reviews from content.ts; nothing shows until there is one. */
export function Testimonials({ job }: { job?: string }) {
  const { t, lang } = useLang();
  // a repair page shows that repair's reviews, or the ones that name no repair
  const own = reviews.filter((r) => r.job === job);
  const shown = !job ? reviews : own.length ? own : reviews.filter((r) => !r.job);
  if (!shown.length) return null;
  return (
    <section className="section reviews" aria-labelledby="reviews-h">
      <div className="container">
        <h2 id="reviews-h">{t.reviews.h2}</h2>
        <ul className="reviews__list">
          {shown.map((r) => (
            <li key={r.name + r.text}>
              <figure>
                <blockquote lang={r.lang}>{r.text}</blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  {(r.job || r.place) && <span>{[repairs.find((x) => x.id === r.job)?.[lang][0], r.place].filter(Boolean).join(" · ")}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Usual prices and the repair warranty; a repair page shows the visit and its own repairs. */
export function Prices({ job }: { job?: string }) {
  const { t, lang } = useLang();
  return (
    <section className="section prices" id="prices" aria-labelledby="prices-h">
      <div className="container">
        <h2 id="prices-h">{t.prices.h2}</h2>
        <p className="lead">{t.prices.lead}</p>
        <ul className="prices__list">
          {prices.filter((p) => !job || !p.job || p.job === job).map((p) => (
            <li key={p.en}><span>{p[lang]}</span><b>{lang === "ne" ? "रु" : "NPR"} {p.npr}</b></li>
          ))}
        </ul>
        <h3>{t.prices.warrantyH}</h3>
        <p>{t.prices.warranty}</p>
      </div>
    </section>
  );
}

export function Faq({ items }: { items?: readonly (readonly string[])[] }) {
  const { t } = useLang();
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-h">
      <div className="container faq__grid">
        <h2 id="faq-h">{t.faq.h2}</h2>
        <div className="faq__list">
          {(items ?? t.faq.items).map(([q, ans], i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 8l5 5 5-5" />
                </svg>
              </summary>
              <p>{ans}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useLang();
  return (
    <section className="section how" id="how" aria-labelledby="how-h">
      <div className="container">
        <div className="head head--split">
          <h2 id="how-h">{t.how.h2}</h2>
          <p className="lead">{t.how.lead}</p>
        </div>
        <ol className="flow">
          {t.how.steps.map(([title, line], i) => (
            <li key={title} className={i === 2 ? "is-key" : undefined}>
              <span className="flow__n" aria-hidden="true">{i + 1}</span>
              <h3>{title}</h3>
              <p>{line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Where Bijay works, district by district, with the neighbourhoods named: what local searches match on. */
export function Areas() {
  const { t } = useLang();
  const a = t.areasSec;
  return (
    <section className="section areas" id="areas" aria-labelledby="areas-h">
      <div className="container">
        <div className="head head--split">
          <h2 id="areas-h">{a.h2}</h2>
          <p className="lead">{a.lead}</p>
        </div>
        <div className="areas__grid">
          {a.districts.map(([d, h, places]) => (
            <article key={d} className="areas__d">
              <p className="areas__name">{d}</p>
              <h3>{h}</h3>
              <p>{places}</p>
              <p className="areas__more">{a.more}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t, lang } = useLang();
  const rows: [string, ReactNode][] = [
    [t.contact.phone, <a key="p" href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>],
    [t.contact.whatsapp, <a key="w" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">{t.contact.chat}</a>],
    [t.contact.areas, CONTACT.areas[lang]],
    [t.contact.hours, CONTACT.hours[lang]],
    [t.contact.office, <>{CONTACT.office[lang]}<span className="contact__note">{t.contact.officeNote}</span><a className="contact__map" href={CONTACT.officeMap} target="_blank" rel="noopener noreferrer">{t.contact.map}</a></>],
  ];
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <div className="container contact__grid">
        <div>
          <h2 id="contact-h">{t.contact.h2}</h2>
          <p className="lead">{t.contact.lead}</p>
          <dl className="contact__list">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="btn-row">
            <a className="btn btn--primary" href="#book">{t.book}</a>
            <a className="btn btn--secondary" href={`tel:${CONTACT.phone}`}><PhoneIcon />{t.call} {CONTACT.phone}</a>
          </div>
        </div>
        <div className="contact__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/bijay/contact-bijay.webp" alt={t.contact.photo} width={1040} height={1040} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, lang, at } = useLang();
  return (
    <footer className="foot">
      <div className="container">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="foot__logo" src="/sites/bijay/wordmark-white.webp" alt="Bijay Electronics" width={640} height={121} loading="lazy" />
        <p className="foot__statement">{t.foot.statement}</p>
        <div className="foot__cols foot__cols--three">
          <nav aria-labelledby="f-links">
            <h3 id="f-links">{t.foot.links}</h3>
            <ul>
              <li><a href={at("repairs")}>{t.nav.repairs}</a></li>
              <li><a href="#how">{t.nav.how}</a></li>
              <li><a href="#prices">{t.nav.prices}</a></li>
              <li><a href={at("about")}>{t.nav.about}</a></li>
              <li><a href="#faq">{t.nav.faq}</a></li>
              <li><a href="#areas">{t.nav.areas}</a></li>
              <li><a href="#book">{t.book}</a></li>
              <li><a href="#contact">{t.nav.contact}</a></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-repairs">
            <h3 id="f-repairs">{t.nav.repairs}</h3>
            <ul>
              {repairPages.map((p) => (
                <li key={p.slug}><a href={lang === "ne" ? `/ne/${p.slug}` : `/${p.slug}`}>{p[lang]}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>{t.foot.reach}</h3>
            <ul>
              <li><a href={`tel:${CONTACT.phone}`}>{t.contact.phone}: {CONTACT.phone}</a></li>
              <li><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">{t.contact.chat}</a></li>
              <li><a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">{t.contact.facebook}</a></li>
              <li>{t.contact.office}: {CONTACT.office[lang]}</li>
              <li>{t.contact.areas}: {CONTACT.areas[lang]}</li>
              <li>{t.contact.hours}: {CONTACT.hours[lang]}</li>
            </ul>
          </div>
        </div>
        <p className="foot__base">&copy; 2026 {t.foot.rights}</p>
      </div>
    </footer>
  );
}

/** The floating WhatsApp button, only once there is a WhatsApp number to reach. */
export function WhatsApp() {
  const { t } = useLang();
  if (!CONTACT.whatsapp) return null;
  return (
    <a className="wa" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={t.waLabel}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}
