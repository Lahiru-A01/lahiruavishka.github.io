import { useState } from "react";
import Section from "./Section.jsx";
import { about, skills, experience, education, projects, filters } from "../data.js";

export function About() {
  return (
    <Section id="about" title="About">
      {about.map((p) => <p key={p} className="mb-4 text-muted">{p}</p>)}
      <dl className="mt-7 border-t border-line">
        {skills.map(([k, v]) => (
          <div key={k} className="grid gap-0.5 border-b border-line py-3.5 text-[15px] md:grid-cols-[170px_1fr] md:gap-4">
            <dt className="font-bold">{k}</dt>
            <dd className="text-muted">{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

const Head = ({ title, date }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-4">
    <h3 className="text-xl tracking-tight font-bold">{title}</h3>
    <span className="whitespace-nowrap text-sm text-muted">{date}</span>
  </div>
);

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.title}>
          <Head title={job.title} date={job.date} />
          <p className="mb-3.5 mt-0.5 text-[15px] font-semibold text-accent">{job.company}</p>
          <p className="mb-3.5 text-muted">{job.summary}</p>
          <ul className="grid gap-2">
            {job.points.map((pt) => (
              <li key={pt} className="relative pl-[18px] text-[15px] before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-1.5 before:bg-muted">{pt}</li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e) => (
        <article key={e.school} className="[&+&]:mt-7 [&+&]:border-t [&+&]:border-line [&+&]:pt-7">
          <Head title={e.school} date={e.date} />
          <p className="mt-0.5 text-[15px] font-semibold text-accent">{e.detail}</p>
        </article>
      ))}
    </Section>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.cats.includes(filter));
  return (
    <Section id="projects" title="Projects">
      <div className="mb-2 flex flex-wrap gap-5" role="group" aria-label="Filter projects">
        {filters.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={`cursor-pointer border-b-2 py-1 text-sm font-semibold ${filter === id ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {shown.map((p) => (
        <article key={p.title} className="border-b border-line py-6">
          <h3 className="text-[1.1rem] font-bold leading-snug tracking-tight">
            {p.title}
            {p.tag && <span className="ml-2 inline-block rounded border border-line px-2.5 py-0.5 align-middle text-xs font-semibold text-ok">{p.tag}</span>}
          </h3>
          <p className="mt-1.5 text-[15px] text-muted">{p.text}</p>
          <p className="mt-1.5 text-sm font-medium">{p.tech}</p>
          {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block border-b border-current text-sm font-semibold text-accent">GitHub</a>}
        </article>
      ))}
    </Section>
  );
}
