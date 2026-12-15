import Image from "next/image";
import { Braces, Cloud, CodeXml, Database, ExternalLink, GitBranch, Layers, Mail, Plus } from "lucide-react";
import {
  certification, contactItems, education, experiences, footerContent, interfaceLabels,
  japanTravel, profile, projects, sectionContent, skills,
} from "@/data/content";
import { BadgeImage } from "./Hero";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experiences" className="section shell split" tabIndex={-1} aria-labelledby="experience-title">
      <div id="a-propos" tabIndex={-1}>
        <SectionHeading id="experience-title" title={sectionContent.experience} />
        {profile.summary.slice(1).map((text) => <p className="bio" key={text}>{text}</p>)}
      </div>
      <div className="rows">
        {experiences.map((job) => (
          <details key={job.company} className="job">
            <summary>
              <span>
                <span className="meta">{job.period} · {job.location}</span>
                <strong>{job.role}</strong>
                <span className="company">{job.company}</span>
              </span>
              <span className="expand-icon">
                <Plus size={20} aria-hidden="true" />
                <span className="sr-only closed-label">{interfaceLabels.showMissions}</span>
                <span className="sr-only open-label">{interfaceLabels.hideMissions}</span>
              </span>
            </summary>
            <ul>{job.missions.map((mission) => <li key={mission}>{mission}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  );
}

const skillIcons = [Cloud, Database, GitBranch, Layers, CodeXml];

export function Skills() {
  return (
    <section id="competences" className="tinted" tabIndex={-1} aria-labelledby="skills-title">
      <div className="section shell">
        <SectionHeading id="skills-title" title={sectionContent.skills} />
        <div className="skill-set">
          {skills.map((skill, i) => {
            const Icon = skillIcons[i] ?? Braces;
            return (
              <article key={skill.name}>
                <Icon size={28} aria-hidden="true" />
                <h3>{skill.name}</h3>
                <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projets" className="section shell" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title={sectionContent.projects} />
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div>
            <p className="eyebrow">{project.category}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p>{project.detail}</p>
          </div>
          <div className="pipeline">
            <ol aria-label={interfaceLabels.projectTechnologies}>
              {project.stages.map((stage) => <li key={stage}>{stage}</li>)}
            </ol>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Education() {
  return (
    <section id="formations" tabIndex={-1} aria-labelledby="education-title" className="tinted">
      <div className="section shell">
        <SectionHeading id="education-title" title={sectionContent.education} />
        <div className="credentials">
          <article id="certification" className="certificate">
            <BadgeImage />
            <p className="eyebrow">{interfaceLabels.credential} · {certification.issuer}</p>
            <h3>{certification.title} – {certification.level}</h3>
            <p>{certification.description}</p>
            <a href={certification.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {certification.verify}<ExternalLink size={16} aria-hidden="true" />
            </a>
          </article>
          <div className="rows">
            {education.map((item) => (
              <article key={item.degree} className="degree">
                <p className="meta">{item.period} · {item.location}</p>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function JapanTravel() {
  return (
    <section id="journal" className="section shell" tabIndex={-1} aria-labelledby="japan-travel-title">
      <p className="eyebrow">{japanTravel.category} · {japanTravel.meta}</p>
      <SectionHeading id="japan-travel-title" title={japanTravel.title} />
      <p>{japanTravel.intro}</p>
      <div className="gallery">
        {japanTravel.photos.map((photo) => (
          <figure key={photo.src}>
            <div className="photo">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1320px) 46vw, 600px" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section split">
          <div>
            <p className="eyebrow">{sectionContent.contact}</p>
            <h2 id="contact-title">{interfaceLabels.contactHeadline}</h2>
            <p>{interfaceLabels.contactIntro}</p>
          </div>
          <div>
            <a className="email" href={`mailto:${profile.email}`}><Mail aria-hidden="true" />{profile.email}</a>
            <dl>
              {contactItems.map((item) => (
                <div key={item.kind}>
                  <dt>{item.label}</dt>
                  <dd>{item.href ? (
                    <a href={item.href} target={item.external ? "_blank" : undefined} rel="noopener noreferrer">
                      {item.value} <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ) : item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <footer><span>{footerContent.identity}</span><a href="#accueil">{interfaceLabels.backToTop}</a></footer>
      </div>
    </section>
  );
}
