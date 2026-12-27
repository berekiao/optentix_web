import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SingleScene } from "@/components/three";
import { Arrow, ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-36 pb-24">
        <Container className="text-center">
          <div className="relative mx-auto h-64 w-64">
            <SingleScene kind="cursor" color="violet" className="absolute inset-0" />
          </div>
          <h1 className="display mt-4 text-[clamp(4rem,12vw,10rem)]">Page introuvable.</h1>
          <p className="mt-4 text-lg text-muted">Elle a peut-être été déplacée, ou n&apos;a jamais existé.</p>
          <ButtonLink href="/" className="mt-10">
            Retour à l&apos;accueil <Arrow />
          </ButtonLink>
        </Container>
      </main>
      <Footer />
    </>
  );
}
