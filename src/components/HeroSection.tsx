import { motion } from "framer-motion";
import { FileText, Github, Linkedin, Mail, MapPin, Sparkle } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import RepoImage from "@/components/RepoImage";
import { SLIDE_EASE } from "@/lib/motion";
import { certifications, profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { useFontsReady } from "@/hooks/use-fonts-ready";

const stats = [
  { value: "~2", label: "Years of experience" },
  { value: "25+", label: "Projects, big and small" },
  { value: String(certifications.length), label: "Certifications" },
];

const [firstName, lastName] = profile.name.split(" ");

/** The oversized title, stretched to fill the width whatever font is available. */
const Backdrop = () => (
  <svg
    viewBox="0 0 1000 300"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="absolute inset-x-0 top-0 h-[min(34vw,45svh)] min-h-[7rem] w-full overflow-visible lg:h-[calc(var(--hero)*0.61)]"
  >
    <defs>
      <linearGradient id="title-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.25" stopColor="hsl(var(--brand))" />
        <stop offset="1" stopColor="hsl(var(--brand))" stopOpacity="0.12" />
      </linearGradient>
    </defs>
    <text x="0" y="298" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="344" fill="url(#title-fade)" className="font-display">
      AI ENGINEER
    </text>
  </svg>
);

/** Slides one line in from the side, in turn. */
const Slide = ({
  from,
  order,
  show,
  inline,
  className,
  children,
}: {
  from: "left" | "right";
  order: number;
  show: boolean;
  inline?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const Tag = inline ? motion.span : motion.div;
  const away = { opacity: 0, x: from === "left" ? -120 : 120 };
  return (
    <Tag
      initial={away}
      animate={show ? { opacity: 1, x: 0 } : away}
      transition={{ duration: 0.8, delay: 0.15 + order * 0.08, ease: SLIDE_EASE }}
      className={cn(inline && "block", className)}
    >
      {children}
    </Tag>
  );
};

const HeroSection = () => {
  const ready = useFontsReady();
  const [photoLoaded, setPhotoLoaded] = useState(false);

  return (
    <section className="overflow-hidden px-4 pt-24 md:px-8">
      {/* On wide screens the whole composition is sized from --hero, so it fits short laptops too. */}
      <div className="relative mx-auto max-w-6xl [--hero:clamp(33rem,calc(100svh-6.5rem),43.75rem)] lg:h-[var(--hero)]">
        <motion.div
          initial={{ opacity: 0, x: "-100%" }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 1, ease: SLIDE_EASE }}
          className="absolute inset-x-0 top-0"
        >
          <Backdrop />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 160 }}
          animate={ready && photoLoaded ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.1, ease: SLIDE_EASE }}
          className="relative mx-auto w-[min(100%,27.5rem,90svh)] pt-[min(9vw,12svh)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:w-[min(calc(var(--hero)*0.886),48vw)] lg:pt-0"
        >
          <RepoImage
            src={profile.cutout}
            fallback={profile.cutoutFallback}
            onLoad={(event) => {
              // Decoded first, so drawing it for the first time doesn't interrupt the slide.
              const show = () => setPhotoLoaded(true);
              event.currentTarget.decode().then(show, show);
            }}
            alt={profile.name}
            width={900}
            height={900}
            className="h-auto w-full"
          />
          {/* Fades the photo into the page. A mask looks the same but makes the slide stutter. */}
          <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[28%] bg-gradient-to-t from-background to-transparent" />
        </motion.div>

        <div className="relative -mt-20 sm:-mt-28 lg:absolute lg:bottom-6 lg:left-0 lg:mt-0 lg:w-[14.5rem] xl:w-[18rem]">
          <Slide from="left" order={0} show={ready}>
            <p aria-hidden="true" className="-mb-1 whitespace-nowrap font-script text-6xl leading-none">
              Hello, I'm
            </p>
          </Slide>
          <h1>
            <Slide
              from="left"
              order={1}
              show={ready}
              inline
              className="font-display text-[clamp(2.75rem,16vw,3.75rem)] uppercase leading-[1.08] sm:text-7xl lg:text-[3.1rem] xl:text-[3.9rem]"
            >
              {firstName} <br />
              {lastName}
            </Slide>{" "}
            <Slide from="left" order={2} show={ready} inline className="mt-3 text-xl font-semibold uppercase text-primary">
              AI Engineer
            </Slide>
          </h1>
          <Slide from="left" order={3} show={ready}>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground lg:text-sm xl:text-[0.94rem]">{profile.summary}</p>
          </Slide>
          <Slide from="left" order={4} show={ready} className="mt-5 flex flex-wrap gap-3 lg:flex-nowrap">
            <Link to="/#projects" className="btn-primary whitespace-nowrap lg:px-4 xl:px-5">
              View projects
            </Link>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-outline bg-background/60 lg:px-4 xl:px-5">
              <FileText size={16} /> Resume
            </a>
          </Slide>
        </div>

        <div className="relative mt-10 pb-12 lg:absolute lg:bottom-6 lg:right-0 lg:mt-0 lg:w-[13rem] lg:pb-0">
          <Slide from="right" order={1} show={ready} className="flex items-center gap-4">
            <span className="icon-ring bg-background/70" aria-hidden="true">
              <Sparkle size={16} className="fill-current" />
            </span>
            <p className="text-sm leading-snug">{profile.focus.join(", ")}</p>
          </Slide>
          <Slide from="right" order={2} show={ready}>
            <dl className="mt-6 grid grid-cols-3 gap-3 lg:mt-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-1 lg:flex-row-reverse lg:items-center lg:gap-4 lg:py-3">
                  <dt className="flex-1 text-[0.62rem] font-medium uppercase leading-snug text-muted-foreground sm:text-xs">{label}</dt>
                  <dd className="font-display text-4xl text-primary lg:w-14">{value}</dd>
                </div>
              ))}
            </dl>
          </Slide>
          <Slide from="right" order={3} show={ready} className="mt-6 flex items-center gap-5 lg:mt-4">
            {[
              { label: "GitHub", href: profile.github, icon: Github },
              { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
              { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Icon size={20} />
              </a>
            ))}
          </Slide>
          <Slide from="right" order={4} show={ready}>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin size={14} className="shrink-0 text-primary" aria-hidden="true" /> {profile.location}
            </p>
          </Slide>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
