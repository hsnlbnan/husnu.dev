import { fill, type Block } from "./content";
import { SITE } from "./site";

/** Metindeki e-posta adresini tıklanabilir bağlantıya çevirir. */
function Rich({ text }: { text: string }) {
  const filled = fill(text);
  const parts = filled.split(SITE.contactEmail);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>}
        </span>
      ))}
    </>
  );
}

export function Blocks({ body }: { body: Block[] }) {
  return (
    <>
      {body.map((b, i) => {
        if ("p" in b)
          return (
            <p key={i}>
              <Rich text={b.p} />
            </p>
          );
        if ("list" in b)
          return (
            <ul key={i}>
              {b.list.map((li, j) => (
                <li key={j}>
                  <Rich text={li} />
                </li>
              ))}
            </ul>
          );
        return (
          <ul key={i} className="bhc-ext">
            {b.links.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href} rel="noopener noreferrer" target="_blank">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        );
      })}
    </>
  );
}

export { Rich };
