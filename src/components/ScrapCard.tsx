import Image from "next/image";
import Link from "next/link";
import { demolitionService, pad } from "@/lib/company";

export function ScrapCard({ index, preview = false }: { index: number; preview?: boolean }) {
  const href = `${preview ? "/services" : ""}#${demolitionService.id}`;
  const face = <>
    <Image className="specimen__img" src={demolitionService.image} alt="" fill
      style={{ objectPosition: "68% 35%" }}
      sizes={preview ? "(min-width: 80rem) 60rem, (max-width: 38rem) 31rem, 46rem" : "(max-width: 48rem) 100vw, 40vw"} />
    <span className="specimen__grade" />
    <span className="specimen__no" aria-hidden="true">{pad(index)}</span>
    <span className="specimen__copy"><span className="specimen__accent" /><h3>Scrap haul-off</h3></span>
    <span className="specimen__arrow" aria-hidden="true">↗</span>
  </>;
  if (preview) return <Link href={href} className="specimen specimen--preview">{face}</Link>;
  return <article className="specimen reveal">
    <a className="specimen__face" href={href}>{face}</a>
    <div className="specimen__body">
      <p>{demolitionService.summary}</p>
      <a className="text-link" href={href}>View haul-off service <span aria-hidden="true">↗</span></a>
    </div>
  </article>;
}
