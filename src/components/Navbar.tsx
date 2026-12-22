import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SLIDE_EASE } from "@/lib/motion";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

/** The id of the section crossing the middle of the screen. */
const useActiveSection = (pathname: string) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/projects/") ? "projects" : "");
      return;
    }
    setActive("");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? "" : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return active;
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const active = useActiveSection(pathname);

  const links = navLinks.map(({ label, id }) => (
    <Link
      key={id}
      to={`/#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className={cn(
        "border-b-2 py-1 text-sm font-medium transition-colors hover:text-foreground",
        active === id ? "border-primary text-foreground" : "border-transparent text-muted-foreground",
      )}
    >
      {label}
    </Link>
  ));

  return (
    <motion.header
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: SLIDE_EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95"
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8 xl:px-0">
        <Link to="/" className="text-xs font-semibold uppercase leading-tight" onClick={() => setOpen(false)}>
          {profile.name}
          <span className="block text-primary">AI Engineer</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links}
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col items-start gap-4 px-4 py-5">{links}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
