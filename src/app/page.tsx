import {
  getAbout,
  getContact,
  getFooter,
  getHeader,
  getHero,
  getJourney,
  getLab,
  getSideNav,
  getTechStack,
  getWork,
} from "@/lib/data";
import SideNav from "@/components/sections/SideNav";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Work from "@/components/sections/Work";
import TechStack from "@/components/sections/TechStack";
import Lab from "@/components/sections/Lab";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import PageFrame from "@/components/PageFrame";

export default async function Home() {
  const [
    sideNav,
    header,
    hero,
    about,
    journey,
    work,
    techStack,
    lab,
    contact,
    footer,
  ] = await Promise.all([
    getSideNav(),
    getHeader(),
    getHero(),
    getAbout(),
    getJourney(),
    getWork(),
    getTechStack(),
    getLab(),
    getContact(),
    getFooter(),
  ]);

  return (
    <>
      <SideNav data={sideNav} />
      <Header data={header} />
      <main>
        <div className="max-w-[2000px] mx-auto sticky top-0">
          <Hero data={hero} />
        </div>

        <PageFrame>
          <About data={about} />
          <Journey data={journey} />
          <Work data={work} />
          <TechStack data={techStack} />
          <Lab data={lab} />
          <Contact data={contact} />
        </PageFrame>
      </main>
      <Footer data={footer} />
    </>
  );
}
