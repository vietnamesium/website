import cv from "../data/cv.json";
import { contact } from "../data/site";

function datedEntries(roles: { label: string; details: string; period: string }[]) {
  return roles.map(({ label, details, period }) => (
    <div key={label}>
      <h3>{label}</h3>
      <p className="dates">{period}</p>
      <p>{details}</p>
    </div>
  ));
}

export default function Resume() {
  const { Education, Research, Experience, Leadership, Skills } = cv.sections;
  return (
    <article className="resume">
      <p className="text-lg">{cv.name}</p>
      <p className="text-muted">{cv.label}</p>
      <p className="text-muted">{cv.location}</p>
      <p className="mt-4">{cv.summary}</p>
      <p className="mt-2 text-sm">{contact}</p>
      <section>
        <h2>Education</h2>
        {Education.map((item) => (
          <div key={item.institution}>
            <h3>{item.institution}</h3>
            <p>
              {item.studyType} in {item.area}
            </p>
            <p className="dates">{item.period}</p>
            {item.highlights.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        ))}
      </section>
      <section>
        <h2>Research</h2>
        {datedEntries(Research)}
      </section>
      <section>
        <h2>Experience</h2>
        {Experience.map((job) => (
          <div key={job.company}>
            <h3>{job.position}</h3>
            <p>{job.company}</p>
            <p className="dates">
              {job.location}, {job.period}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {job.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section>
        <h2>Leadership</h2>
        {datedEntries(Leadership)}
      </section>
      <section>
        <h2>Skills</h2>
        <dl>
          {Skills.map((skill) => (
            <div key={skill.name} className="mb-3">
              <dt className="font-medium">{skill.name}</dt>
              <dd>{skill.keywords}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
