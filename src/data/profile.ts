import type { BrandName } from "./brands";

export interface SocialLink {
  name: string;
  href: string;
  icon: BrandName;
  handle: string;
}

export const profile = {
  name: "Revaz Gelashvili",
  role: "Full-Stack Developer",
  github: "https://github.com/Revaz-Gelashvili",
} as const;

export const socials: readonly SocialLink[] = [
  { name: "GitHub", href: profile.github, icon: "github", handle: "Revaz-Gelashvili" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/revaz-gelashvili-676667388/",
    icon: "linkedin",
    handle: "revaz-gelashvili",
  },
  { name: "Telegram", href: "https://t.me/re_gel", icon: "telegram", handle: "@re_gel" },
  { name: "Fiverr", href: "http://www.fiverr.com/s/1qBGZo9", icon: "fiverr", handle: "Fiverr" },
  {
    name: "Facebook",
    href: "https://www.facebook.com/revaz.gelashvili.2025",
    icon: "facebook",
    handle: "revaz.gelashvili",
  },
];
