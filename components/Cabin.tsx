"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Outcome } from "@/content/outcomes";

const COLUMNS = 4;

/** A top-down cabin plan used as a tab list: one seat per outcome. */
export function Cabin({ outcomes }: { outcomes: Outcome[] }) {
  const [selected, setSelected] = useState(0);
  const seats = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const last = outcomes.length - 1;
    const next: Record<string, number> = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      ArrowDown: Math.min(selected + COLUMNS, last),
      ArrowUp: selected >= COLUMNS ? selected - COLUMNS : selected,
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    setSelected(next[event.key]);
    seats.current[next[event.key]]?.focus();
  }

  return (
    <>
      <div className="aircraft">
        <div className="wing" aria-hidden="true" />
        <div className="fuselage">
          <svg className="cockpit" viewBox="0 0 60 120" aria-hidden="true">
            <path d="M46 8C24 22 12 40 9 56h28c1-14 5-26 13-36zM9 64h28c1 14 5 26 13 36l-4 12C24 98 12 80 9 64z" />
          </svg>
          <div
            className="seats"
            role="tablist"
            aria-label="Product outcomes at Simply Jet"
            onKeyDown={onKeyDown}
          >
            {outcomes.map((outcome, index) => (
              <button
                key={outcome.id}
                ref={(node) => {
                  seats.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`seat-${outcome.id}`}
                className="seat"
                aria-selected={index === selected}
                aria-controls={`outcome-${outcome.id}`}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
              >
                <span className="seat-figure">{outcome.figure}</span>{" "}
                <span className="seat-name">{outcome.seat}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap panels">
        {outcomes.map((outcome, index) => (
          <div
            key={outcome.id}
            role="tabpanel"
            id={`outcome-${outcome.id}`}
            aria-labelledby={`seat-${outcome.id}`}
            tabIndex={0}
            className="panel"
            data-active={index === selected}
          >
            <h3>{outcome.title}</h3>
            <div className="panel-story">
              <p>{outcome.problem}</p>
              <p>{outcome.action}</p>
            </div>
            <ul className="panel-results">
              {outcome.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
