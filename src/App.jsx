import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  FileText,
  ExternalLink,
  Phone,
  MessageCircle,
  Cpu,
  Factory,
  Database,
  Wrench,
  Car,
  Plane,
  Mic,
  BookOpen,
  Utensils,
  Newspaper,
  PenLine,
  ShoppingBag,
  Sparkles,
  Camera,
  Globe2,
} from "lucide-react";

const professionalProjects = [
  {
    title: "Solar Car Aerodynamic Development",
    category: "Mechanical Design / CFD",
    description:
      "Aerodynamic and manufacturing-focused development work for a race-ready solar vehicle, combining first-principles reasoning, CAD/CFD decisions, and practical manufacturability constraints.",
    tags: ["CAD", "CFD", "Manufacturing", "Trade-offs"],
  },
  {
    title: "Materials Data & Process Automation",
    category: "Materials Engineering / Python",
    description:
      "Digital tools and analytical workflows for industrial furnace research, material/process data handling, and engineering decision support.",
    tags: ["Python", "Data Analysis", "Automation", "Materials"],
  },
  {
    title: "TEM Image Stitching with Neural Matching",
    category: "Computer Vision / Research",
    description:
      "Automatic stitching workflow for conventional TEM micrographs using metadata, feature matching, and neural network-based image correspondence methods.",
    tags: ["Computer Vision", "TEM", "GlueStick", "Research"],
  },
  {
    title: "Fe–Mn–C–Al Alloy Modeling",
    category: "Materials Simulation",
    description:
      "Thermodynamic and atomistic reasoning for short-range ordering, stacking fault energy, carbon diffusion, and strengthening mechanisms in high-Mn steels.",
    tags: ["CALPHAD", "LAMMPS", "SFE", "Steel"],
  },
];

const skills = [
  "Materials Engineering",
  "Mechanical Design",
  "CAD / CFD",
  "Python Automation",
  "Data Analysis",
  "Computer Vision",
  "Thermo-Calc / CALPHAD",
  "Abaqus",
  "Research Writing",
  "Technical Project Engineering",
];

const experience = [
  {
    role: "M.Sc. Materials Engineering",
    place: "RWTH Aachen University",
    detail:
      "Focused on sustainable processes, materials recycling, simulation, and applied engineering research.",
  },
  {
    role: "Technical Project Engineering Background",
    place: "Mechanical / Process / Design Projects",
    detail:
      "Experience across mechanical systems, design optimization, automation workflows, manufacturing constraints, and cross-functional engineering tasks.",
  },
  {
    role: "Research & HiWi Work",
    place: "RWTH Aachen Research Environment",
    detail:
      "Developing analytical tools and workflows for materials, industrial furnace research, and data-driven process understanding.",
  },
];

const travelTimeline = [
  {
    year: "2023",
    place: "Germany",
    note: "Aachen became the base for study, work, and reinvention.",
    x: 49,
    y: 34,
  },
  {
    year: "2024",
    place: "Australia",
    note: "A strange food memory: crocodile rogan josh. Not great, unforgettable.",
    x: 82,
    y: 72,
  },
  {
    year: "2025",
    place: "France",
    note: "Fast travel, museums, and the kind of days that become stories.",
    x: 46,
    y: 36,
  },
  {
    year: "Next",
    place: "Japan / Korea",
    note: "Ramen, design culture, food streets, and urban rituals.",
    x: 76,
    y: 40,
  },
];

const drivenCars = [
  "Maruti / Indian city cars",
  "German rental cars",
  "Long-drive machines with friends",
  "Dream garage: Porsche 911, Defender, Miata, old Mercedes",
];

const books = [
  {
    title: "Book to add",
    lesson: "Add one sharp lesson from every book, not a long summary.",
    rating: "Mind 4/5 · Style 3/5 · Recommend 4/5",
  },
  {
    title: "Mythology notes",
    lesson:
      "Characters become more interesting when you study their motives, flaws, and consequences.",
    rating: "Depth 5/5 · Drama 5/5 · Re-read 4/5",
  },
  {
    title: "Politics / History",
    lesson: "Views should evolve with evidence, not with noise.",
    rating: "Clarity 4/5 · Relevance 5/5 · Debate 5/5",
  },
];

const music = [
  "Spotify playlist",
  "Top artists",
  "Songs I sing",
  "Jam sessions",
  "Performance photos",
];

const dailyUpdates = [
  {
    type: "Photo",
    title: "Edited photo of the day",
    text: "Drop one edited image here every day with a short caption.",
  },
  {
    type: "KTTT",
    title: "Kanouj's Terribly Tiny Tales",
    text: "Tiny stories, observations, jokes, sharp thoughts, and strange memories.",
  },
  {
    type: "Opinion",
    title: "What I am thinking about",
    text: "A place for events, characters, videos, mythology, politics, and ideas worth revisiting.",
  },
];

const brandIdeas = [
  {
    icon: Utensils,
    title: "Ramen dream",
    text: "A future Kolkata café idea built around warm bowls, late-night conversations, and food that feels like a small ritual.",
  },
  {
    icon: PenLine,
    title: "KTTT",
    text: "Kanouj's Terribly Tiny Tales: short posts, poetic observations, chaotic thoughts, and personal micro-stories.",
  },
  {
    icon: ShoppingBag,
    title: "Merchandise",
    text: "Future drops: stickers, prints, notebooks, tees, photography posters, and mythology-inspired objects.",
  },
];

function SectionTitle({ eyebrow, title, text, dark = false }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? "text-slate-50" : "text-slate-950"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 text-base leading-7 ${
            dark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

function IconCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

function GlobalHeader() {
  const [isLightSection, setIsLightSection] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateHeaderTheme = () => {
      const probeY = 80;
      const lightSectionIds = ["professional"];

      const activeSection = [...document.querySelectorAll("section")].find(
        (section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= probeY && rect.bottom >= probeY;
        }
      );

      setIsLightSection(lightSectionIds.includes(activeSection?.id));
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderTheme);
        ticking = true;
      }
    };

    updateHeaderTheme();
    window.addEventListener("scroll", onScrollOrResize);
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const assetTheme = isLightSection
    ? "brightness-0 opacity-95"
    : "brightness-0 invert opacity-95";

  const contactTheme = isLightSection
    ? "border-black/35 bg-white/70 text-black shadow-black/10 hover:bg-black hover:text-white"
    : "border-white/45 bg-black/35 text-white shadow-black/40 hover:bg-white hover:text-black";

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[clamp(5rem,10vw,9rem)]">
      {/* Signature — top-left */}
      <a
        href="#home"
        aria-label="Home"
        className="pointer-events-auto absolute left-[clamp(0.75rem,3vw,1.5rem)] top-[clamp(0.25rem,1.2vw,0.5rem)] group"
      >
        <img
          src="/hero-sign.png"
          alt="Kanouj signature"
          className={`h-[clamp(3.8rem,8vw,7.5rem)] w-auto object-contain drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] transition duration-500 ease-out group-hover:scale-[1.04] ${assetTheme}`}
        />
      </a>

      {/* Contact — top-center */}
      <a
        href="#contact"
        className={`pointer-events-auto absolute left-1/2 top-[clamp(1rem,2.5vw,2rem)] -translate-x-1/2 rounded-full border px-[clamp(1rem,2vw,1.75rem)] py-[clamp(0.45rem,1vw,0.75rem)] text-[clamp(0.62rem,1vw,0.75rem)] font-semibold uppercase tracking-[0.22em] shadow-lg backdrop-blur-md transition duration-500 ease-out ${contactTheme}`}
      >
        Contact
      </a>

      {/* Logo — top-right */}
      <a
        href="#home"
        aria-label="KGT logo"
        className="pointer-events-auto absolute right-[clamp(0.5rem,2vw,1rem)] top-[clamp(0.25rem,1.2vw,0.5rem)] group"
      >
        <img
          src="/hero-logo.png"
          alt="KGT logo"
          className={`h-[clamp(3.8rem,8vw,7.5rem)] w-[clamp(3.8rem,8vw,7.5rem)] object-contain drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] transition duration-500 ease-out group-hover:scale-[1.04] ${assetTheme}`}
        />
      </a>
    </header>
  );
}

function FloatingButtons() {
  return (
    <>
      <a
        href="#home"
        aria-label="Go to top"
        className="fixed left-4 top-1/2 z-[999] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/80 text-xl font-black text-white shadow-2xl backdrop-blur transition hover:scale-110 hover:bg-[#b8c4b4] hover:text-black"
      >
        ↑
      </a>

      <a
        href="#contact"
        aria-label="Go to bottom"
        className="fixed right-4 top-1/2 z-[999] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/80 text-xl font-black text-white shadow-2xl backdrop-blur transition hover:scale-110 hover:bg-[#b8c4b4] hover:text-black"
      >
        ↓
      </a>
    </>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]"
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div className="absolute h-36 w-36 animate-spin rounded-[2rem] border-2 border-white/80 border-t-transparent shadow-[0_0_30px_rgba(255,255,255,0.25)]" />
        <div className="absolute h-28 w-28 animate-[spin_2.8s_linear_infinite_reverse] rounded-[1.6rem] border border-[#b8c4b4]/70 border-b-transparent" />
        <img
          src="/hero-logo.png"
          alt="KGT logo"
          className="relative h-24 w-24 rounded-2xl object-contain shadow-2xl"
        />
      </div>
      <p className="absolute bottom-10 text-xs font-bold uppercase tracking-[0.35em] text-white/50">
        Loading Kanouj
      </p>
    </motion.div>
  );
}

function ProfessionalHero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050505]"
    >
      <img
        src="/hero-kanouj.png"
        alt="Kanouj hero cover"
        className="absolute inset-0 h-full w-full object-cover object-[52%_center] sm:object-[52%_center] md:object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

      {/* Functional welcome text + live scroll prompt */}
      <a
        href="#professional"
        aria-label="Scroll to professional section"
        className="absolute bottom-[clamp(1.5rem,4vw,3rem)] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-[clamp(0.75rem,2vw,1.25rem)] text-[#c7d0bf]"
      >
        <span className="max-w-xl text-center text-[clamp(0.95rem,1.3vw,1.125rem)] font-semibold leading-7 tracking-normal text-[#c7d0bf]/95">
          Welcome to my world
        </span>

        <span className="relative h-10 w-6 rounded-full border border-[#c7d0bf]/80">
          <motion.span
            animate={{ y: [6, 18, 6], opacity: [0.25, 1, 0.25] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#c7d0bf]"
          />
        </span>

        <motion.span
          animate={{ y: [0, 5, 0], opacity: [0.35, 1, 0.35] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="-mt-3 text-xl leading-none"
        >
          ˅
        </motion.span>
      </a>
    </section>
  );
}

function ProfessionalSide() {
  return (
    <section
      id="professional"
      className="bg-slate-50 px-6 py-24 text-slate-900"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Professional"
          title="A clean portfolio for recruiters, supervisors, and collaborators"
          text="This is the first layer: precise, technical, easy to scan, and suitable for job applications. The deeper personal layer comes later on the page."
        />

        <div className="grid gap-6 md:grid-cols-3">
          <IconCard
            icon={Factory}
            title="Materials & Processes"
            text="Steel, alloy systems, thermodynamics, microstructure, processing routes, and industrial furnace/process analysis."
          />
          <IconCard
            icon={Wrench}
            title="Design & Manufacturing"
            text="Mechanical design, CAD/CFD thinking, manufacturability, process constraints, and engineering trade-off analysis."
          />
          <IconCard
            icon={Database}
            title="Automation & Data"
            text="Python tools, data pipelines, image analysis, scientific workflows, and research-focused digital systems."
          />
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {professionalProjects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-slate-500">
                  {project.category}
                </p>
                <ExternalLink
                  className="text-slate-400 transition group-hover:text-slate-950"
                  size={18}
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-950">
                {project.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20">
          <SectionTitle eyebrow="Skills" title="Technical strengths" />
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div id="experience" className="mx-auto mt-20 max-w-5xl space-y-5">
          {experience.map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-950">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {item.place}
                  </p>
                </div>
                <Cpu className="hidden text-slate-400 sm:block" size={22} />
              </div>
              <p className="mt-4 leading-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PersonalWorld() {
  return (
    <section id="personal" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          dark
          eyebrow="Personal world"
          title="The part of the website that feels alive"
          text="Cars, travel, singing, books, food, mythology, politics, photos, brands, stories, and everything that turns a CV into a person."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Car className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">Cars I have driven</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {drivenCars.map((car) => (
                <li key={car}>• {car}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Mic className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">Music & singing</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {music.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <BookOpen className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">Reading shelf</h3>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Books I read, lessons I kept, custom ratings, and whether I would
              suggest them to other people.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <Camera className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">Edited photos</h3>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              A daily visual wall for travel, cars, friends, performances, city
              walks, food, and experiments.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {books.map((book) => (
            <article
              key={book.title}
              className="rounded-[2rem] border border-white/10 bg-black p-6"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Reading note
              </p>
              <h3 className="mt-4 text-2xl font-bold text-white">
                {book.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-400">{book.lesson}</p>
              <p className="mt-5 rounded-full border border-white/10 px-4 py-2 text-xs text-[#b8c4b4]">
                {book.rating}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TravelMap() {
  const [active, setActive] = useState(0);
  const item = travelTimeline[active];

  return (
    <section
      id="travel"
      className="border-y border-white/10 bg-[#050505] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          dark
          eyebrow="Travel archive"
          title="Places I have been, places I want to go"
          text="A living timeline for trips, drives, photos, food memories, and map-based stories."
        />

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0f0c] p-6 shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(132,153,126,0.25),transparent_30%),radial-gradient(circle_at_75%_60%,rgba(234,179,8,0.16),transparent_28%)] opacity-60" />

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                  Equal earth inspired
                </p>
                <h3 className="mt-2 text-3xl font-black uppercase tracking-[-0.05em] text-[#b8c4b4]">
                  World map
                </h3>
              </div>
              <Globe2 className="text-[#b8c4b4]" />
            </div>

            <div className="relative z-10 mt-10 aspect-[16/9] rounded-[1.5rem] border border-white/10 bg-[#f8f5ee] p-4">
              <svg viewBox="0 0 100 56" className="h-full w-full">
                <path
                  d="M10 21 C16 14, 28 11, 38 15 C46 18, 45 25, 38 28 C30 32, 20 31, 13 27 C9 25, 7 23, 10 21Z"
                  fill="#9aac90"
                />
                <path
                  d="M25 31 C31 33, 35 38, 31 44 C27 50, 20 48, 19 40 C18 35, 21 32, 25 31Z"
                  fill="#9aac90"
                />
                <path
                  d="M45 18 C50 12, 63 11, 74 14 C86 17, 91 23, 87 31 C84 39, 70 38, 60 34 C51 31, 41 25, 45 18Z"
                  fill="#9aac90"
                />
                <path
                  d="M49 29 C55 31, 57 39, 53 46 C49 52, 43 49, 42 41 C41 35, 44 31, 49 29Z"
                  fill="#9aac90"
                />
                <path
                  d="M74 35 C79 36, 83 41, 82 47 C78 49, 72 46, 70 41 C69 38, 71 35, 74 35Z"
                  fill="#9aac90"
                />
                <path
                  d="M0 8 C25 1, 75 1, 100 8 M0 28 H100 M0 48 C25 55, 75 55, 100 48"
                  stroke="#d8d6d1"
                  strokeWidth="0.35"
                  fill="none"
                />
                {[18, 34, 50, 66, 82].map((x) => (
                  <path
                    key={x}
                    d={`M${x} 4 C${x - 4} 18, ${x - 4} 38, ${x} 52`}
                    stroke="#d8d6d1"
                    strokeWidth="0.3"
                    fill="none"
                  />
                ))}

                {travelTimeline.map((place, idx) => (
                  <g
                    key={place.place}
                    onClick={() => setActive(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={place.x}
                      cy={place.y}
                      r={idx === active ? 2.1 : 1.4}
                      fill={idx === active ? "#eab308" : "#111827"}
                    />
                    <circle
                      cx={place.x}
                      cy={place.y}
                      r="3.2"
                      fill="transparent"
                      stroke={idx === active ? "#eab308" : "transparent"}
                      strokeWidth="0.6"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
              Timeline slider
            </p>
            <input
              type="range"
              min="0"
              max={travelTimeline.length - 1}
              value={active}
              onChange={(e) => setActive(Number(e.target.value))}
              className="mt-6 w-full accent-[#b8c4b4]"
            />

            <div className="mt-8 rounded-2xl bg-black p-6">
              <p className="text-sm font-bold text-[#b8c4b4]">{item.year}</p>
              <h3 className="mt-2 text-4xl font-black tracking-[-0.06em] text-white">
                {item.place}
              </h3>
              <p className="mt-4 leading-7 text-slate-400">{item.note}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-400">
              {travelTimeline.map((place, idx) => (
                <button
                  key={place.place}
                  onClick={() => setActive(idx)}
                  className={`rounded-xl border px-4 py-3 text-left ${
                    idx === active
                      ? "border-[#b8c4b4] bg-[#b8c4b4]/10 text-white"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                  }`}
                >
                  {place.place}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DailyJournal() {
  return (
    <section id="journal" className="bg-[#050505] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          dark
          eyebrow="Daily habit"
          title="Update the site like a living notebook"
          text="The simplest habit: add one photo, one thought, or one tiny story every day. This section is built for that."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {dailyUpdates.map((entry) => (
            <article
              key={entry.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b8c4b4]">
                {entry.type}
              </p>
              <h3 className="mt-4 text-2xl font-bold">{entry.title}</h3>
              <p className="mt-4 leading-7 text-slate-400">{entry.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandSection() {
  return (
    <section
      id="brand"
      className="border-y border-white/10 bg-[#050505] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          dark
          eyebrow="Brand ideas"
          title="Things I want to build"
          text="This can become the public home for your ideas, products, writing, future cafés, visual identity, and small creative experiments."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {brandIdeas.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-[2rem] border border-white/10 bg-black p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b8c4b4] text-black">
                <Icon size={22} />
              </div>
              <h3 className="mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  const [contactChoice, setContactChoice] = useState(null);

  return (
    <section
      id="contact"
      className="scroll-mt-8 bg-[#050505] px-6 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading block — same rhythm as BrandSection / SectionTitle */}
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Contact / Links
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Conversation is human nature
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-400">
            I welcome every thoughtful exchange around engineering, technology,
            design, art, and culture.
          </p>
        </div>

        {/* Main contact card */}
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-[#b8c4b4] p-5 text-black shadow-2xl sm:p-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            {/* Left side */}
            <div className="text-center lg:text-right">
              <p className="text-base leading-8 text-black/70">
                Bring ideas, problems, stories, or sparks. I like conversations
                that move from curiosity to something worth building.
              </p>
            </div>

            {/* Divider */}
            <div className="mx-auto hidden h-36 w-px bg-black/15 lg:block" />

            {/* Right side */}
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                Let’s have a chat.
              </h3>

              {/* Main contact actions */}
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                <button
                  type="button"
                  onClick={() =>
                    setContactChoice(contactChoice === "email" ? null : "email")
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition hover:scale-[1.03] ${
                    contactChoice === "email"
                      ? "bg-black text-white"
                      : "border border-black/25 text-black hover:bg-black hover:text-white"
                  }`}
                >
                  <Mail size={18} />
                  Email
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setContactChoice(contactChoice === "call" ? null : "call")
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition hover:scale-[1.03] ${
                    contactChoice === "call"
                      ? "bg-black text-white"
                      : "border border-black/25 text-black hover:bg-black hover:text-white"
                  }`}
                >
                  <Phone size={18} />
                  Call
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setContactChoice(
                      contactChoice === "whatsapp" ? null : "whatsapp"
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition hover:scale-[1.03] ${
                    contactChoice === "whatsapp"
                      ? "bg-black text-white"
                      : "border border-black/25 text-black hover:bg-black hover:text-white"
                  }`}
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </button>
              </div>

              {/* Contact prompt panel */}
              {contactChoice && (
                <div className="mt-5 rounded-2xl border border-black/10 bg-white/40 p-4">
                  {contactChoice === "email" && (
                    <div>
                      <p className="mb-3 text-sm font-semibold text-black/60">
                        Choose email type
                      </p>

                      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                        <a
                          href="mailto:kanouj.g.t@gmail.com"
                          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                        >
                          Personal
                          <ExternalLink size={16} />
                        </a>

                        <a
                          href="mailto:97kanouj.g.t@gmail.com"
                          className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                        >
                          Professional
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  )}

                  {contactChoice === "call" && (
                    <div>
                      <p className="mb-3 text-sm font-semibold text-black/60">
                        Choose phone number
                      </p>

                      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                        <a
                          href="tel:+491623594686"
                          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                        >
                          Germany
                          <Phone size={16} />
                        </a>

                        <a
                          href="tel:+918585898128"
                          className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                        >
                          India
                          <Phone size={16} />
                        </a>
                      </div>
                    </div>
                  )}

                  {contactChoice === "whatsapp" && (
                    <div>
                      <p className="mb-3 text-sm font-semibold text-black/60">
                        Choose WhatsApp number
                      </p>

                      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                        <a
                          href="https://wa.me/491623594686"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                        >
                          Germany
                          <MessageCircle size={16} />
                        </a>

                        <a
                          href="https://wa.me/918585898128"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                        >
                          India
                          <MessageCircle size={16} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Social links */}
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-black/55">
                Follow me here
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href="https://www.linkedin.com/in/kanouj-guha-thakurta-02986212b/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  LinkedIn
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://www.instagram.com/hello.kanouj.here/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  Instagram
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://github.com/Kanouj"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  GitHub
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://x.com/KanoujGuha"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  X
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://www.facebook.com/kanouj.guhathakurta/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  Facebook
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://discordapp.com/users/328746517013856266"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  Discord
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Location and availability */}
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-black/65">
              <MapPin size={16} />
              Aachen, Germany
            </div>

            <p className="mt-3 text-base leading-7 text-black/70">
              Born in India, based in Germany, and available for worldwide
              technical and creative project collaborations.
            </p>
          </div>
        </div>

        <footer className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Kanouj. Personal brand, professional
          portfolio, living archive.
        </footer>
      </div>
    </section>
  );
}

export default function PersonalPortfolioWebsite() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen scroll-smooth bg-slate-50 text-slate-900">
      {loading && <LoadingScreen />}
      <GlobalHeader />
      <FloatingButtons />
      <ProfessionalHero />
      <ProfessionalSide />
      <PersonalWorld />
      <TravelMap />
      <DailyJournal />
      <BrandSection />

      <section className="bg-[#050505] px-6 pb-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7">
            <Newspaper className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">
              News and ideas I follow
            </h3>
            <p className="mt-4 leading-7 text-slate-400">
              A future section for curated news, videos, political thoughts,
              mythology character studies, and essays you want to publish or
              showcase.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7">
            <Plane className="text-[#b8c4b4]" />
            <h3 className="mt-5 text-2xl font-bold">
              Food, cities, and rituals
            </h3>
            <p className="mt-4 leading-7 text-slate-400">
              Your food preferences, ramen notes, café dreams, city guides,
              travel memories, and things you would recommend to friends.
            </p>
          </div>
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}