import { Header } from "./Header";
import { About, Contact, Education, Experience, Hero, JapanTravel, Projects, Skills } from "./PortfolioSections";

export function FluidPortfolio() {
  return (
    <>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <JapanTravel />
        <Education />
        <Contact />
      </main>
    </>
  );
}
