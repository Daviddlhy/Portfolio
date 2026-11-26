import Image from "next/image";
import { ChevronDown, Mail, MapPin } from "lucide-react";
import { contactItems, education, experiences, footerContent, interfaceLabels, japanTravel, profile, profileFocus, projects, sectionContent, skills } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Hero() {
  const [titleLead, titleAccent] = [profile.title.split(" ")[0], profile.title.split(" ").slice(1).join(" ")];

  return (
    <section id="accueil" tabIndex={-1} aria-labelledby="hero-title" className="panel-section blueprint-grid relative isolate overflow-hidden bg-blue-deep text-white">
      <div aria-hidden="true" className="ambient-orb absolute -top-24 -left-24 size-80 rounded-full bg-blue/28 blur-3xl" />
      <div aria-hidden="true" className="ambient-orb-delayed absolute right-[4%] bottom-[5%] size-72 rounded-full bg-sky/14 blur-3xl" />
      <div className="mx-auto grid max-w-[1380px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
        <div className="relative z-10">
          <p className="flex items-center gap-3 font-mono text-sm tracking-[0.16em] text-sky uppercase">
            <span className="size-2 rounded-full bg-sky shadow-[0_0_18px_rgba(143,197,255,0.9)]" aria-hidden="true" />{interfaceLabels.availability}
          </p>
          <h1 id="hero-title" className="mt-9 text-[clamp(4rem,8.5vw,8.2rem)] leading-[0.76] font-semibold tracking-[-0.08em]">
            {titleLead}
            <span className="block font-serif font-normal text-sky italic">{titleAccent}</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">{profile.summary[0]}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#experiences" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-blue px-5 text-sm font-semibold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#397cff]">{interfaceLabels.viewExperience}</a>
            <a href="#contact" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-sky hover:text-sky">{interfaceLabels.contactMe}</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:ml-auto">
          <div aria-hidden="true" className="pulse-ring absolute -inset-5 rounded-[3rem] border border-sky/35" />
          <figure className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-blue-dark p-2 shadow-2xl shadow-black/35">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blue">
              <Image src={profile.image} alt={profile.imageAlt} fill preload sizes="(max-width: 480px) 90vw, 440px" className="object-cover object-bottom saturate-[0.78] transition-transform duration-700 hover:scale-[1.025]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(4,17,38,0.8)_100%)]" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-6">
                <div><p className="text-xl font-semibold">{profile.name}</p><p className="mt-1 text-sm text-white/80">{profile.location}</p></div>
                <span className="rounded-full bg-sky px-3 py-1.5 font-mono text-sm text-blue-deep uppercase">{profile.title}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="a-propos" tabIndex={-1} aria-labelledby="about-title" className="panel-section soft-grid bg-blue-dark text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="about-title" index={sectionContent.about.index} title={sectionContent.about.title} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
          <div>
            {profile.summary.slice(1).map((summary, index) => (
              <p key={summary} className={`max-w-sm text-lg leading-8 text-white/80 ${index > 0 ? "mt-4" : ""}`}>{summary}</p>
            ))}
            <p className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-[0.1em] text-sky uppercase"><MapPin className="size-4" aria-hidden="true" />{profile.location} · {profile.workMode}</p>
          </div>
          <div>
            <h3 className="text-[clamp(2.2rem,3.8vw,4rem)] leading-[1.04] font-medium tracking-[-0.05em] text-white">{interfaceLabels.profileStatementLead} <span className="font-serif font-normal text-sky italic">{interfaceLabels.profileStatementAccent}</span></h3>
            <ul className="mt-9 flex flex-wrap gap-2">
              {profileFocus.map((focus, index) => (
                <li key={focus} className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-blue-deep/55 px-4 py-2.5">
                  <span className="font-mono text-sm text-sky">0{index + 1}</span><span className="text-sm font-semibold text-white">{focus}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experiences" tabIndex={-1} aria-labelledby="experience-title" className="panel-section blueprint-grid bg-[#0a2a57] text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="experience-title" index={sectionContent.experience.index} title={sectionContent.experience.title} intro={interfaceLabels.experienceIntro} />
        <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/12 bg-blue-deep/65 shadow-[0_16px_45px_rgba(4,17,38,0.22)] backdrop-blur-sm">
          {experiences.map((experience) => (
            <details key={`${experience.company}-${experience.period}`} className="group border-b border-white/10 last:border-b-0">
              <summary className="grid min-h-16 cursor-pointer list-none gap-5 p-5 transition-colors hover:bg-blue/10 sm:grid-cols-[0.8fr_1.2fr_auto] sm:items-center sm:p-6">
                <div><p className="text-sm font-semibold tracking-[0.1em] text-sky uppercase">{experience.company}</p><p className="mt-1 text-sm text-white/75">{experience.period}</p></div>
                <div><h3 className="text-xl font-semibold tracking-[-0.025em] text-white">{experience.role}</h3><p className="mt-1 flex items-center gap-1.5 text-sm text-white/75"><MapPin className="size-3 text-sky" aria-hidden="true" />{experience.location}</p></div>
                <span className="flex items-center gap-2 text-sm font-semibold text-sky">
                  <span className="group-open:hidden">{interfaceLabels.showMissions}</span>
                  <span className="hidden group-open:inline">{interfaceLabels.hideMissions}</span>
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <ul className="grid gap-x-10 gap-y-3 border-t border-white/10 bg-blue/8 px-5 py-6 sm:grid-cols-2 sm:px-6">
                {experience.missions.map((mission) => <li key={mission} className="grid grid-cols-[9px_1fr] gap-3 text-base leading-7 text-white/80 before:mt-[0.65rem] before:size-1.5 before:rounded-full before:bg-sky">{mission}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="competences" tabIndex={-1} aria-labelledby="skills-title" className="panel-section blueprint-grid bg-blue-dark text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="skills-title" index={sectionContent.skills.index} title={sectionContent.skills.title} intro={interfaceLabels.skillsIntro} />
        <div className="mt-12 grid border-t border-white/15 lg:grid-cols-2 lg:gap-x-12">
          {skills.map((category, index) => (
            <div key={category.name}>
              <article className="grid gap-4 border-b border-white/15 py-6 sm:grid-cols-[0.7fr_1.3fr] sm:items-center">
                <div className="flex items-center gap-3"><span className="font-mono text-sm text-sky">0{index + 1}</span><h3 className="text-lg font-semibold">{category.name}</h3></div>
                <ul className="flex flex-wrap gap-2">{category.items.map((item) => <li key={item} className="rounded-full border border-white/15 bg-white/[0.045] px-3 py-1.5 text-sm text-white/80">{item}</li>)}</ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projets" tabIndex={-1} aria-labelledby="projects-title" className="panel-section soft-grid bg-blue-dark text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="projects-title" index={sectionContent.projects.index} title={sectionContent.projects.title} />
        <div className="mt-12 grid gap-6">
          {projects.map((project) => (
            <article key={project.name} className="rounded-[2rem] border border-white/15 bg-blue-deep/60 p-7 sm:p-9">
              <p className="text-sm font-semibold tracking-[0.1em] text-sky uppercase">{project.category}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">{project.name}</h3>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white/80">{project.description}</p>
              <ul aria-label={interfaceLabels.projectTechnologies} className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-white/20 px-3 py-2 text-sm text-sky">{technology}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JapanTravel() {
  return (
    <section id="journal" tabIndex={-1} aria-labelledby="japan-travel-title" className="panel-section blueprint-grid bg-blue-deep text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div><p className="font-mono text-sm tracking-[0.16em] text-sky uppercase">{sectionContent.journal.index} · {japanTravel.category}</p><h2 id="japan-travel-title" className="mt-5 text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.9] font-semibold tracking-[-0.065em]">{japanTravel.title}</h2></div>
          <div className="lg:justify-self-end"><p className="font-mono text-sm tracking-[0.12em] text-sky uppercase">{japanTravel.meta}</p><p className="mt-3 max-w-lg text-base leading-7 text-white/80">{japanTravel.intro}</p></div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          {japanTravel.photos.map((photo, index) => (
            <div key={photo.src} className={index === 0 ? "lg:mt-12" : ""}>
              <figure className="group overflow-hidden rounded-[2rem] border border-white/12 bg-blue-dark p-2">
                <div className={`relative overflow-hidden rounded-[1.55rem] ${index === 0 ? "aspect-[3/4] lg:aspect-auto lg:h-[clamp(18rem,38vh,28rem)]" : "aspect-[4/5] lg:aspect-auto lg:h-[clamp(22rem,48vh,34rem)]"}`}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 92vw, (max-width: 1380px) 48vw, 720px" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-3 py-4 text-sm"><span className="text-white/80">{photo.caption}</span><span className="font-mono text-sm text-sky">0{index + 1}</span></figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="formations" tabIndex={-1} aria-labelledby="education-title" className="panel-section blueprint-grid bg-[#0a2a57] text-white">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="education-title" index={sectionContent.education.index} title={sectionContent.education.title} />
        <div className="mt-14 border-t border-white/15">
          {education.map((item, index) => (
            <div key={item.degree}>
              <article className="grid gap-5 border-b border-white/15 py-8 transition-[padding,background-color] hover:bg-blue/10 sm:grid-cols-[70px_1fr_180px] sm:gap-8 sm:hover:px-5">
                <span className="font-mono text-sm text-sky">0{index + 1}</span>
                <div><p className="text-sm font-semibold tracking-[0.1em] text-sky uppercase">{item.period}</p><h3 className="mt-3 max-w-3xl text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">{item.degree}</h3><p className="mt-3 text-sm text-white/80">{item.school}</p></div>
                <p className="flex items-center gap-2 text-sm text-white/80 sm:justify-end"><MapPin className="size-4 text-sky" aria-hidden="true" />{item.location}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [contactLead, contactAccent] = [interfaceLabels.contactHeadline.split(" ")[0], interfaceLabels.contactHeadline.split(" ").slice(1).join(" ")];

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="panel-section blueprint-grid relative bg-blue-dark text-white">
      <div className="mx-auto grid max-w-[1380px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <div>
          <p className="font-mono text-sm tracking-[0.16em] text-sky uppercase">{sectionContent.contact.index} · {interfaceLabels.contactKicker}</p>
          <h2 id="contact-title" className="mt-7 text-[clamp(3.8rem,8vw,7.5rem)] leading-[0.78] font-semibold tracking-[-0.08em]">{contactLead}<span className="block font-serif font-normal text-sky italic">{contactAccent}</span></h2>
          <p className="mt-9 max-w-xl text-lg leading-8 text-white/80">{interfaceLabels.contactIntro}</p>
        </div>
        <div className="self-end">
          <a href={`mailto:${profile.email}`} className="group flex items-center justify-between gap-5 rounded-2xl bg-blue p-5 text-lg font-semibold transition-colors hover:bg-[#397cff] sm:text-xl"><span className="overflow-wrap-anywhere">{profile.email}</span><Mail className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" /></a>
          <div className="mt-5 border-t border-white/15">
            {contactItems.map((item) => {
              const content = <><span className="text-sm tracking-[0.1em] text-white/80 uppercase">{item.label}</span><span className="min-w-0 overflow-wrap-anywhere text-right text-sm text-white/80">{item.value}</span></>;
              const className = "grid grid-cols-[0.7fr_1.3fr] gap-4 border-b border-white/15 py-4";
              return item.href ? <a key={item.kind} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className={`${className} transition-colors hover:text-sky`}>{content}</a> : <div key={item.kind} className={className}>{content}</div>;
            })}
          </div>
        </div>
      </div>
      <footer className="mt-20 border-t border-white/15 bg-blue-deep/75 py-5 text-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-3 px-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><p>{footerContent.identity}</p><a href="#accueil" className="inline-flex items-center gap-2 transition-colors hover:text-sky">{interfaceLabels.backToTop}</a></div>
      </footer>
    </section>
  );
}

