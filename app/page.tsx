import Image from "next/image";
import Link from "next/link";
import { Cabin } from "@/components/Cabin";
import { ProjectList } from "@/components/ProjectList";
import { career, toolkit } from "@/content/career";
import { outcomes } from "@/content/outcomes";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import portrait from "@/public/images/rajib-mondal.jpeg";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${portrait.src}`,
  jobTitle: "Senior Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Simply Jet",
    url: "https://simply-jet.ch",
  },
  alumniOf: "Guru Gobind Singh Indraprastha University",
  sameAs: [site.linkedin, site.github, site.blog],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <noscript>
        <style>
          {".panels{gap:2.5rem}.panel{grid-area:auto!important;visibility:visible!important}"}
        </style>
      </noscript>

      <section className="hero wrap">
        <div>
          <h1>I decide what to build, then help build it.</h1>
          <p className="lede">
            I’m Rajib Mondal, a senior software engineer who owns product
            strategy, roadmap and delivery at Simply Jet, a private aviation
            company in Lausanne.
          </p>
          <div className="actions">
            <a className="button" href={site.calendar}>
              Book a 30-minute call
            </a>
            <a className="button button-plain" href={site.linkedin}>
              See my LinkedIn
            </a>
          </div>
        </div>
        <div className="porthole">
          <Image src={portrait} alt="Rajib Mondal" sizes="240px" preload />
        </div>
      </section>

      <section className="cabin" aria-labelledby="outcomes">
        <div className="wrap cabin-intro">
          <h2 id="outcomes">Eight seats, eight outcomes</h2>
          <p>Pick a seat to see the problem, what I did and what changed.</p>
        </div>
        <Cabin outcomes={outcomes} />
      </section>

      <section className="wrap section split">
        <h2>A product mind with an engineer’s hands</h2>
        <div className="prose">
          <p>
            Four years at Simply Jet put me between engineering and the rest of
            the business. I work with leadership, sales, marketing, finance and
            operations to find the real problem, choose what’s worth building
            and measure whether it worked.
          </p>
          <p>
            I also know what a roadmap costs, because I’ve built from one. I led
            the move to a new database with under 15 minutes of downtime, and
            built the editor that lays out aircraft seating. The cabin above is
            a nod to it.
          </p>
          <dl className="toolkit">
            {toolkit.map(({ area, items }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Where I’ve worked</h2>
        <div>
          <ul className="roles">
            {career.slice(0, 4).map((role) => (
              <li key={role.period}>
                <h3>
                  {role.title}, {role.company}
                </h3>
                <p className="quiet">{role.period}</p>
                <p>{role.summary}</p>
              </li>
            ))}
          </ul>
          <Link href="/work">See my full work history</Link>
        </div>
      </section>

      <section className="wrap section">
        <h2>Products I built on my own time</h2>
        <ProjectList projects={projects.slice(0, 2)} headingLevel="h3" />
        <Link href="/projects">See all projects</Link>
      </section>
    </>
  );
}
