import Image from "next/image";
import { ExternalLink, Mail, MapPin } from "lucide-react";
import { siDocker, siGit, siPython, siSnowflake } from "simple-icons";
import { certification, interfaceLabels, mainTools, profile } from "@/data/content";

const toolPaths: Record<string, string> = {
  "Microsoft Azure": "M8.2 1.8h7.6l7.6 20.4h-7.9L6.9 15h8.5L11.8 5 5.9 22.2H.4Z",
  Snowflake: siSnowflake.path,
  Python: siPython.path,
  Docker: siDocker.path,
  Git: siGit.path,
};

export function BadgeImage() {
  return (
    <span className="badge-image">
      <Image src={certification.image} width={672} height={352} unoptimized alt="" />
    </span>
  );
}

function Contours() {
  return (
    <svg className="contours" viewBox="0 0 960 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wave-ink">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".23" stopColor="currentColor" stopOpacity=".72" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".95" />
        </linearGradient>
      </defs>
      <g stroke="url(#wave-ink)" strokeWidth="1.15">
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} d={`M0 ${460 + i * 3} C210 ${440 - i * 5} 175 ${48 + i * 9} 412 ${130 + i * 7}
            S710 ${610 - i * 14} 960 ${130 + i * 6}`} />
        ))}
      </g>
    </svg>
  );
}

export function Hero() {
  const [first, ...rest] = profile.title.split(" ");
  return (
    <section id="accueil" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="hero-meta">
              <p className="status">{interfaceLabels.availability}</p>
              <p className="location"><MapPin size={15} aria-hidden="true" />{profile.location}</p>
            </div>
            <p className="eyebrow mt-6">{interfaceLabels.experienceHighlight}</p>
            <h1 id="hero-title" className="mt-3!">{first} <span>{rest.join(" ")}<b>.</b></span></h1>
            <p className="hero-intro">{profile.summary[0]}</p>
            <div className="actions">
              <a href="#contact" className="button primary">
                <Mail size={18} aria-hidden="true" />{interfaceLabels.contactMe}
              </a>
              <a href="#projets" className="button secondary">{interfaceLabels.viewProjects}</a>
            </div>
          </div>
          <div className="hero-art">
            <Contours />
            <div className="portrait">
              <Image src={profile.image} alt={profile.imageAlt} fill preload unoptimized />
            </div>
            <a className="badge-link" href={certification.url} target="_blank" rel="noopener noreferrer">
              <BadgeImage />
              <span>{certification.title}</span>
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">{certification.level} · {certification.issuer}</span>
              <span className="sr-only">{certification.verify}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="tool-strip">
        <ul className="shell tools" aria-label={interfaceLabels.stack}>
          {mainTools.map((name) => (
            <li key={name}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={toolPaths[name]} /></svg>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
