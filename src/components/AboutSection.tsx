import RepoImage from "@/components/RepoImage";
import { Reveal } from "@/components/Reveal";
import Section from "@/components/Section";
import { about, achievements, certifications, education, profile } from "@/data/profile";

const AboutSection = () => (
  <Section id="about" title="About me">
    <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-14">
      <Reveal from="left">
        <RepoImage
          src={profile.photo}
          fallback={profile.photoFallback}
          alt={`${profile.name}, portrait`}
          width={1254}
          height={1254}
          loading="lazy"
          className="aspect-square w-full max-w-xs border border-border object-cover grayscale transition duration-500 hover:grayscale-0"
        />
      </Reveal>
      <Reveal from="right">
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h3 className="mt-10 text-sm font-semibold uppercase text-primary">Education</h3>
        <p className="mt-3 font-medium">{education.degree}</p>
        <p className="text-muted-foreground">{education.school}</p>
        <p className="text-muted-foreground">{education.detail}</p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase text-primary">Certifications</h3>
            <ul className="mt-3 space-y-3">
              {certifications.map((item) => (
                <li key={item.name}>
                  {item.name}
                  <span className="block text-sm text-muted-foreground">{item.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase text-primary">Achievements</h3>
            <ul className="mt-3 space-y-3">
              {achievements.map((item) => (
                <li key={item.title}>
                  {item.title}
                  <span className="block text-sm text-muted-foreground">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  </Section>
);

export default AboutSection;
