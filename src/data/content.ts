// The content of the site: the thesis, the projects, and the CV entries.
import oscilloscope from "../assets/oscilloscope.png";
import sqli from "../assets/sqli.png";
import dunkzone from "../assets/dunkzone.jpg";
import type { ImageMetadata } from "astro";

export const thesis = {
  slug: "sqli-ml-thesis",
  title: "Machine Learning per la Prevenzione degli Attacchi di SQL Injection",
  titleEn: "Machine learning for the prevention of SQL injection attacks",
  authors: ["Cristian Apostol"],
  institution: "Sapienza University of Rome",
  degree: "Bachelor's thesis in Engineering in Computer Science",
  date: "2024",
  pages: 60,
  pdf: "/pdf/apostol-2024-sqli-ml-thesis.pdf",
  code: "https://github.com/CristianApost0L/SQLi-ML-defense",
  keywords: ["SQL injection", "machine learning", "web application security", "intrusion detection"],
  abstract:
    "Questo documento tratta il tema dell'SQL injection, esaminando le strategie per poterla prevenire nelle web application e di come rilevare l'attacco attraverso modelli di machine learning. Inizialmente verrà presentata una panoramica introduttiva sui DBMS (Database Management Systems) e sul linguaggio SQL (Structured Query Language), per avere delle solide basi per comprendere l'SQL injection. Dopodiché, dopo una breve descrizione dei concetti fondamentali, viene analizzata la tecnica di SQL injection, illustrando come possa essere sfruttata attraverso un esempio di web application vulnerabile. Verranno forniti alcuni suggerimenti pratici su come poterli prevenire, discutendo le migliori pratiche di progettazione volte a creare applicazioni web sicure e resistenti. Il tutto ha lo scopo di poter concretizzare le metodologie e le tecniche descritte nel paper di riferimento, che tratta la costruzione di modelli di machine learning progettati per identificare i tentativi di SQL injection.",
  bibtex: `@thesis{apostol2024sqli,
  title       = {Machine Learning per la Prevenzione degli Attacchi di SQL Injection},
  author      = {Apostol, Cristian},
  type        = {Bachelor's thesis},
  institution = {Sapienza University of Rome},
  location    = {Rome},
  year        = {2024},
  pagetotal   = {60},
  url         = {https://cristianapost0l.github.io/publications/sqli-ml-thesis/}
}`,
};

export interface Project {
  id: string;
  title: string;
  summary: string;
  status: "Completed" | "In progress";
  tags: string[];
  links: { label: string; href: string }[];
  image?: ImageMetadata;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    id: "sqli-ml-defense",
    title: "SQLi ML defense",
    summary:
      "A web application that is open to in-band SQL injection (tautologies, end-of-line comments, piggybacked queries), with a machine learning detector that reads each query and blocks injection attempts in real time.",
    status: "Completed",
    tags: ["Machine learning", "SQL injection", "Security"],
    links: [
      { label: "Code", href: "https://github.com/CristianApost0L/SQLi-ML-defense" },
      { label: "Thesis", href: `/publications/${thesis.slug}/` },
    ],
    image: sqli,
    imageAlt: "Screenshot of the SQLi ML defense application",
  },
  {
    id: "dunkzone",
    title: "DunkZone",
    summary:
      "An app for NBA fans: team and player statistics, articles and updates from journalists and team managers, a comment section, user profiles, and a store section that links to the official NBA shop.",
    status: "Completed",
    tags: ["Ruby on Rails", "NBA API"],
    links: [{ label: "Code", href: "https://github.com/dunkz0ne/website" }],
    image: dunkzone,
    imageAlt: "The DunkZone logo",
  },
  {
    id: "oscilloscope",
    title: "Oscilloscope with ATmega 2560",
    summary:
      "A guide to building an oscilloscope on an ATmega 2560 microcontroller, with the sampled signal plotted on the computer through gnuplot.",
    status: "Completed",
    tags: ["Embedded", "C", "ATmega 2560"],
    links: [{ label: "Code", href: "https://github.com/CristianApost0L/Oscilloscope-with-ATmega-2560" }],
    image: oscilloscope,
    imageAlt: "A waveform plotted by the ATmega 2560 oscilloscope",
  },
  {
    id: "hexmasterai",
    title: "HexMasterAI",
    summary: "An AI player for the board game Hex. Coming soon.",
    status: "In progress",
    tags: ["Game AI"],
    links: [],
  },
];

/** Places for the CV globe, newest first. */
export const stops = [
  {
    title: "Visiting student, master's thesis",
    org: "Institute for Intelligent Networked Systems (INSI), Northeastern University",
    kind: "Research",
    place: "Boston, United States",
    lat: 42.3398,
    lon: -71.0892,
    from: "2026-09",
    to: "2026-12",
    text: "Research period abroad for my master's thesis in Computer Science at INSI, Northeastern University's institute for AI-driven wireless networks, as a visiting student from Sapienza University of Rome.",
  },
  {
    title: "Master's degree in Computer Science",
    org: "Sapienza University of Rome",
    kind: "Education",
    place: "Rome, Italy",
    lat: 41.9028,
    lon: 12.5145,
    from: "2024",
    to: "now",
    text: "Studying advanced topics in machine learning and cybersecurity.",
  },
  {
    title: "Bachelor's degree in Engineering in Computer Science",
    org: "Sapienza University of Rome",
    kind: "Education",
    place: "Rome, Italy",
    lat: 41.9028,
    lon: 12.5145,
    from: "2024",
    when: "Graduated 2024",
    text: "Thesis: machine learning for the prevention of SQL injection attacks.",
  },
  {
    title: "Supervisor and tutor, FabLab teams",
    org: "Liceo Scientifico Paolo Ruffini",
    kind: "Work",
    place: "Viterbo, Italy",
    lat: 42.4207,
    lon: 12.1077,
    from: "2018",
    to: "2020",
    text: "Developed and maintained the school's web platform for student tutoring requests: database, debugging, and a redesign of the interface. Tutored students in several subjects and helped organize open days.",
  },
];

export const skills = [
  { name: "Languages", items: ["C", "C++", "Java", "Python", "SQL", "JavaScript", "Ruby"] },
  { name: "Areas", items: ["Machine learning", "Deep learning", "Cybersecurity", "Algorithms", "Cryptography"] },
];

export const spoken = [
  { name: "Italian", level: "Native" },
  { name: "English", level: "Modest" },
];
