import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { LEGAL_UPDATED, legalDocs, type LegalKey } from "@/lib/content/legal";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { sx } from "@/lib/sx";

const TABS: { key: LegalKey; label: string; href: string }[] = [
  { key: "privacy", label: "Privacy Policy", href: routes.privacy },
  { key: "terms", label: "Terms of Use", href: routes.terms },
  { key: "disclaimer", label: "Disclaimer", href: routes.disclaimer },
];

/** Substitute the configured official contact details into the draft copy. */
function fill(t: string) {
  const wa = site.whatsapp ? ` or WhatsApp ${site.whatsapp.display}` : "";
  const ph = site.phone ? ` and ${site.phone.display}` : "";
  return t
    .replaceAll(" or WhatsApp +975 17537171", wa)
    .replaceAll(" and +975 17537171", ph)
    .replaceAll("by email or WhatsApp", site.whatsapp ? "by email or WhatsApp" : "by email")
    .replaceAll("info@kaachiestates.com", site.email);
}

export function LegalDocument({ doc }: { doc: LegalKey }) {
  const d = legalDocs[doc];
  const tab = TABS.find((t) => t.key === doc)!;
  const updated = new Date(LEGAL_UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const sections = d.sections.map(([h, ps, li, forms, tail], i) => ({ h, ps: [...ps, ...(tail ? [tail] : [])].map(fill), li: (li ?? []).map(fill), forms: forms ?? [], id: `sec-${i + 1}`, n: i + 1 }));

  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: tab.label, path: tab.href }])} />
      <section className="ek-pagehero ek-crescent" style={sx("padding: clamp(56px, 7vw, 104px) 0 40px; border-bottom: 1px solid #DED9CF; position: relative; overflow: hidden")}>
        <div className="ek-container" style={sx("display: flex; flex-direction: column; gap: 22px; position: relative")}>
          <p className="ek-eyebrow ek-pill" style={sx("align-self: flex-start")}>Legal</p>
          <h1 className="ek-h1" style={sx("color: #2C3971")}>{d.title}</h1>
          <p className="ek-lead" style={sx("max-width: 720px; color: #302B27")}>{fill(d.intro)}</p>
          <div style={sx("display: flex; flex-wrap: wrap; gap: 10px 20px; align-items: center")}>
            <nav aria-label="Legal documents" style={sx("display: flex; flex-wrap: wrap; gap: 10px")}>
              {TABS.map((t) => (
                <Link key={t.key} href={t.href} className={"ek-chip" + (t.key === doc ? " is-active" : "")} aria-current={t.key === doc ? "page" : undefined}>{t.label}</Link>
              ))}
            </nav>
            <span className="ek-small ek-muted">Last updated <time dateTime={LEGAL_UPDATED}>{updated}</time></span>
          </div>
        </div>
      </section>

      {d.glance ? (
        <section className="ek-band" style={sx("padding: clamp(40px, 5vw, 64px) 0")}>
          <div className="ek-container" style={sx("display: flex; flex-direction: column; gap: 20px")}>
            <p className="ek-eyebrow ek-pill" style={sx("align-self: flex-start")}>At a glance</p>
            <div style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px")}>
              {d.glance.map((g) => (
                <div key={g.t} style={sx("background: #FFFFFF; border: 1px solid #DED9CF; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 12px; position: relative")}>
                  <span aria-hidden="true" style={sx("position: absolute; left: 24px; top: 0; width: 36px; height: 2px; background: #B5875A")} />
                  <span className="ek-icon-wrap" style={sx("width: 44px; height: 44px")}><Icon name={g.icon} size={22} /></span>
                  <strong style={sx("color: #2C3971; font-size: 17px")}>{g.t}</strong>
                  <span className="ek-small" style={sx("color: #4F5156; line-height: 1.55")}>{fill(g.d)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="ek-section--tight" style={sx("padding-bottom: clamp(72px, 9vw, 128px)")}>
        <div className="ek-container ek-aside" style={sx("grid-template-columns: minmax(0, 3fr) minmax(0, 9fr)")}>
          <nav aria-label="Contents" className="hide-sm" style={sx("position: sticky; top: 110px; align-self: start; display: flex; flex-direction: column; gap: 4px")}>
            <p className="ek-eyebrow" style={sx("margin-bottom: 10px")}>Contents</p>
            {sections.map((s) => (
              <a key={s.id} className="ek-toc" href={`#${s.id}`} style={sx("display: block")}>
                <span style={sx("display: block; padding: 7px 0 7px 14px; border-left: 1px solid #CFC8BA; color: #4F5156; font-size: 14.5px")}>{s.n}. {s.h}</span>
              </a>
            ))}
          </nav>
          <div style={sx("display: flex; flex-direction: column; gap: clamp(36px, 4vw, 52px); max-width: 780px")}>
            {sections.map((s) => (
              <div key={s.id} id={s.id} style={sx("display: flex; flex-direction: column; gap: 14px; scroll-margin-top: 120px")}>
                <h2 className="ek-h3" style={sx("color: #2C3971; display: flex; gap: 14px; align-items: baseline")}>
                  <span style={sx("color: #8A6A43; font-size: 15px; font-family: Jost, sans-serif; letter-spacing: .08em")}>{String(s.n).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                {s.ps.map((p) => <p key={p} style={sx("font-size: 17px; line-height: 1.7; color: #302B27")}>{p}</p>)}
                {s.li.length ? (
                  <ul style={sx("margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px")}>
                    {s.li.map((l) => (
                      <li key={l} style={sx("display: flex; gap: 12px; font-size: 16.5px; line-height: 1.6; color: #302B27")}>
                        <span aria-hidden="true" style={sx("flex: none; width: 6px; height: 6px; border-radius: 50%; background: #B5875A; margin-top: 10px")} />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {s.forms.length ? (
                  <div style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 12px")}>
                    {s.forms.map(([t, dd]) => (
                      <div key={t} style={sx("background: #FFFFFF; border: 1px solid #DED9CF; border-radius: 16px; padding: 18px 20px; display: flex; flex-direction: column; gap: 6px")}>
                        <strong style={sx("color: #2C3971; font-size: 15.5px")}>{t}</strong>
                        <span className="ek-small" style={sx("color: #4F5156; line-height: 1.55")}>{dd}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div className="on-navy" style={sx("border-radius: 24px; padding: clamp(24px, 3vw, 36px); display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between")}>
              <div style={sx("display: flex; flex-direction: column; gap: 6px")}>
                <strong style={sx("font-family: 'Source Serif 4', Georgia, serif; font-size: 22px")}>Questions about this page?</strong>
                <span style={sx("color: #D5D9E8; font-size: 15px")}>Kaachi Estates · {site.office.address} · {site.office.hours}</span>
              </div>
              <div style={sx("display: flex; flex-wrap: wrap; gap: 10px")}>
                <a className="ek-btn ek-btn--primary" href={`mailto:${site.email}`}>{site.email}</a>
                {site.phone ? <a className="ek-btn ek-btn--outline-light" href={site.phone.href}>{site.phone.display}</a> : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
