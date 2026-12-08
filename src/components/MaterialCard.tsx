import Image from "next/image";
import Link from "next/link";
import { materials, pad, quoteHref } from "@/lib/company";

type Props = { material: (typeof materials)[number]; index: number; preview?: boolean };

export function MaterialCard({ material, index, preview = false }: Props) {
  const { id, name, detail, uses, image = `/images/${id}.webp`, options } = material;
  const face = (
    <>
      <Image className="specimen__img" src={image} alt="" fill
        sizes={preview ? "(max-width: 38rem) 46vw, (max-width: 64rem) 31vw, 22vw" : "(max-width: 38rem) 92vw, (max-width: 64rem) 46vw, 31vw"} />
      <span className="specimen__grade" />
      <span className="specimen__no" aria-hidden="true">{pad(index)}</span>
      <span className="specimen__copy">
        <span className="specimen__accent" />
        <h3>{name}</h3>
        <ul className="specimen__uses" aria-label={`Typical uses for ${name.toLowerCase()}`}>
          {uses.map((use) => <li key={use}>{use}</li>)}
        </ul>
      </span>
    </>
  );

  if (preview) {
    return (
      <Link className="specimen specimen--preview" href={`/services#${id}`}>
        {face}<span className="specimen__arrow" aria-hidden="true">↗</span>
      </Link>
    );
  }
  return (
    <article className="specimen reveal" id={id}>
      {options ? (
        <a className="specimen__face" href={`#${id}-options`} aria-label={`View options for ${name}`}>
          {face}<span className="specimen__arrow" aria-hidden="true">↓</span>
        </a>
      ) : <div className="specimen__face">{face}</div>}
      <div className="specimen__body">
        {options && (
          <div className="specimen__options">
            <h4 className="label" id={`${id}-options`}>Available options</h4>
            <ul aria-labelledby={`${id}-options`}>
              {options.map((option) => <li key={option}>{option}</li>)}
            </ul>
          </div>
        )}
        <p>{detail}</p>
        <Link className="text-link" href={quoteHref("materials", id)} aria-label={`Get delivered pricing for ${name.toLowerCase()}`}>
          Get delivered pricing <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
