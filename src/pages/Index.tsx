import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { Documentation } from "@/components/Documentation";
import Experience from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Contact } from "@/components/Contact";
import { PortfolioChatbot } from "@/components/PortfolioChatbot";
import { SecurityTools } from "@/components/SecurityTools";
import { LLMShowcase } from "@/components/LLMShowcase";
import { VisitorTrackerProvider } from "@/components/VisitorTrackerProvider";
import { ResumeSection } from "@/components/ResumeSection";
import { SectionReveal } from "@/components/SectionReveal";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteIcon } from "@/components/SiteIcon";
import { ChatbotProvider } from "@/contexts/ChatbotContext";
import { FileText } from "lucide-react";

const Index = () => {
  return (
    <ChatbotProvider>
      <VisitorTrackerProvider>
        <div className="min-h-screen bg-background pb-28">
          <SiteHeader />
          <Hero />

          <SectionReveal>
            <SectionViewTracker name="Experience" id="experience-section">
              <Experience />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Featured" id="featured-projects-section">
              <FeaturedProjects />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Projects" id="projects-section">
              <Projects />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Security Tools" id="security-tools-section">
              <section className="section-block">
                <div className="site-shell space-y-16">
                  <SecurityTools />
                  <LLMShowcase />
                </div>
              </section>
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="About" id="about-section">
              <About />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Skills" id="skills-section">
              <Skills />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Certifications" id="certs-section">
              <Certifications />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Docs" id="docs-section">
              <Documentation />
            </SectionViewTracker>
          </SectionReveal>

          <SectionReveal>
            <ResumeSection />
          </SectionReveal>

          <SectionReveal>
            <SectionViewTracker name="Contact" id="contact-section">
              <Contact />
            </SectionViewTracker>
          </SectionReveal>

          <PortfolioChatbot />

          <footer className="border-t border-border py-8">
            <div className="site-shell">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">Ritvik Indupuri, Purdue University, Cybersecurity 2028</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <a href="/technical-documentation" className="text-link">
                    <SiteIcon icon={FileText} brass />
                    Technical documentation
                  </a>
                  <a href="/rag-documentation" className="text-link">
                    <SiteIcon icon={FileText} brass />
                    RAG architecture
                  </a>
                </div>
              </div>
              <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                This site collects IP addresses and visitor activity for security monitoring purposes. No personal data
                is shared with third parties except for IP geolocation services.
              </p>
            </div>
          </footer>
        </div>
      </VisitorTrackerProvider>
    </ChatbotProvider>
  );
};

export default Index;
