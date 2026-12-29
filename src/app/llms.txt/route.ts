import { CONTACT, dict, prices, repairs } from "@/components/sites/bijay/content";
import { SITE_URL, seo } from "@/components/sites/bijay/seo";
import { services } from "@/components/sites/bijay/services";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text summary for AI assistants (the llmstxt.org convention), built from the same words as the
 * page so the two never disagree.
 */
export function GET() {
  const en = dict.en;
  const group = (g: string) =>
    repairs
      .filter((r) => r.group === g)
      .map((r) => `- ${r.en[0]}: ${r.en[1]}. ${en.repairs.from(r.from)}`)
      .join("\n");
  const body = `# Bijay Electronics

> ${seo.en.description}

Bijay Electronics (बिजय इलेक्ट्रोनिक्स), run by Bijay Ghaju (बिजय घजु), is an electronics and electrical repair business with more than 20 years of experience. Its office is ${CONTACT.office.en.replace(/^Near/, "near")}, Nepal, and its technicians make home visits across ${CONTACT.areas.en}. Customers can also bring devices to the office, after calling first.

## Contact
- Phone: ${CONTACT.phone} (+977 ${CONTACT.phone})
- WhatsApp: https://wa.me/${CONTACT.whatsapp}
- Facebook: ${CONTACT.facebook}
- Office: ${CONTACT.office.en}
- Areas served: ${CONTACT.areas.en}
- Opening hours: ${CONTACT.hours.en}
- Online booking: ${SITE_URL}/#book
- Languages: English and Nepali

## Repairs
### ${en.repairs.groups.home}
${group("home")}

### ${en.repairs.groups.gadgets}
${group("gadgets")}

### ${en.repairs.groups.electrical}
${group("electrical")}

### ${en.repairs.emergencyTitle}
${en.repairs.emergencyText}

## How a repair works
${en.how.steps.map(([h, p], i) => `${i + 1}. ${h}: ${p}`).join("\n")}

## Usual prices (NPR)
${en.prices.lead}
${prices.map((p) => `- ${p.en}: ${p.npr}`).join("\n")}

## ${en.prices.warrantyH}
${en.prices.warranty}

## Areas covered
${en.areasSec.districts.map(([d, , places]) => `- ${d}: ${places}, and the rest of the district`).join("\n")}

## FAQ
${en.faq.items.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}

## Pages
- [English](${SITE_URL}/)
- [नेपाली (Nepali)](${SITE_URL}/ne)
${services.map((s) => `- [${s.en.name}](${SITE_URL}/${s.slug}): ${s.en.faults.map((f) => f.q.toLowerCase()).join(", ")}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
