import type { Metadata } from "next";
import { writing } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Articles and videos by Rajib Mondal on system design, full-stack development and hackathons.",
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function WritingPage() {
  return (
    <div className="wrap page">
      <h1>Writing</h1>
      <p className="lede">Articles and a video for developers.</p>
      <ul className="history">
        {writing.map((item) => (
          <li key={item.url} className="split">
            <p className="quiet">
              {item.kind},{" "}
              <time dateTime={item.date}>
                {dateFormat.format(new Date(item.date))}
              </time>
            </p>
            <div>
              <h2>
                <a href={item.url}>{item.title}</a>
              </h2>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
