import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useVisitorTracker } from "@/components/VisitorTrackerProvider";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message must be less than 2000 characters"),
});

const ease = [0.22, 1, 0.36, 1] as const;

export const Contact = () => {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const { trackContactClick } = useVisitorTracker();
  const reduceMotion = useReducedMotion();

  const contactInfo = [
    { label: "Personal Email", value: "ritvik.indupuri@gmail.com", href: "mailto:ritvik.indupuri@gmail.com", icon: Mail },
    { label: "University Email", value: "rindupur@purdue.edu", href: "mailto:rindupur@purdue.edu", icon: Mail },
    { label: "GitHub", value: "github.com/ritvikindupuri", href: "https://github.com/ritvikindupuri", icon: Github },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ritvik-indupuri",
      href: "https://www.linkedin.com/in/ritvik-indupuri-4b6037288/",
      icon: Linkedin,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const validatedData = contactFormSchema.parse(formData);
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: validatedData,
      });
      if (error) throw error;
      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      setIsEmailDialogOpen(false);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.issues[0]?.message || "Please check the form and try again.");
      } else {
        console.error("Error sending email:", error);
        toast.error("Failed to send message. Please email me directly at ritvik.indupuri@gmail.com");
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="site-shell">
        <SectionHeading
          title="Contact"
          icon={Mail}
          description="Open to cybersecurity internships in cloud security and container security."
        />

        <div className="divide-y divide-border border-y border-border">
          {contactInfo.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.label === "GitHub" || item.label === "LinkedIn" ? "_blank" : undefined}
              rel={item.label === "GitHub" || item.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.04, ease }}
              onClick={() => trackContactClick(item.label, item.value)}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              className="row-hover -mx-3 flex flex-col gap-1 px-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <SiteIcon icon={item.icon} brass />
                {item.label}
              </span>
              <span className="text-foreground">{item.value}</span>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Dialog
            open={isEmailDialogOpen}
            onOpenChange={(open) => {
              setIsEmailDialogOpen(open);
              if (open) trackContactClick("Email Form", "send-email-dialog");
            }}
          >
            <DialogTrigger asChild>
              <Button className="gap-2">
                <SiteIcon icon={Mail} className="text-primary-foreground" />
                Send email
              </Button>
            </DialogTrigger>
            <DialogContent className="border-border bg-background sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl font-medium">Send a message</DialogTitle>
                <DialogDescription>I will reply as soon as I can.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    maxLength={100}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    maxLength={255}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    maxLength={2000}
                    required
                  />
                  <p className="text-right text-xs text-muted-foreground">{formData.message.length}/2000</p>
                </div>
                <Button type="submit" className="w-full" disabled={isSending}>
                  {isSending ? "Sending..." : "Send message"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          <Button asChild variant="outline">
            <a
              href="https://www.linkedin.com/in/ritvik-indupuri-4b6037288/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("LinkedIn Button", "linkedin-connect")}
              className="inline-flex items-center gap-2"
            >
              <SiteIcon icon={Linkedin} />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
