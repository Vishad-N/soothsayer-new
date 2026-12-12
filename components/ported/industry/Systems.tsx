import { Head } from "@/components/ported/ui/Head";
import { COLUMN_ICONS, iconMarkup, type ExtendedArt, type IconName } from "@/lib/art/industry-health";
import type { ExtendedCopy, Titled } from "@/lib/industry-copy";

const Icon = ({ name }: { name: IconName }) => <span className="sy-ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconMarkup(name) }} />;

const Group = ({ title, items }: Titled) => (
  <div className="sy-group">
    <h4>{title}</h4>
    <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
  </div>
);

const Column = ({ at, title, groups }: { at: number; title: string; groups: Titled[] }) => (
  <div className="sy-col">
    <h3><Icon name={COLUMN_ICONS[at]} />{title}</h3>
    {groups.map((g) => <Group key={g.title} {...g} />)}
  </div>
);

/* data running from one column into the next */
const Link = () => (
  <div className="sy-link" aria-hidden="true">
    <svg viewBox="0 0 40 24"><path className="sy-flow" d="M2 12H30" /><path d="M28 5l9 7-9 7" /></svg>
  </div>
);

/** The systems diagram, left to right. */
export function Systems({ copy, art }: { copy: ExtendedCopy["systems"]; art: ExtendedArt }) {
  const { cloud } = copy;
  return (
    <section className="s s-mist sy" id="systems">
      <div className="wrap">
        <Head title={copy.heading} lede={copy.intro} />
        <div className="sy-flowchart">
          <Column at={0} {...copy.sources} />
          <Link />
          <Column at={1} {...copy.connect} />
          <Link />
          <div className="sy-col">
            <h3><Icon name={COLUMN_ICONS[2]} />{cloud.title}</h3>
            <div className="sy-cloud">
              <div className="sy-found">
                <h4>{cloud.foundation.title}</h4>
                <p>{cloud.foundation.text}</p>
              </div>
              <div className="sy-ai">
                <h4>{cloud.ai.title}</h4>
                <ul>
                  {cloud.ai.items.map((item, i) => (
                    <li key={item}><span aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconMarkup(art.aiIcons[i]) }} />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <Link />
          <Column at={3} {...copy.results} />
        </div>
        <p className="sy-security"><Icon name="lock" /><span><strong>{copy.securityStrong}</strong> {copy.security}</span></p>
      </div>
    </section>
  );
}
