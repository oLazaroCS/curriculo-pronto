import type { Metadata } from "next";
import { ResumeBuilder } from "@/components/builder/resume-builder";

export const metadata: Metadata = {
  title: "Construtor de currículo",
};

export default function BuilderPage() {
  return (
    <section className="builder-page">
      <div className="container builder-container">
        <ResumeBuilder />
      </div>
    </section>
  );
}
