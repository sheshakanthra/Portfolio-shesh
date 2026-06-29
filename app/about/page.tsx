import type { Metadata } from "next";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Recognition } from "@/components/Recognition";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sheshakanth RA — pre-final-year AI Developer building agentic systems, RAG, and full-stack products. Experience, skills, and recognition.",
};

export default function AboutPage() {
  return (
    <div className="pt-14">
      <About />
      <Experience />
      <Recognition />
    </div>
  );
}
