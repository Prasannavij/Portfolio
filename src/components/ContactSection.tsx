import { FileText, Github, Globe, Linkedin, Mail, MapPin, Phone, Sparkle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import Terminal from "@/components/Terminal";
import { profile } from "@/data/profile";

const contacts = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}`, newTab: true },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin, newTab: true },
  { icon: Github, label: "GitHub", href: profile.github, newTab: true },
  { icon: Globe, label: "Portfolio", href: profile.website, newTab: true },
  { icon: MapPin, label: profile.location },
];

const ContactSection = () => (
  <section id="contact" aria-labelledby="contact-title" className="section-padding border-t border-primary/25">
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1.05fr_1.35fr] lg:gap-10">
      <Reveal from="left">
        <h2 id="contact-title" className="text-3xl font-bold uppercase leading-tight md:text-4xl">
          Let's work together <Sparkle size={22} className="inline fill-primary text-primary" aria-hidden="true" />
        </h2>
        <p className="mt-5 text-muted-foreground">Working on LLMs, RAG, agents, automation or computer vision? Email is the best way to reach me.</p>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
          <FileText size={16} /> View resume
        </a>
      </Reveal>
      <Reveal>
        <ul className="divide-y divide-primary/25">
          {contacts.map(({ icon: Icon, label, href, newTab }) => {
            const content = (
              <>
                <span className="icon-ring" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 break-words text-[15px]">{label}</span>
              </>
            );
            return (
              <li key={label} className="py-3 first:pt-0">
                {href ? (
                  <a
                    href={href}
                    {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-4 transition-colors hover:text-primary"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
      <Reveal from="right" className="min-w-0">
        <Terminal />
      </Reveal>
    </div>
  </section>
);

export default ContactSection;
