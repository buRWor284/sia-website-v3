import { GROUPS, NEEDS } from "@/data/work-with-me";

// Closing strip on /tools, /radars and /resources: one offer from each of the three
// groups on /work-with-me. Prices and words come from src/data/work-with-me.ts.

const PICKS = ["EMOS Platform", "EMOS Academy", "DMR.agency"].flatMap((name) => {
  const offer = NEEDS.find((n) => n.name === name);
  const group = GROUPS.find((g) => g.title === offer?.way);
  return offer && group ? [{ offer, group }] : [];
});

export function NextStep({ than }: { than: string }) {
  return (
    <div className="hb-nx hb-px">
      <h2>Want more than <mark>{than}</mark></h2>
      <div className="hb-nx-g">
        {PICKS.map(({ offer, group }) => {
          const ext = offer.href.startsWith("http");
          return (
            <div key={offer.name} className="hb-nx-c">
              <p className="hb-nx-t"><b>{group.title}</b>{group.sub}</p>
              <div className="hb-nx-b">
                <h3>{offer.name}</h3>
                <strong>{offer.price}</strong>
                <p>{offer.body}</p>
                <a className="hb-btn" href={offer.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{offer.cta}{ext ? " ↗" : ""}</a>
              </div>
            </div>
          );
        })}
      </div>
      <p className="hb-nx-m">Not sure which one? <a href="/work-with-me">Compare all options</a> or <a href="/strategy-call">book a strategy call</a>.</p>
    </div>
  );
}
