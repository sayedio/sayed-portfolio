import {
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
import Journey from "@/components/sections/Journey";
import Work from "@/components/sections/Work";
import TechStack from "@/components/sections/TechStack";
import Lab from "@/components/sections/Lab";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default async function Home() {
  const [sideNav, header, hero, journey, work, techStack, lab, contact, footer] =
    await Promise.all([
      getSideNav(),
      getHeader(),
      getHero(),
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

        <div className="journey-lab-frame relative bg-[#030712]">
          <div
            className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 pointer-events-none z-10"
            style={{ width: "min(100%, 1024px)" }}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-px"
              style={{ background: "#1A1E28" }}
            />
            <div
              className="absolute left-px top-0 bottom-0 w-[38px]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M-1 -1L17 17' stroke='%231A1E28' stroke-width='1' shape-rendering='crispEdges' fill='none'/%3E%3C/svg%3E\")",
                backgroundSize: "16px 16px",
                backgroundRepeat: "repeat",
              }}
            />
            <div
              className="absolute left-[39px] top-0 bottom-0 w-px"
              style={{ background: "#1A1E28" }}
            />

            <div
              className="absolute right-[39px] top-0 bottom-0 w-px"
              style={{ background: "#1A1E28" }}
            />
            <div
              className="absolute right-px top-0 bottom-0 w-[38px]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M17 -1L-1 17' stroke='%231A1E28' stroke-width='1' shape-rendering='crispEdges' fill='none'/%3E%3C/svg%3E\")",
                backgroundSize: "16px 16px",
                backgroundRepeat: "repeat",
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-px"
              style={{ background: "#1A1E28" }}
            />
          </div>
          <Journey data={journey} />
          <Work data={work} />
          <TechStack data={techStack} />
          <Lab data={lab} />
          <Contact data={contact} />
        </div>
      </main>
      <Footer data={footer} />
    </>
  );
}
