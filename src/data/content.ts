// The content of the site: the thesis, the projects, and the CV entries.
import oscilloscope from "../assets/oscilloscope.png";
import sqli from "../assets/sqli.png";
import dunkzone from "../assets/dunkzone.jpg";
import fingerprint from "../assets/fingerprint-matching.png";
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
  /** Course or context, and year: the card's meta line. */
  meta?: string[];
  /** Everyone who worked on it, this site's owner included; a name may link to a profile. */
  authors?: (string | { name: string; href?: string })[];
  /** Shown on the home page. */
  featured?: boolean;
  /** A picture processed by Astro (still images in src/assets). */
  image?: ImageMetadata;
  /** An animation served as is from public/ (animated WebP). */
  media?: { src: string; width: number; height: number };
  imageAlt?: string;
}

const me = "Cristian Apostol";

export const projects: Project[] = [
  {
    id: "latent-soccer",
    title: "Latent Soccer: joint trajectory forecasting",
    summary:
      "A multi-agent model that forecasts 20 joint futures for 22 soccer players and the ball. On matches unseen in training it reduced whole-scene error by 7% compared with MoFlow (CVPR 2025) trained with the same data augmentation; its best future stays within 2.03 m on average over 4.8 s.",
    status: "Completed",
    tags: ["Deep learning", "Multi-agent forecasting", "PyTorch"],
    meta: ["Advanced Machine Learning, Sapienza", "2026"],
    authors: [me, "Amin Soykat"],
    featured: true,
    links: [{ label: "Code", href: "https://github.com/CristianApost0L/Latent-roles-soccer" }],
    media: { src: "/media/latent-soccer-futures.webp", width: 800, height: 562 },
    imageAlt: "Twenty predicted joint futures for 22 soccer players and the ball",
  },
  {
    id: "split-horizon-ppo",
    title: "Split-horizon PPO for 2v2 football",
    summary:
      "Do split reward horizons help PPO in 2v2 football? A controlled ablation with 5 seeds per arm found no evidence that they do: standard PPO won 63% of matches against a scripted opponent, the split version 41%.",
    status: "Completed",
    tags: ["Reinforcement learning", "Multi-agent RL", "PPO"],
    meta: ["Reinforcement Learning, Sapienza", "2026"],
    authors: [me, "Federico Gerardi"],
    featured: true,
    links: [],
    media: { src: "/media/split-horizon-match.webp", width: 800, height: 234 },
    imageAlt: "The same kick-off played by a team trained with one horizon and with split horizons",
  },
  {
    id: "checknets",
    title: "CheckNets: few-shot backdoor detection and repair",
    summary:
      "A framework for finding and removing backdoors in deep neural networks from only a few trusted samples. A variational autoencoder, meta-trained across many tasks to learn what healthy latent representations look like, is specialized to the suspect model: inputs it reconstructs poorly reveal the backdoor, which latent purification then neutralizes at inference time or fine-tuning removes for good.",
    status: "Completed",
    tags: ["AI security", "Backdoor attacks", "Meta-learning", "VAE"],
    meta: ["Data and Network Security, Sapienza", "2025"],
    featured: true,
    links: [],
    media: { src: "/media/checknets.svg", width: 800, height: 448 },
    imageAlt: "A VAE meta-trained on many tasks flags latent vectors it reconstructs poorly, and the suspect model is repaired by latent purification or fine-tuning",
  },
  {
    id: "kubernetes-aws",
    title: "Kubernetes autoscaling on AWS",
    summary:
      "A self-managed Kubernetes cluster on AWS EC2 running a containerized Flask application, scaled by the Horizontal Pod Autoscaler on CPU and memory. Load, stress, endurance and spike tests in JMeter measured how it reacts to CPU-heavy and memory-heavy traffic.",
    status: "Completed",
    tags: ["Cloud computing", "Kubernetes", "AWS", "Docker"],
    meta: ["Cloud Computing, Sapienza", "2025"],
    authors: [me, "Pietro Costanzi Fantini"],
    featured: true,
    links: [],
    media: { src: "/media/kubernetes-hpa.svg", width: 800, height: 448 },
    imageAlt: "JMeter load reaching a Kubernetes cluster on AWS EC2, where the Horizontal Pod Autoscaler adds Flask pods as CPU and memory rise",
  },
  {
    id: "fingerprint-recognition",
    title: "Fingerprint recognition system",
    summary:
      "A minutiae-based fingerprint recognition pipeline: image enhancement, ridge thinning, minutiae and singular-point extraction with false-minutiae removal, then matching for verification and open-set identification, with a desktop demo. Evaluated on the FVC 2002 databases.",
    status: "Completed",
    tags: ["Biometrics", "Computer vision", "Python"],
    meta: ["Biometric Systems, Sapienza", "2025"],
    authors: [me, "Pietro Costanzi Fantini", { name: "Nabster101", href: "https://github.com/Nabster101" }],
    links: [],
    image: fingerprint,
    imageAlt: "Two fingerprints from FVC 2002 with their matched minutiae joined by lines",
  },
  {
    id: "sqli-ml-defense",
    title: "SQLi ML defense",
    summary:
      "A deliberately vulnerable web application paired with a machine learning classifier that flags malicious SQL queries, built for my bachelor's thesis on web application security.",
    status: "Completed",
    tags: ["Web security", "Machine learning", "Flask"],
    meta: ["Bachelor's thesis, Sapienza", "2024"],
    links: [
      { label: "Code", href: "https://github.com/CristianApost0L/SQLi-ML-defense" },
      { label: "Thesis", href: `/publications/${thesis.slug}/` },
    ],
    image: sqli,
    imageAlt: "Illustration of the SQLi ML defense project: a database, a server and a syringe",
  },
  {
    id: "dunkzone",
    title: "DunkZone",
    summary:
      "An app for NBA fans: team and player statistics, articles and updates from journalists and team managers, a comment section, user profiles, and a store section that links to the official NBA shop.",
    status: "Completed",
    tags: ["Ruby on Rails", "SQLite", "NBA API"],
    meta: ["Web application", "2024"],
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
    meta: ["Embedded systems"],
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
    title: "Administrative assistant, International Student Office",
    org: "Sapienza University of Rome",
    kind: "Work",
    place: "Rome, Italy",
    lat: 41.9028,
    lon: 12.5145,
    from: "2025-06",
    to: "2026-12",
    text: "Selected as an administrative assistant for Sapienza's International Student Office.",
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
    text: "Coursework and projects in advanced machine learning, reinforcement learning, biometric systems, cloud computing and cybersecurity.",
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

/** Honors and awards, shown on the home page and the CV. */
export const awards = [
  {
    title: "1st place, FDS Pokémon Battles Prediction 2025",
    org: "Kaggle competition, Foundations of Data Science, Sapienza",
    year: "2025",
    text: "Ranked first with my team in the course's Kaggle competition, using data science and machine learning techniques to predict the winner of Pokémon battles.",
    href: "https://www.kaggle.com/competitions/fds-pokemon-battles-prediction-2025",
  },
];

/** Research and engineering areas, shown on the home page and the CV. */
export const areas = ["Reinforcement learning", "Deep learning", "Multi-agent systems", "Cybersecurity", "Biometrics", "Cloud computing"];

export const skills = [
  { name: "Areas", items: areas },
  { name: "Languages", items: ["C", "C++", "Python", "Java", "SQL", "Ruby"] },
  { name: "Machine learning", items: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "NumPy", "Pandas"] },
  { name: "Backend and data", items: ["Ruby on Rails", "Flask", "PostgreSQL", "MySQL"] },
  { name: "DevOps and cloud", items: ["Linux", "Bash", "Docker", "Kubernetes", "AWS", "Git", "GitHub Actions"] },
];

export const spoken = [
  { name: "Italian", level: "Native" },
  { name: "English", level: "Modest" },
];
