import { Headline, Reveal } from "../motion";
import { NotificationStack } from "../notification-stack";
import { SingleScene } from "../three";
import { Container, Panel } from "../ui";

export function TeamPanel() {
  return (
    <div className="pt-3 sm:pt-6">
      <Panel tone="yellow" className="py-20 sm:py-28">
        <Container className="relative">
          <Headline className="display relative z-10 text-[clamp(3.4rem,9vw,8.5rem)]" lines={["Une équipe"]} />
          <div className="relative -my-6 flex min-h-[28rem] items-center justify-center sm:min-h-[34rem]">
            <SingleScene kind="flower" color="yellow" tilt={[0.25, -0.2, 0.2]} className="absolute inset-0" />
            <Reveal className="relative z-10 flex w-full justify-center px-2">
              <NotificationStack />
            </Reveal>
          </div>
          <Headline
            className="display relative z-10 text-right text-[clamp(3.4rem,9vw,8.5rem)]"
            lines={["qui ne lâche rien"]}
          />
          <Reveal className="mt-10 max-w-md text-lg text-ink/75">
            Déploiements, surveillance, support, mises à jour : nous restons aux commandes après le lancement, pour que
            vos clients ne voient jamais la différence.
          </Reveal>
        </Container>
      </Panel>
    </div>
  );
}
