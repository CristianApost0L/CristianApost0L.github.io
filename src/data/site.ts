// Everything about the site and its owner lives here, so a change of role, a new profile, or
// a Search Console code is a one-line edit. The layout turns this into the <head> tags that
// search engines and link previews read (titles, canonical links, the schema.org Person).
import profile from "../assets/profile.jpg";

export const site = {
  name: "Cristian Apostol",
  /** Shown in search results under the title: one or two sentences, under 160 characters. */
  description:
    "Cristian Apostol, Computer Science master's student at Sapienza University of Rome: reinforcement learning, deep learning, cybersecurity and cloud computing.",
  locale: "en_US",
  jobTitle: "Master's student in Computer Science",
  affiliation: "Sapienza University of Rome",
  email: "a.cristian090702@gmail.com",
  github: "https://github.com/CristianApost0L",
  linkedin: "https://www.linkedin.com/in/cristian-apostol-589423383/",
  orcid: "https://orcid.org/0009-0005-6008-8846",
  /**
   * Profiles elsewhere. The more of them that point back to this site, the easier it is for a
   * search engine to tell that they are one person. Add LinkedIn, ORCID and Google Scholar here
   * once you have them, e.g. "https://www.linkedin.com/in/<your-handle>/".
   */
  sameAs: [
    "https://github.com/CristianApost0L",
    "https://www.linkedin.com/in/cristian-apostol-589423383/",
    "https://orcid.org/0009-0005-6008-8846",
    "https://www.instagram.com/cristian_aposto7/",
    // Google Scholar: add "https://scholar.google.com/citations?user=<id>" once the profile exists.
  ],
  /**
   * Google Search Console: choose "HTML tag" as the verification method and paste only the
   * content="..." value here. Same for Bing Webmaster Tools. Empty strings write no tag.
   */
  googleVerification: "",
  bingVerification: "",
  profile,
};

export const nav = [
  { label: "About", href: "/" },
  { label: "Publications", href: "/publications/" },
  { label: "Projects", href: "/projects/" },
  { label: "CV", href: "/cv/" },
];
