import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ProjectDossier } from "@/components/ProjectDossier";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Shipped AI and full-stack projects by Sheshakanth RA — RAG systems, AI agents, and production tools.",
};

export default function WorkPage() {
  return (
    <div className="pt-14">
      <Section label="~/work">
        <Reveal>
          <h1 className="font-display text-[clamp(34px,5vw,48px)] font-bold uppercase leading-tight text-text">
            Selected Work
          </h1>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-text-dim">
            Every project here is deployed, not a demo. Real problems, taken
            from idea to shipped product.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10">
            <ProjectDossier projects={projects} />
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
