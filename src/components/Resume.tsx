import type { ReactNode } from "react";
import cv from "../data/cv.json";
import { contact } from "../data/site";
import ResearchTitle from "./ResearchTitle";

function Details({ items }: { items: { name: string; keywords: string; training?: string }[] }) {
  return (
    <dl className="mt-3 space-y-3">
      {items.map(({ name, keywords, training }) => (
        <div key={name}>
          <dt className="font-semibold">{name}</dt>
          <dd>{keywords}</dd>
          {training && (
            <dd>
              <span className="underline underline-offset-2">Currently training</span> in {training}
              .
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

type EntryProps = {
  title: ReactNode;
  role: ReactNode;
  period: string;
  location?: string;
  highlights?: string[];
  children?: ReactNode;
};

function Entry({ title, role, period, location, highlights, children }: EntryProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{role}</p>
      <p className="dates">{[period, location].filter(Boolean).join(" · ")}</p>
      {children}
      {highlights && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Resume() {
  const { Education, Skills, Research, Experience, Projects, Leadership } = cv.sections;
  return (
    <article className="resume">
      <p className="text-lg">{cv.name}</p>
      <p className="text-sm text-muted">{contact}</p>
      <section>
        <h2>Education</h2>
        {Education.map(({ institution, degree, minor, period, location, coursework }) => (
          <Entry
            key={institution}
            title={institution}
            role={
              <>
                {degree}
                <br />
                {minor}
              </>
            }
            period={period}
            location={location}
          >
            <Details items={coursework} />
          </Entry>
        ))}
      </section>
      <section>
        <h2>Skills</h2>
        <Details items={Skills} />
      </section>
      <section>
        <h2>Research Experience</h2>
        {Research.map(({ id, title, pdf, role, lab, advisors, period, location, highlights }) => (
          <Entry
            key={id}
            title={<ResearchTitle title={title} pdf={pdf} />}
            role={`${role} · ${lab}`}
            period={period}
            location={location}
            highlights={highlights}
          >
            <p>Advised by {advisors}</p>
          </Entry>
        ))}
      </section>
      <section>
        <h2>Engineering Experience</h2>
        {Experience.map(({ company, role, focus, period, location, highlights }) => (
          <Entry
            key={company}
            title={company}
            role={`${role} · ${focus}`}
            period={period}
            location={location}
            highlights={highlights}
          />
        ))}
      </section>
      <section>
        <h2>Engineering Projects</h2>
        {Projects.map((project) => (
          <Entry key={project.title} {...project} />
        ))}
      </section>
      <section>
        <h2>Leadership Experience</h2>
        {Leadership.map(({ title, role, period, details }) => (
          <Entry key={title} title={title} role={role} period={period}>
            <p>{details}</p>
          </Entry>
        ))}
      </section>
    </article>
  );
}
