import { CONTACT, dict, repairs, type Lang } from "./content";
import { BookRepair, PhoneIcon } from "./hero";
import { Areas, Contact, Faq, HowItWorks, Prices, Testimonials } from "./sections";
import { bijayServiceJsonLd } from "./seo";
import { getService, servicePath, services } from "./services";
import { Shell } from "./shell";

/** One repair, one page: the faults people search for, what causes them, what to check, and the booking form. */
export function ServicePage({ slug, lang }: { slug: string; lang: Lang }) {
  const service = getService(slug);
  const s = service[lang];
  const t = dict[lang];
  const photo = repairs.find((r) => r.id === service.id)?.photo;
  return (
    <Shell lang={lang} slug={slug} jsonLd={bijayServiceJsonLd(service, lang)}>
      <section className="svc" aria-labelledby="svc-h">
        <div className="container svc__grid">
          <div>
            <nav className="svc__crumbs" aria-label={t.service.crumbs}>
              <a href={lang === "ne" ? "/ne" : "/"}>{t.service.home}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{s.name}</span>
            </nav>
            <p className="svc__eyebrow">{s.eyebrow}</p>
            <h1 id="svc-h">{s.h1}</h1>
            <p className="lead">{s.lead}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={`tel:${CONTACT.phone}`}><PhoneIcon />{t.call} {CONTACT.phone}</a>
              <a className="btn btn--on-field" href="#book">{t.book}</a>
            </div>
          </div>
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="svc__pic" src={photo} alt={s.name} width={800} height={800} fetchPriority="high" />
          )}
        </div>
      </section>

      <section className="section faults" aria-labelledby="faults-h">
        <div className="container">
          <div className="head head--split">
            <h2 id="faults-h">{s.faultsH}</h2>
            <p className="lead">{s.faultsLead}</p>
          </div>
          <ul className="faults__list">
            {s.faults.map((f) => (
              <li key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.why}</p>
                <p><b>{t.service.first}</b> {f.first}</p>
              </li>
            ))}
          </ul>
          <p className="faults__stop">{s.stop}</p>
        </div>
      </section>

      <BookRepair device={service.id} />
      <HowItWorks />
      <Prices job={service.id} />
      <Testimonials job={service.id} />
      <Faq items={[...s.faq, ...t.faq.items.slice(0, 3)]} />
      <Areas />
      <section className="svc-more" aria-labelledby="more-h">
        <div className="container">
          <h2 id="more-h">{t.service.more}</h2>
          <ul className="svc-links">
            {services.filter((x) => x.slug !== slug).map((x) => (
              <li key={x.slug}><a href={servicePath(x.slug, lang)}>{x[lang].name}</a></li>
            ))}
            <li><a href={lang === "ne" ? "/ne#repairs" : "/#repairs"}>{t.service.all}</a></li>
          </ul>
        </div>
      </section>
      <Contact />
    </Shell>
  );
}
