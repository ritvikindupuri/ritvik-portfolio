import { ResumeManager } from "@/components/ResumeManager";
import { SectionHeading } from "@/components/SectionHeading";

export const ResumeSection = () => {
  return (
    <section id="resume-section" className="section-block">
      <div className="site-shell">
        <SectionHeading title="Resume" description="View or download a resume, including specialty versions." />
        <ResumeManager />
      </div>
    </section>
  );
};

export default ResumeSection;
