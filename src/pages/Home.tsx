import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { Work } from "../components/Work";
import { Packages } from "../components/Packages";
import { Process } from "../components/Process";
import { About } from "../components/About";
import { Faq } from "../components/Faq";
import { ContactCta } from "../components/ContactCta";
import { Seo } from "../components/Seo";
import { organizationSchema } from "../data/site";

export default function Home() {
  return (
    <main id="main">
      <Seo
        title="Trilot Technologies | Websites, online stores and custom software"
        description="Trilot designs and builds business websites, online stores and custom software. Based in Ibadan, Nigeria, working with clients everywhere."
        path="/"
        jsonLd={organizationSchema}
      />
      {/* What we build, proof, how it goes, what it costs, who you deal with, the doubts, then the ask */}
      <Hero />
      <Services />
      <Work />
      <Process />
      <Packages />
      <About />
      <Faq />
      <ContactCta />
    </main>
  );
}