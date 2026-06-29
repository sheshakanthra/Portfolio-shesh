import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Recognition } from "@/components/Recognition";
import { GithubActivity } from "@/components/GithubActivity";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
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
