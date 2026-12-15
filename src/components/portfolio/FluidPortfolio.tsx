import { Header } from "./Header";
import { Hero } from "./Hero";
import { Contact, Education, Experience, JapanTravel, Projects, Skills } from "./PortfolioSections";

export function FluidPortfolio() {
  return (
    <>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <JapanTravel />
        <Contact />
      </main>
    </>
  );
}
