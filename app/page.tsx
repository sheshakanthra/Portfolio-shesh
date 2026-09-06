import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Recognition } from "@/components/Recognition";
import { GithubActivity } from "@/components/GithubActivity";
import { Contact } from "@/components/Contact";
import { OperatorRail } from "@/components/OperatorRail";

const railSections = [
  { id: "top", index: "00", label: "Intro" },
  { id: "about", index: "01", label: "About" },
  { id: "work", index: "02", label: "Work" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "recognition", index: "04", label: "Proof" },
  { id: "activity", index: "05", label: "Activity" },
  { id: "contact", index: "06", label: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <OperatorRail sections={railSections} />
      <Hero />
      <About />
      <Work />
      <Experience />
      <Recognition />
      <GithubActivity />
      <Contact />
    </>
  );
}
