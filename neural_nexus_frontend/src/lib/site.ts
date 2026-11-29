// Single source of truth for site-wide constants.
// TODO(launch): confirm the contact address before deploying.
export const CONTACT_EMAIL = "hello@neuralnexusstrategies.ai";

export const contactHref = (subject = "Private conversation — Sovereign Personal Intelligence") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export const SITE = {
  name: "Neural Nexus Strategies",
  url: "https://neuralnexusstrategies.ai",
  title: "Sovereign Personal Intelligence | Neural Nexus Strategies",
  description:
    "Private, locally run AI that you own. Mnemis runs on your own Apple Silicon hardware, governed by your rules — your knowledge, your rules, your way.",
};

export const FOUNDERS = [
  {
    name: "Whit Walters",
    role: "CEO",
    linkedin: "https://www.linkedin.com/in/whitwalters/",
  },
  {
    name: "Jay Swartz",
    role: "Chief Data Scientist",
    linkedin: "https://www.linkedin.com/in/jaywswartz/",
  },
];
