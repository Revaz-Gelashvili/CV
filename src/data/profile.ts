import Fiverr from "@/assets/social/fiverr.svg";
import GitHub from "@/assets/social/github.svg";
import LinkedIn from "@/assets/social/linkedin.svg";
import Telegram from "@/assets/social/telegram.svg";
import Facebook from "@/assets/social/facebook.svg";

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  handle: string;
}

export const profile = {
  name: "Revaz Gelashvili",
  role: "Front-End Developer",
  github: "https://github.com/Revaz-Gelashvili",
} as const;

export const socials: readonly SocialLink[] = [
  { name: "GitHub", href: profile.github, icon: GitHub, handle: "Revaz-Gelashvili" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/revaz-gelashvili-676667388/",
    icon: LinkedIn,
    handle: "revaz-gelashvili",
  },
  { name: "Telegram", href: "https://t.me/re_gel", icon: Telegram, handle: "@re_gel" },
  { name: "Fiverr", href: "http://www.fiverr.com/s/1qBGZo9", icon: Fiverr, handle: "Fiverr" },
  {
    name: "Facebook",
    href: "https://www.facebook.com/revaz.gelashvili.2025",
    icon: Facebook,
    handle: "revaz.gelashvili",
  },
];
