import { Button } from "../components/Button";
import { Container } from "../components/Container";
import { Seo } from "../components/Seo";

export default function NotFound() {
  return (
    <main id="main" className="grain relative flex min-h-[80svh] items-center bg-ink pb-24 pt-32 md:pt-40">
      <Seo
        title="Page not found"
        description="This page doesn’t exist."
        path="/404"
        noindex
      />
      <Container>
        <p className="text-sm font-bold uppercase tracking-[0.04em] text-yellow">404</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">
          We couldn’t find that page<span className="text-yellow">.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mint">
          The link may be old or mistyped. Head back home and we’ll point you
          in the right direction.
        </p>
        <div className="mt-8">
          <Button to="/">Back to home &rarr;</Button>
        </div>
      </Container>
    </main>
  );
}