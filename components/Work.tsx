import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { ProjectDossier } from "@/components/ProjectDossier";
import { projects } from "@/data/content";

export function Work() {
  return (
    <Section id="work" label="~/work">
      <Reveal>
        <h2 className="font-display text-[clamp(28px,4.5vw,42px)] font-bold uppercase leading-tight text-text">
          Systems, shipped.
        </h2>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-text-dim">
          Every project here is deployed, not a demo. Open a dossier to see the
          problem, the system that solves it, and how quality is measured.
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-10">
          <ProjectDossier projects={projects} />
        </div>
      </Reveal>
    </Section>
  );
}
