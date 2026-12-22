import { profile } from "@/data/profile";

const Footer = () => (
  <footer className="border-t border-border px-4 py-8 md:px-8">
    <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>{profile.location}</p>
    </div>
  </footer>
);

export default Footer;
