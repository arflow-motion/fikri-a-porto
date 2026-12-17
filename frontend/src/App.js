import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Lenis from "lenis";
import "@/App.css";

const projects = [
  {
    id: "01",
    title: "TaskApp",
    category: "SaaS Animation",
    description: "Video promosi SaaS untuk TaskApp.",
    role: "Motion Design / UI Animation",
    software: "After Effects · Figma",
    tone: "sand",
    size: "portrait",
    ratio: "9x16",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/7f0d0fba07f9024d_Taskapp.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/696726669165048c_Taskapp%20no%20sound%20design.00_00_50_44.Still001.jpg",
  },
  {
    id: "02",
    title: "Notion",
    category: "SAAS ANIMATION",
    note: "Personal concept project — not affiliated with, commissioned or endorsed by Notion.",
    description:
      "Proyek konsep personal yang dibuat secara independen. Tidak berafiliasi, ditugaskan, disponsori, atau terhubung secara resmi dengan Notion.",
    role: "Motion Design",
    software: "After Effects",
    tone: "ink",
    size: "landscape",
    ratio: "16x9",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/30445593c79a0c78_Notion.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/b11b9b93d842a976_Notion%20no%20sound%20design.00_00_10_33.Still001.jpg",
  },
  {
    id: "03",
    title: "Plannr.ai",
    category: "INDEPENDENT REMAKE · FICTIONAL BRAND",
    note: "Personal remake / concept project",
    description:
      "Proyek remake/konsep personal yang dibuat secara independen. Bukan proyek resmi, tidak ditugaskan oleh, dan tidak berafiliasi dengan Plannr.ai.",
    role: "Product Animation",
    software: "After Effects · Figma",
    tone: "acid",
    size: "feature",
    ratio: "16x9",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/94471a1da20bc0c0_Plannr.AI.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/bfb4841be250affb_Plannr.AI%20no%20sound%20design.00_00_30_57.Still001.jpg",
  },
  {
    id: "04",
    title: "Trading Brand Ads",
    category: "TRADING BRAND ADS",
    description: "Iklan video vertikal untuk brand trading.",
    role: "Motion Graphics / Meta Ads",
    software: "After Effects · Premiere Pro",
    tone: "red",
    size: "portrait",
    ratio: "9x16",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/2f00ae106f8b5021_Luxa%20ai%203.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/80a8dc80bf50b2ce_Luxa%20ai%203%20no%20sound%20design.00_00_01_13.Still001.jpg",
  },
  {
    id: "05",
    title: "Dawning Light",
    category: "ABSTRACT MOTION",
    description:
      "An abstract motion study exploring light, form, and fluid movement through visual storytelling.",
    role: "Personal Experiment",
    software: "After Effects",
    tone: "violet",
    size: "feature-alt",
    study: true,
    ratio: "16x9",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/2e6ba245ef7f71d5_First%20Project_Main%20Animation.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/b3324a85525cbcc9_Showreel%20no%20sound%20design.00_00_01_59.Still001.jpg",
  },
  {
    id: "06",
    title: "Talking Head / 001",
    category: "PERSONAL INSTAGRAM CONTENT",
    description: "Konten talking head vertikal untuk Instagram pribadi.",
    role: "Editing / Motion Graphics",
    software: "Premiere Pro · After Effects",
    tone: "blue",
    size: "portrait-end",
    ratio: "9x16",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/47b78e8567b709e8_Apa%20itu%20Expression%20%28untuk%20Tiktok%29.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/1cd09cdec2397f41_Apa%20itu%20Expression%20%28untuk%20Tiktok%29.00_00_03_03.Still001.jpg",
  },
  {
    id: "07",
    title: "Trading Brand Ads / 02",
    category: "PROPFIRM ADS",
    description: "Iklan video landscape untuk brand prop firm.",
    role: "Motion Graphics / Ads",
    software: "After Effects · Premiere Pro",
    tone: "red",
    size: "landscape",
    ratio: "16x9",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/19ff2995b2fdcd22_ThinkCapital%205.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/bac2b00b71ca0148_ThinkCapital%205%20no%20sound%20design.00_00_09_53.Still001.jpg",
  },
];

const logoExperiments = [
  {
    id: "001",
    title: "FC Barcelona",
    category: "FC BARCELONA LOGO ANIMATION",
    description:
      "A personal motion experiment exploring logo animation through dynamic movement, smooth transitions, and visual storytelling.",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/c9f2b2f5758740d9_content.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/f27a0e7454fc1caa_content.00_00_21_06.Still001.jpg",
  },
  {
    id: "002",
    title: "Manchester City",
    category: "MANCHESTER CITY LOGO ANIMATION",
    description:
      "A personal motion experiment exploring football club identity through dynamic movement, smooth transitions, and expressive visual storytelling.",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/4a04b0f65f6130ba_Content%20Manchester%20City.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/319720be0b978a31_Content%20Manchester%20City.00_00_20_17.Still001.jpg",
  },
  {
    id: "003",
    title: "Paris Saint-Germain",
    category: "PSG LOGO ANIMATION",
    description:
      "A personal motion experiment exploring football club identity through dynamic movement, smooth transitions, and expressive visual storytelling.",
    video:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/7f22ac8a3397f85d_PSG%20Motion.mp4",
    poster:
      "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/7754e71d5591e624_PSG%20Motion.00_00_20_08.Still001.jpg",
  },
];

const studyProjects = projects.filter((project) => project.study);

const channel = {
  name: "Mellows HD",
  niche: "Minecraft",
  since: "2022",
  subscribers: "16,800+",
};

const channelVideos = [
  {
    id: "001",
    title: "100 Hari di Minecraft Fear Nightfall",
    views: "216K+ VIEWS",
    url: "https://youtu.be/hITmjMR0Oss?si=AUQlMR7KOByrXn_O",
  },
  {
    id: "002",
    title: "100 Hari di Minecraft Distant Horizon",
    views: "133K+ VIEWS",
    url: "https://youtu.be/yz92HCbgNeI?si=2dVEg8rWtTAL49fi",
  },
  {
    id: "003",
    title: "100 Hari di Minecraft Hardcore Zombie Apocalypse",
    views: "84K+ VIEWS",
    url: "https://youtu.be/hF4H4Me3tNU?si=S4RR5gKs2r2SGOQV",
  },
];

const youtubeId = (url) =>
  url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];

function YouTubeEmbed({ url, title, testId }) {
  const id = youtubeId(url);
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(
    `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
  );
  const fallback = () =>
    setThumb(`https://img.youtube.com/vi/${id}/hqdefault.jpg`);
  const onLoad = (e) => {
    if (e.currentTarget.naturalWidth <= 120) fallback();
  };
  return (
    <div className="showreel yt-embed" data-testid={`${testId}-player`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          data-testid={`${testId}-iframe`}
        />
      ) : (
        <button
          className="showreel-play"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          data-testid={`${testId}-play-button`}
        >
          <img
            src={thumb}
            alt={title}
            loading="lazy"
            onError={fallback}
            onLoad={onLoad}
            data-testid={`${testId}-thumbnail`}
          />
          <span className="showreel-play-icon">
            <span>▶</span>
          </span>
        </button>
      )}
    </div>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={reveal}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionMarker({ number, children }) {
  return (
    <div className="section-marker" data-testid={`section-marker-${number}`}>
      <span>{number}</span>
      <span>{children}</span>
      <motion.span
        className="marker-line"
        initial={{ scaleX: 0.2 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

function PlaceholderFrame({ label, tone, play = false, testIdSuffix = "" }) {
  const [playing, setPlaying] = useState(false);
  const mediaId = `media-placeholder-${label.toLowerCase().replaceAll(" ", "-")}${testIdSuffix ? `-${testIdSuffix}` : ""}`;
  return (
    <div
      className={`placeholder-frame tone-${tone} ${playing ? "is-playing" : ""}`}
      data-testid={mediaId}
    >
      <div className="frame-grid" />
      <div className="frame-index">MEDIA</div>
      <div className="frame-label">
        {playing ? "PREVIEW READY — REPLACE WITH VIDEO" : label}
      </div>
      {play && (
        <button
          className="play-button"
          data-testid={`play-${label.toLowerCase().replaceAll(" ", "-")}${testIdSuffix ? `-${testIdSuffix}` : ""}`}
          onClick={() => setPlaying(!playing)}
          aria-label={`Play ${label}`}
        >
          <span>{playing ? "Ⅱ" : "▶"}</span>
        </button>
      )}
    </div>
  );
}

const SHOWREEL = {
  video:
    "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/c4adf1d5fd5049ec_Showreel%202026.mp4",
  poster:
    "https://customer-assets-v7afamib.emergentagent.net/job_fikri-reel--6k8txgqs/artifacts/6a8a2190175bd085_Showreel%20no%20sound%20design.00_01_03_11.Still001.jpg",
};

function VideoPlayer({ video, poster, alt, label, testId, className = "" }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    setStarted(true);
    videoRef.current?.play();
  };
  return (
    <div className={`showreel ${className}`} data-testid={`${testId}-player`}>
      <video
        ref={videoRef}
        src={video}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        onEnded={() => setStarted(false)}
        data-testid={`${testId}-video`}
      />
      {!started && (
        <button
          className="showreel-play"
          onClick={start}
          aria-label={`Play ${alt}`}
          data-testid={`${testId}-play-button`}
        >
          <img src={poster} alt={alt} loading="lazy" />
          <span className="showreel-play-icon">
            <span>▶</span>
          </span>
          <span className="showreel-play-label">{label}</span>
        </button>
      )}
    </div>
  );
}

function Showreel() {
  return (
    <VideoPlayer
      video={SHOWREEL.video}
      poster={SHOWREEL.poster}
      alt="Showreel 2026 — Fikri Arif Rachman"
      label="PLAY SHOWREEL"
      testId="showreel"
    />
  );
}

const CONTACT = {
  cta: "https://wa.me/6289660481186?text=Halo%20Fikri%2C%20saya%20tertarik%20untuk%20bekerja%20sama%20dengan%20Anda.",
  links: [
    {
      label: "WHATSAPP",
      display: "0896 6048 1186",
      href: "https://wa.me/6289660481186",
    },
    {
      label: "INSTAGRAM",
      display: "@arflow_co",
      href: "https://www.instagram.com/arflow_co",
    },
    {
      label: "TIKTOK",
      display: "@arflow_co",
      href: "https://www.tiktok.com/@arflow_co",
    },
    {
      label: "EMAIL",
      display: "rachmanfikriarif@gmail.com",
      href: "mailto:rachmanfikriarif@gmail.com",
    },
  ],
};

const testimonial = {
  quote:
    "Fikri handled my job professionally and well, broke down every task section by section, and made sure we were on the same page all through. He is good.",
  client: "Christopher Onyekachi",
  project: "TaskApp – SaaS Promotional Video",
  rating: "5.0",
};

function Testimonial() {
  return (
    <section
      className="testimonial section-pad"
      data-testid="testimonials-section"
    >
      <SectionMarker number="06">CLIENT TESTIMONIALS</SectionMarker>
      <div className="testimonial-grid">
        <Reveal>
          <div className="testimonial-meta">
            <h2>
              Client
              <br />
              <em>Testimonials.</em>
            </h2>
            <span
              className="testimonial-tag"
              data-testid="testimonial-project-label"
            >
              TaskApp Project
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <figure
            className="testimonial-card"
            data-testid="testimonial-featured"
          >
            <div
              className="testimonial-rating"
              data-testid="testimonial-rating"
              aria-label={`Rating ${testimonial.rating} out of 5`}
            >
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <strong>{testimonial.rating}</strong>
              <span>/ 5.0</span>
            </div>
            <blockquote data-testid="testimonial-quote">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              {testimonial.quote}
            </blockquote>
            <figcaption>
              <strong data-testid="testimonial-client">
                {testimonial.client}
              </strong>
              <span data-testid="testimonial-project">
                {testimonial.project}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  const heroRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const move = (event) => {
      hero.style.setProperty(
        "--mouse-x",
        `${(event.clientX / window.innerWidth - 0.5) * 18}px`,
      );
      hero.style.setProperty(
        "--mouse-y",
        `${(event.clientY / window.innerHeight - 0.5) * 12}px`,
      );
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <main className="portfolio">
      <header className="site-nav" data-testid="site-navigation">
        <a href="#top" className="wordmark" data-testid="brand-link">
          FIKRI ARIF RACHMAN
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#work" data-testid="nav-work-link">
            WORK
          </a>
          <a href="#about" data-testid="nav-about-link">
            ABOUT
          </a>
          <a href="#contact" data-testid="nav-contact-link">
            CONTACT
          </a>
        </nav>
        <span className="nav-status" data-testid="availability-status">
          <b /> AVAILABLE FOR SELECTED WORK
        </span>
      </header>

      <section
        className="hero"
        id="top"
        ref={heroRef}
        data-testid="hero-section"
      >
        <div className="hero-meta">
          <span>BASED IN INDONESIA</span>
          <span>© 2026 / MOTION DESIGN</span>
        </div>
        <div className="hero-title">
          <div className="mask">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.05,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              FIKRI
            </motion.h1>
          </div>
          <div className="mask">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.05,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              ARIF
              <span className="hero-surname">
                RACHMAN<span className="accent-dot">.</span>
              </span>
            </motion.h1>
          </div>
        </div>
        <div className="hero-lede">
          <motion.div
            className="hero-side-note"
            data-testid="hero-side-note"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <span>01 —</span>
            <p>
              Saya menciptakan visual dan animasi untuk membantu brand, produk,
              dan ide tampil lebih menarik melalui motion.
            </p>
          </motion.div>
        </div>
        <div
          className="hero-reel"
          style={{
            transform: "translate3d(var(--mouse-x), var(--mouse-y), 0)",
          }}
        >
          <Showreel />
        </div>
        <div className="hero-bottom">
          <span>SELECTED MOTION WORKS — 2026</span>
          <span className="scroll-cue">
            SCROLL TO EXPLORE <b>↓</b>
          </span>
        </div>
      </section>

      <div className="marquee" aria-label="Motion design services">
        <div>
          STORY / RHYTHM / FORM / MOTION / STORY / RHYTHM / FORM / MOTION
          /&nbsp;
        </div>
      </div>

      <section
        className="intro section-pad"
        id="about"
        data-testid="introduction-section"
      >
        <SectionMarker number="01">PERKENALAN</SectionMarker>
        <div className="intro-grid">
          <Reveal>
            <h2>
              Merancang visual.
              <br />
              <em>Menghidupkan ide.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="intro-copy">
              <p>
                Saya adalah Motion Designer yang mengolah motion graphics, SaaS
                product animation, UI animation, dan promotional video menjadi
                visual yang punya ritme, karakter, dan tujuan.
              </p>
              <p className="small-copy">
                Berbasis di Indonesia, bekerja secara independen bersama brand,
                produk, dan orang-orang yang ingin menyampaikan sesuatu dengan
                lebih jelas.
              </p>
              <a
                href="#contact"
                className="text-link"
                data-testid="intro-contact-link"
              >
                LET&apos;S MAKE SOMETHING <span>↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="work section-pad dark-section"
        id="work"
        data-testid="selected-work-section"
      >
        <SectionMarker number="02">KARYA PILIHAN</SectionMarker>
        <div className="section-heading">
          <Reveal>
            <h2>
              Selected
              <br />
              <em>Works.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>Motion design untuk produk SaaS, brand, dan konten digital.</p>
          </Reveal>
        </div>
        <div className="project-grid">
          {projects
            .filter((project) => !project.study)
            .map((project, index) => (
              <Reveal
                key={project.id}
                className={`project project-${project.size} ${project.ratio ? `ratio-${project.ratio}` : ""}`}
                delay={index * 0.05}
              >
                {project.video ? (
                  <VideoPlayer
                    video={project.video}
                    poster={project.poster}
                    alt={`${project.title} — ${project.category}`}
                    label="PLAY VIDEO"
                    testId={`project-${project.id}`}
                    className="project-player"
                  />
                ) : (
                  <button
                    className="project-visual"
                    data-testid={`project-${project.id}-button`}
                    onClick={() => setSelected(project)}
                  >
                    <PlaceholderFrame
                      label={project.title}
                      tone={project.tone}
                    />
                    <span className="view-project">VIEW PROJECT ↗</span>
                  </button>
                )}
                <div className="project-info">
                  <span className="project-number">{project.id}</span>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                    {project.note && (
                      <small
                        className="project-note"
                        data-testid={`project-${project.id}-note`}
                      >
                        {project.note}
                      </small>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
        </div>
      </section>

      <section
        className="experiments section-pad"
        data-testid="experiments-section"
      >
        <SectionMarker number="03">EKSPERIMEN PERSONAL</SectionMarker>
        <div className="experiment-layout">
          <Reveal>
            <div className="experiment-copy">
              <h2>
                Personal
                <br />
                <em>Motion Studies.</em>
              </h2>
              <p>
                Eksplorasi pribadi untuk menguji bentuk, gerak, dan rasa.
                Termasuk motion untuk logo klub sepak bola — ruang bermain yang
                tidak perlu menjelaskan semuanya.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="logo-grid" data-testid="logo-animation-grid">
          {studyProjects.map((project) => (
            <Reveal key={project.id} className="study-feature">
              {project.video ? (
                <VideoPlayer
                  video={project.video}
                  poster={project.poster}
                  alt={`${project.title} — ${project.category}`}
                  label="PLAY VIDEO"
                  testId={`project-${project.id}`}
                  className="project-player study-player"
                />
              ) : (
                <button
                  className="project-visual ratio-16x9"
                  data-testid={`project-${project.id}-button`}
                  onClick={() => setSelected(project)}
                >
                  <PlaceholderFrame label={project.title} tone={project.tone} />
                  <span className="view-project">VIEW PROJECT ↗</span>
                </button>
              )}
              <div className="logo-info study-info">
                <span className="project-number">{project.id}</span>
                <div>
                  <h3 data-testid={`study-${project.id}-title`}>
                    {project.title}
                  </h3>
                  <p className="study-category">{project.category}</p>
                  <p>{project.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
          {logoExperiments.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <article
                className="logo-card"
                data-testid={`logo-animation-${item.id}`}
              >
                <div className="logo-frame">
                  {item.video ? (
                    <VideoPlayer
                      video={item.video}
                      poster={item.poster}
                      alt={`${item.title} — ${item.category}`}
                      label="PLAY VIDEO"
                      testId={`logo-animation-${item.id}`}
                      className="logo-player"
                    />
                  ) : (
                    <PlaceholderFrame
                      label={`LOGO VIDEO / ${item.id}`}
                      tone="dark"
                      play
                    />
                  )}
                </div>
                <div className="logo-info">
                  <span className="project-number">{item.id}</span>
                  <div>
                    <h3 data-testid={`logo-animation-${item.id}-title`}>
                      {item.title}
                    </h3>
                    {item.category && (
                      <p
                        className="study-category"
                        data-testid={`logo-animation-${item.id}-category`}
                      >
                        {item.category}
                      </p>
                    )}
                    <p data-testid={`logo-animation-${item.id}-description`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="content-section section-pad"
        data-testid="content-creation-section"
      >
        <SectionMarker number="04">CONTENT CREATION</SectionMarker>
        <div className="yt-layout">
          <Reveal>
            <div className="yt-intro">
              <h2>
                Building an
                <br />
                <em>Audience Through Content.</em>
              </h2>
              <p data-testid="channel-description">
                Pengalaman tambahan di luar motion design: mengelola channel
                YouTube Minecraft secara mandiri, mulai dari perencanaan konten
                hingga editing video.
              </p>
              <a
                href="#contact"
                data-testid="channel-link"
                className="text-link"
              >
                VIEW CHANNEL ↗
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="yt-stats" data-testid="channel-stats">
              <div>
                <dt>CHANNEL</dt>
                <dd className="channel-name">{channel.name}</dd>
              </div>
              <div>
                <dt>KONTEN</dt>
                <dd>{channel.niche}</dd>
              </div>
              <div>
                <dt>AKTIF SEJAK</dt>
                <dd>{channel.since}</dd>
              </div>
              <div>
                <dt>SUBSCRIBERS</dt>
                <dd data-testid="subscriber-count">{channel.subscribers}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <div className="yt-grid" data-testid="youtube-video-grid">
          {channelVideos.map((video, index) => (
            <Reveal key={video.id} delay={index * 0.08}>
              <article
                className="youtube-card"
                data-testid={`youtube-video-${video.id}`}
              >
                <YouTubeEmbed
                  url={video.url}
                  title={video.title}
                  testId={`youtube-video-${video.id}`}
                />
                <div>
                  <strong data-testid={`youtube-video-${video.id}-title`}>
                    {video.title}
                  </strong>
                  <span data-testid={`youtube-video-${video.id}-views`}>
                    {video.views}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about section-pad" data-testid="about-section">
        <SectionMarker number="05">ABOUT</SectionMarker>
        <div className="about-grid">
          <Reveal>
            <h2>
              A little
              <br />
              <em>about me.</em>
            </h2>
            <div
              className="about-intro-text"
              data-testid="about-editable-introduction"
            >
              <p>
                Hai, saya Fikri Arif Rachman, motion designer berbasis di
                Indonesia.
              </p>
              <p>
                Saya berspesialisasi dalam SaaS explainer videos, UI animation,
                dan brand motion, menciptakan visual yang membantu menyampaikan
                ide dan produk kompleks menjadi lebih sederhana, menarik, dan
                mudah dipahami.
              </p>
              <p>
                Berawal dari video editing, saya terus mengembangkan kemampuan
                di bidang motion design, khususnya menggunakan Adobe After
                Effects untuk mengeksplorasi animasi, visual storytelling, dan
                detail gerakan yang lebih polished.
              </p>
              <p>
                Di luar pekerjaan, saya senang mengeksplorasi dunia kreatif,
                membuat konten YouTube, dan bereksperimen dengan berbagai ide
                visual baru.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <figure
              className="portrait-placeholder"
              data-testid="portrait-placeholder"
            >
              <div className="portrait-frame has-photo">
                <img
                  src="/portrait-fikri.jpeg"
                  alt="Fikri Arif Rachman"
                  loading="lazy"
                  data-testid="portrait-photo"
                />
              </div>
              <figcaption>FIKRI ARIF RACHMAN — MOTION DESIGNER</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="about-copy">
              <p>
                Motion Designer freelance dan content creator dengan
                ketertarikan pada visual yang terarah, detail yang terasa, dan
                ide yang bergerak dengan alasan.
              </p>
              <div className="software-list" data-testid="software-list">
                {[
                  "ADOBE AFTER EFFECTS",
                  "ADOBE PREMIERE PRO",
                  "FIGMA",
                  "ADOBE ILLUSTRATOR",
                  "ADOBE PHOTOSHOP",
                ].map((item, index) => (
                  <span key={item}>
                    <i>{index + 1} —</i>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonial />

      <section
        className="contact dark-section"
        id="contact"
        data-testid="contact-section"
      >
        <div className="contact-inner">
          <SectionMarker number="07">CONTACT</SectionMarker>
          <Reveal>
            <h2>
              Have a project
              <br />
              <em>in mind?</em>
            </h2>
          </Reveal>
          <div className="contact-footer">
            <p>
              Terbuka untuk proyek baru, kolaborasi kreatif, dan kesempatan
              bekerja sama.
            </p>
            <a
              href={CONTACT.cta}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-cta"
              data-testid="contact-cta"
            >
              MARI BEKERJA SAMA <span>↗</span>
            </a>
            <ul className="contact-details" data-testid="contact-details">
              {CONTACT.links.map((link) => (
                <li key={link.label}>
                  <span>{link.label}</span>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    data-testid={`${link.label.toLowerCase()}-link`}
                  >
                    {link.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <footer>
          <span>FIKRI ARIF RACHMAN</span>
          <span>DESIGNED WITH INTENTION / 2026</span>
          <a
            href="#top"
            data-testid="back-to-top-link"
            onClick={(event) => {
              event.preventDefault();
              lenisRef.current?.scrollTo(0, { immediate: true });
            }}
          >
            BACK TO TOP ↑
          </a>
        </footer>
      </section>

      {selected && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          data-testid="project-detail-modal"
        >
          <div className="modal-inner">
            <button
              className="modal-close"
              data-testid="close-project-modal"
              onClick={() => setSelected(null)}
            >
              CLOSE ×
            </button>
            <div className="modal-media">
              <PlaceholderFrame
                label={selected.title}
                tone={selected.tone}
                play
                testIdSuffix="modal"
              />
            </div>
            <div className="modal-meta">
              <span>
                {selected.id} / {selected.category}
              </span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <dl>
                <div>
                  <dt>ROLE</dt>
                  <dd>{selected.role}</dd>
                </div>
                <div>
                  <dt>SOFTWARE</dt>
                  <dd>{selected.software}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
