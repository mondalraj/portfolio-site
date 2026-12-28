import type { Metadata } from "next";
import { career, education } from "@/content/career";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Rajib Mondal's work history: product and engineering at Simply Jet, mentoring, and education.",
};

export default function WorkPage() {
  return (
    <div className="wrap page">
      <h1>Work</h1>
      <p className="lede">
        From intern to owning the roadmap at Simply Jet, with teaching along the
        way.
      </p>
      <ul className="history">
        {career.map((role) => (
          <li key={`${role.company}-${role.period}`} className="split">
            <div>
              <h2>{role.title}</h2>
              <p>
                {role.company}, {role.place}
              </p>
              <p className="quiet">{role.period}</p>
            </div>
            <div className="prose">
              <p>{role.summary}</p>
              <ul>
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="split">
          <div>
            <h2>{education.degree}</h2>
            <p>{education.school}</p>
            <p className="quiet">{education.period}</p>
          </div>
          <div className="prose">
            <p>{education.grade}</p>
            <ul>
              {education.awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
}
