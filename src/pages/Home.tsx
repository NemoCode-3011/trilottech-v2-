import { Hero } from "../components/Hero";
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
        title="Trilot Technologies | Custom websites for growing businesses"
        description="Trilot designs and builds fast, custom websites that bring customers in, with a fixed price agreed upfront. Based in Ibadan, Nigeria, working with clients everywhere."
        path="/"
        jsonLd={organizationSchema}
      />
      {/* Proof, then price, then process, then the person, then the doubts, then the ask */}
      <Hero />
      <Work />
      <Packages />
      <Process />
      <About />
      <Faq />
      <ContactCta />
    </main>
  );
}