import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { QuotePanel } from "@/components/QuotePanel";
import { SectionHeading } from "@/components/SectionHeading";
import { jobSteps, pad } from "@/lib/company";

export const metadata = pageMetadata(
  "/about", "About the Company",
  "Meet Austin Bowman, founder and CEO of Bakersfield Dirt, and learn about our material supply, hauling and trucking services.",
);

const strengths = [
  { title: "Material sources", body: "A network of material sites around Kern County for fill and bulk aggregates." },
  { title: "Local haulers", body: "Subhaulers running transfers, Super-10s, bottom dumps and end dumps." },
  { title: "Receiving sites", body: "We check which sites can take the type and quantity of dirt coming off your job." },
];

export default function About() {
  return (
    <>
      <PageHero crumb="About" image="/images/earthworks.webp" imagePosition="center 70%"
        title={<>Our roots<br /><span className="outline-text">in Kern County.</span></>}
        intro="Our work starts with the ground here in Bakersfield and the people who know how to move it." />

      <section className="section" aria-labelledby="story-title"><div className="container story">
        <div><h2 id="story-title">About Bakersfield Dirt</h2></div>
        <div className="story__copy">
          <p className="lead">Austin Bowman, Founder and CEO of Bakersfield Dirt, has been part of the construction, trucking, and material supply industry since 2015.</p>
          <p>Growing up around the construction industry, Austin developed an understanding of what it takes to keep projects moving. From trucking and material logistics to site preparation and large-scale earthwork operations, his experience has shaped a hands-on approach to serving contractors, developers, and construction companies throughout the region.</p>
          <p>Bakersfield Dirt was established with a clear vision: to provide dependable trucking, quality construction materials, and reliable service through one streamlined operation.</p>
          <p>Today, Bakersfield Dirt specializes in dirt, sand, rock, gravel, and aggregate supply, along with import and export hauling, trucking logistics, and material transportation. Our focus is on making projects more efficient by bringing together the equipment, resources, and relationships needed to get the job done.</p>
          <p>We understand that time, reliability, and communication matter on every job site. That’s why we take pride in building strong relationships, providing dependable service, and delivering solutions that keep projects moving forward.</p>
          <p>At Bakersfield Dirt, we’re not just moving material. We’re helping build the foundation for what’s next.</p>
          <Link className="text-link" href="/services">Explore our services <span aria-hidden="true">↗</span></Link>
        </div>
      </div></section>

      <section className="section steps-section" aria-labelledby="steps-title"><div className="container">
        <SectionHeading id="steps-title" label="A clear path from call to haul" title={<>How a job<br />comes together.</>}>
          <p className="label">01—04 / Cut to fill</p>
        </SectionHeading>
        <ol className="steps">
          {jobSteps.map((step, index) => <li key={step.title} className="reveal">
            <span className="steps__no">Step {pad(index)}</span><h3>{step.title}</h3><p>{step.body}</p>
          </li>)}
        </ol>
      </div></section>

      <section className="feature" aria-labelledby="network-title">
        <div className="feature__photo"><Image src="/images/aggregate-yard.webp" alt="Wheel loader gathering material from an aggregate stockpile" fill sizes="(max-width: 47.99rem) 100vw, 56vw" /></div>
        <div className="container feature__inner"><div className="feature__copy reveal">
          <p className="kicker">What we bring to a job</p><h2 id="network-title">Sources.<br />Sites. Trucks.</h2>
          <ol className="value-list">
            {strengths.map((item, index) => <li key={item.title}><span className="label">{pad(index)}</span>
              <div><h3>{item.title}</h3><p>{item.body}</p></div></li>)}
          </ol>
        </div></div>
      </section>
      <QuotePanel />
    </>
  );
}
