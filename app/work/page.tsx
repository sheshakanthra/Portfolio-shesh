import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CaseStudy } from "@/components/CaseStudy";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Shipped AI and full-stack projects by Sheshakanth RA — RAG systems, AI agents, and production tools.",
};

export default function WorkPage() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="pt-14">
      <Section label="~/work" className="!pb-0">
        <Reveal>
          <h1 className="tracking-display font-sans text-[40px] font-bold text-text">
            Selected Work
          </h1>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-text-dim">
            Every project here is deployed, not a demo. Real problems, taken
            from idea to shipped product.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <CaseStudy project={p} />
            </Reveal>
          ))}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
