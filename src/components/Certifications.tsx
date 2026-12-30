import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

interface Certification {
  id: string;
  name: string;
  logo: string;
  credentialId: string;
  credentialUrl: string;
  issueDate: string;
  expirationDate: string;
  display_order?: number;
  description?: string;
}

const BADGE_BY_NAME: Array<[RegExp, string]> = [
  [/secai/i, "/certifications/comptia-secai.png"],
  [/solutions architect/i, "/certifications/aws-saa.png"],
  [/cloud practitioner/i, "/certifications/aws-ccp.png"],
  [/az-900|azure fundamentals/i, "/certifications/az-900.png"],
  [/isc2|certified in cybersecurity/i, "/certifications/isc2-cc.png"],
];

const badgeForCert = (name: string, fallback: string) => {
  return BADGE_BY_NAME.find(([pattern]) => pattern.test(name))?.[1] || fallback;
};

const generateCertDescription = (name: string): string => {
  const nameLower = name.toLowerCase();

  if (nameLower.includes("cybersecurity") || nameLower.includes("cc") || nameLower.includes("isc2")) {
    return "Validates foundational knowledge in cybersecurity principles, incident response, and security operations.";
  }
  if (nameLower.includes("security+") || nameLower.includes("comptia security")) {
    return "Industry-recognized certification demonstrating core security skills and best practices.";
  }
  if (nameLower.includes("network+")) {
    return "Validates networking concepts, infrastructure, and troubleshooting capabilities.";
  }
  if (nameLower.includes("aws") || nameLower.includes("amazon")) {
    return "Demonstrates proficiency in Amazon Web Services cloud architecture and deployment.";
  }
  if (nameLower.includes("azure") || nameLower.includes("microsoft")) {
    return "Certifies expertise in Microsoft Azure cloud services and solutions.";
  }
  if (nameLower.includes("google") || nameLower.includes("gcp")) {
    return "Validates skills in Google Cloud Platform technologies and services.";
  }
  if (nameLower.includes("cissp")) {
    return "Premier certification for security professionals covering comprehensive security domains.";
  }
  if (nameLower.includes("ceh") || nameLower.includes("ethical hacker")) {
    return "Demonstrates advanced penetration testing and ethical hacking methodologies.";
  }
  if (nameLower.includes("python") || nameLower.includes("programming")) {
    return "Validates programming proficiency and software development best practices.";
  }
  if (nameLower.includes("machine learning") || nameLower.includes("ml") || nameLower.includes("ai")) {
    return "Certifies expertise in machine learning algorithms and AI implementation.";
  }
  if (nameLower.includes("data")) {
    return "Demonstrates proficiency in data analysis, management, and visualization.";
  }

  return `Professional certification validating expertise in ${name.split(" ").slice(0, 3).join(" ")}.`;
};

const ease = [0.22, 1, 0.36, 1] as const;

export const Certifications = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    const { data, error } = await supabase
      .from("certifications")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching certifications:", error);
      return;
    }

    if (data && data.length > 0) {
      const certs = data.map((cert) => ({
        id: cert.id,
        name: cert.name,
        logo: badgeForCert(cert.name, cert.image_url || ""),
        credentialId: cert.credential_url?.startsWith("http") ? "" : cert.credential_url || "",
        credentialUrl: cert.credential_url?.startsWith("http") ? cert.credential_url : "",
        issueDate: cert.date
          ? new Date(cert.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
          : "",
        expirationDate: cert.expiration_date
          ? new Date(cert.expiration_date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
          : "",
        display_order: cert.display_order,
        description: (cert as { description?: string }).description || generateCertDescription(cert.name),
      }));
      setCertifications(certs);
    }
  };

  return (
    <section className="section-block">
      <div className="site-shell">
        <SectionHeading title="Certifications" icon={Award} />
        <div className="divide-y divide-border border-y border-border">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.16), ease }}
              className="row-hover -mx-3 grid gap-5 px-3 py-6 sm:grid-cols-[148px_1fr_auto] sm:items-center"
            >
              <div className="flex h-28 w-28 items-center justify-center sm:h-[148px] sm:w-[148px]">
                {cert.logo ? (
                  <img src={cert.logo} alt="" className="max-h-full max-w-full object-contain" />
                ) : null}
              </div>
              <div>
                <h3 className="font-medium text-foreground">{cert.name}</h3>
                {cert.description ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{cert.description}</p> : null}
                {cert.credentialId ? (
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{cert.credentialId}</p>
                ) : null}
              </div>
              <div className="text-sm text-muted-foreground sm:text-right">
                {cert.issueDate ? <p>Issued {cert.issueDate}</p> : null}
                {cert.expirationDate ? <p>Expires {cert.expirationDate}</p> : null}
                {cert.credentialUrl ? (
                  <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    <SiteIcon icon={ExternalLink} brass />
                    Verify
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
