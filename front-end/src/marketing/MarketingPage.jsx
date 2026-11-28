"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Heart,
  ScanFace,
  ShieldCheck,
  Users,
  Check,
  MoveUpRight,
  Stethoscope,
} from "lucide-react";
import {
  LocaleProvider,
  LanguagePicker,
  useLocale,
} from "@/src/common/locale/LocaleProvider";
import { Brand, Btn, Modal } from "@/src/clinic/components/UI";
import { copy } from "@/src/utils/content";
import DemoForm from "@/src/feature/DemoRequest/DemoRequest";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import TeamSection from "@/src/components/sections/TeamSection/TeamSection";
import ProgressSection from "@/src/components/sections/ProgressSection/ProgressSection";
// Countdown intentionally retained for a future launch. Re-enable import + JSX below.
// import Countdown from '@/src/components/Countdown/Countdown';
const stores = {
  android: "https://play.google.com/store/apps/details?id=com.sd3108.SaqtauAI",
  ios: "https://testflight.apple.com/join/K8VsqZzU",
};
const words = {
  ru: {
    tag: "ЗАБОТА НАЧИНАЕТСЯ С ВНИМАНИЯ",
    hero: (
      <>
        Ближе к себе.
        <br />
        <em>Каждый день.</em>
      </>
    ),
    intro:
      "Пауза, камера, check-in. Замечайте изменения в самочувствии и оставайтесь рядом с теми, кто вам дорог.",
    beta: "Открытое тестирование",
    small: "Ваш смартфон. Ваш ритм. Ваше пространство.",
    trust: [
      "Без дополнительных устройств",
      "Данные под вашим контролем",
      "Создано в Казахстане",
    ],
    app: "Небольшая привычка.\nБольше внимания к себе.",
    appBody:
      "От первого check-in до разговора с AI — спокойное пространство для вашего самочувствия.",
    tab: ["Check-in", "Динамика", "Семья", "AI-помощник"],
    tech: "Сложная технология.\nПростой момент заботы.",
    clinics: "Забота продолжается\nмежду приёмами.",
    clinicText:
      "SaqtauDr объединяет наблюдение, назначения и общение в рабочем пространстве врача. Пациент сам решает, делиться ли данными с клиникой.",
    clinicPoints: [
      "Пациенты и динамика check-in",
      "Назначения и отметки о приёме",
      "Чат и записи врача в одной карточке",
    ],
    clinicPreview: "Концепция кабинета · демонстрационные данные",
    clinicLink: "О кабинете врача",
    next: "Попробуйте новый\nритуал заботы.",
    nextBody:
      "Присоединяйтесь к тестированию SaqtauAI и помогите сделать приложение лучше.",
    faq: "Есть вопросы?",
    footer: "Технологии с вниманием к человеку.",
    contact: "Обратная связь",
    privacy: "Конфиденциальность",
    tools: "Для специалистов",
    research: "Развиваем технологию, проверяем результаты.",
    betaNote:
      "Приложение находится на этапе тестирования. Возможности могут меняться.",
    pulse: "Пульс",
    patients: "Пациенты",
    overview: "Обзор наблюдения",
    clinicCTA: "Обсудить пилот",
  },
  en: {
    tag: "CARE STARTS WITH ATTENTION",
    hero: (
      <>
        Closer to yourself.
        <br />
        <em>Every day.</em>
      </>
    ),
    intro:
      "A pause, a camera, a check-in. Notice changes in your wellbeing and stay close to the people you care about.",
    beta: "Open beta",
    small: "Your smartphone. Your rhythm. Your space.",
    trust: ["No extra devices", "You control your data", "Made in Kazakhstan"],
    app: "A small habit.\nA little more self-care.",
    appBody:
      "From your first check-in to a conversation with AI: a calm space for your wellbeing.",
    tab: ["Check-in", "Trends", "Family", "AI companion"],
    tech: "Thoughtful technology.\nA simple moment of care.",
    clinics: "Care continues\nbetween appointments.",
    clinicText:
      "SaqtauDr brings monitoring, treatment plans and communication into one workspace. Patients choose whether to share their data with a clinic.",
    clinicPoints: [
      "Patients and check-in trends",
      "Treatment plans and intake reports",
      "Messages and clinician records together",
    ],
    clinicPreview: "Workspace concept · fictional data",
    clinicLink: "Meet the doctor workspace",
    next: "Make room for\na moment of care.",
    nextBody: "Join the SaqtauAI beta and help us build a more thoughtful app.",
    faq: "A few things to know.",
    footer: "Technology with people at heart.",
    contact: "Get in touch",
    privacy: "Privacy",
    tools: "For professionals",
    research: "Developing the technology. Evaluating the results.",
    betaNote: "The app is in beta. Features may change.",
    pulse: "Heart rate",
    patients: "Patients",
    overview: "Observation overview",
    clinicCTA: "Discuss a pilot",
  },
  kk: {
    tag: "ҚАМҚОРЛЫҚ НАЗАРДАН БАСТАЛАДЫ",
    hero: (
      <>
        Өзіңізге жақын.
        <br />
        <em>Күн сайын.</em>
      </>
    ),
    intro:
      "Бір сәт, камера, check-in. Өзіңізді қалай сезінетініңізді бақылап, жақындарыңызбен байланыста болыңыз.",
    beta: "Ашық тестілеу",
    small: "Сіздің смартфоныңыз. Сіздің ырғағыңыз. Сіздің кеңістігіңіз.",
    trust: [
      "Қосымша құрылғысыз",
      "Деректер өз бақылауыңызда",
      "Қазақстанда жасалған",
    ],
    app: "Шағын әдет.\nӨзіңізге көбірек көңіл.",
    appBody:
      "Алғашқы өлшеуден AI-мен әңгімеге дейін — жай-күйіңізге арналған тыныш кеңістік.",
    tab: ["Check-in", "Динамика", "Отбасы", "AI көмекші"],
    tech: "Күрделі технология.\nҚарапайым қамқорлық.",
    clinics: "Қамқорлық қабылдаулар\nарасында да жалғасады.",
    clinicText:
      "SaqtauDr бақылауды, тағайындауларды және байланысты дәрігердің жұмыс кеңістігінде біріктіреді. Пациент деректерін клиникамен бөлісуді өзі шешеді.",
    clinicPoints: [
      "Пациенттер мен өлшеу динамикасы",
      "Тағайындаулар мен қабылдау белгілері",
      "Бір картадағы чат пен дәрігер жазбалары",
    ],
    clinicPreview: "Кабинет тұжырымдамасы · ойдан шығарылған деректер",
    clinicLink: "Дәрігер кабинеті туралы",
    next: "Қамқорлыққа\nуақыт бөліңіз.",
    nextBody:
      "SaqtauAI тестілеуіне қосылып, қолданбаны жақсартуға көмектесіңіз.",
    faq: "Сұрақтарыңыз бар ма?",
    footer: "Адамға қамқор технология.",
    contact: "Кері байланыс",
    privacy: "Құпиялылық",
    tools: "Мамандарға",
    research: "Технологияны дамытып, нәтижелерін тексереміз.",
    betaNote: "Қолданба тестілеу кезеңінде. Мүмкіндіктер өзгеруі мүмкін.",
    pulse: "Пульс",
    patients: "Пациенттер",
    overview: "Бақылауға шолу",
    clinicCTA: "Пилотты талқылау",
  },
};
function StoreLinks() {
  return (
    <div className="store-links">
      <a href={stores.ios} target="_blank" rel="noopener noreferrer">
        <span>iOS</span>
        <strong>TestFlight</strong>
      </a>
      <a href={stores.android} target="_blank" rel="noopener noreferrer">
        <span>Android</span>
        <strong>Google Play</strong>
      </a>
    </div>
  );
}
function Page() {
  const { locale, t } = useLocale(),
    c = copy[locale],
    w = words[locale];
  const [tab, setTab] = useState(0),
    [scrolled, setScrolled] = useState(false),
    [lightbox, setLightbox] = useState(null);
  const root = useRef(null);
  const openDemo = useSiteStore((s) => s.setDemoOpen);
  const doctor = process.env.NEXT_PUBLIC_DOCTOR_URL || "/doctor";
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const nodes = root.current.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  const features = c.features[tab],
    image = ["home", "history", "family", "assistant"][tab];
  const featureIndex = [0, 1, 3, 2][tab];
  const f = c.features[featureIndex] || features;
  return (
    <div className="marketing" ref={root} id="top">
      <a className="skip-link" href="#main">
        {t("continue")}
      </a>
      <header className="site-header wrap">
        <Brand />
        <nav aria-label={t("home")}>
          <a href="#app">{t("product")}</a>
          <a href="#technology">{t("technology")}</a>
          <a href="#clinics">{t("forClinics")}</a>
          <a href="#team">{t("team")}</a>
        </nav>
        <div className="header-actions">
          <LanguagePicker />
          <a className="link-button outline" href={doctor}>
            {t("login")}
          </a>
        </div>
      </header>
      <div
        className={`scroll-header ${scrolled ? "shown" : ""}`}
        inert={!scrolled}
      >
        <Brand />
        <a href="#beta">{t("tester")}</a>
        <Btn onClick={() => openDemo(true)}>{t("demo")}</Btn>
      </div>
      <main id="main">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="live-dot" />
              {w.beta} · SaqtauAI
            </p>
            <h1>{w.hero}</h1>
            <p className="hero-intro">{w.intro}</p>
            <a className="link-button" href="#beta">
              {t("tester")}
            </a>
            <a className="hero-secondary" href="#app">
              {t("product")}{" "}
            </a>
            <p className="hero-small">{w.small}</p>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="visual-caption">A MOMENT FOR YOU</span>
            <div className="hero-phone">
              <Image
                src="/app-preview/home.webp"
                width={420}
                height={911}
                alt="SaqtauAI check-in"
                priority
              />
            </div>
            <div className="floating-note">
              <Heart size={22} />
              <div>
                <strong>{w.pulse}</strong>
                <span>{t("rest")} · check-in</span>
              </div>
              <Activity className="note-wave" />
            </div>
            <span className="visual-bottom">
              20 sec. &nbsp; Just you and your camera.
            </span>
          </div>
        </section>
        <div className="trust-strip wrap">
          {w.trust.map((x, i) => (
            <span key={x}>
              {
                [
                  <ScanFace key="a" />,
                  <ShieldCheck key="b" />,
                  <Heart key="c" />,
                ][i]
              }
              {x}
            </span>
          ))}
        </div>
        {/* Launch timer deliberately disabled; keep Countdown component for future reuse. */}
        {/* <Countdown c={c} /> */}
        <section id="app" className="section wrap reveal">
          <div className="section-heading">
            <p className="eyebrow">SaqtauAI / {t("product")}</p>
            <div className="heading-row">
              <h2>{w.app}</h2>
              <p>{w.appBody}</p>
            </div>
          </div>
          <div className="product-stage">
            <div className="product-visual">
              <Image
                key={image}
                src={`/app-preview/${image}.webp`}
                width={340}
                height={738}
                alt={w.tab[tab]}
                className="product-phone"
              />
            </div>
            <div className="product-copy">
              <div
                className="pill-tabs"
                role="tablist"
                aria-label={t("product")}
              >
                {w.tab.map((x, i) => (
                  <button
                    key={i}
                    role="tab"
                    id={`app-tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls="app-panel"
                    onClick={() => setTab(i)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <div
                id="app-panel"
                role="tabpanel"
                aria-labelledby={`app-tab-${tab}`}
              >
                <span className="small-icon">
                  {
                    [
                      <ScanFace key="s" />,
                      <Activity key="a" />,
                      <Users key="u" />,
                      <Heart key="h" />,
                    ][tab]
                  }
                </span>
                <h3>{f[0]}</h3>
                <p>{f[1]}</p>
                <ul>
                  {f[2].map((x) => (
                    <li key={x}>
                      <Check size={17} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#beta" className="text-link">
                {t("tester")}
              </a>
            </div>
          </div>
          <div className="screen-gallery">
            {[
              ["member", "familyMember"],
              ["chat", "chat"],
              ["settings", "settings"],
            ].map(([file, label]) => (
              <button key={file} onClick={() => setLightbox({ file, label })}>
                <Image
                  src={`/app-preview/${file}.webp`}
                  width={150}
                  height={325}
                  alt={t(label)}
                />
                <span>{t(label)}</span>
              </button>
            ))}
          </div>
        </section>
        <section id="technology" className="technology section">
          <div className="wrap reveal">
            <p className="eyebrow">rPPG / {t("technology")}</p>
            <h2>{w.tech}</h2>
            <div className="tech-layout">
              <div className="signal-art" aria-hidden="true">
                <div className="face-frame">
                  <ScanFace strokeWidth={0.6} size={180} />
                  <div className="scan-line" />
                </div>
                <svg viewBox="0 0 480 100">
                  <path d="M0 55H60L75 45 92 65 111 12 127 88 144 36 160 55H205L222 42 239 60 258 8 277 87 292 38 310 55H354L372 42 388 62 404 15 422 82 440 40 458 55H480" />
                </svg>
                <span>CAMERA → SIGNAL → INSIGHT</span>
              </div>
              <div className="tech-steps">
                {c.steps.map(([title, body], i) => (
                  <article key={title}>
                    <span className="small-icon">
                      <ScanFace size={19} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="research-note">
              <ShieldCheck />
              <div>
                <strong>{w.research}</strong>
                <p>{c.researchBody}</p>
                <p>{c.wellness}</p>
              </div>
            </div>
          </div>
        </section>
        <section id="clinics" className="section wrap reveal">
          <div className="clinic-section">
            <div>
              <p className="eyebrow">SaqtauDr / {t("forClinics")}</p>
              <h2>{w.clinics}</h2>
              <p>{w.clinicText}</p>
              <ul>
                {w.clinicPoints.map((x) => (
                  <li key={x}>
                    <Check size={17} />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="button-row">
                <Btn onClick={() => openDemo(true)}>{w.clinicCTA}</Btn>
                <a className="text-link" href={doctor}>
                  {t("login")}
                </a>
              </div>
            </div>
            <div className="clinic-preview">
              <div className="preview-bar">
                <Brand doctor href={doctor} />
                <span>Workspace</span>
              </div>
              <div className="preview-body">
                <small>{w.overview}</small>
                <h3>{w.patients}</h3>
                <div className="preview-stats">
                  <div>
                    <strong>24</strong>
                    <span>{t("active")}</span>
                  </div>
                  <div>
                    <strong>03</strong>
                    <span>{t("attention")}</span>
                  </div>
                </div>
                {["A. K.", "E. S.", "M. T."].map((x, i) => (
                  <div className="preview-patient" key={x}>
                    <span className="avatar">{x}</span>
                    <div>
                      <b>Patient {i + 1}</b>
                      <small>Check-in · today</small>
                    </div>
                    <strong>
                      {[72, 79, 68][i]} <small>BPM</small>
                    </strong>
                    <span className="mini-spark">⌁</span>
                  </div>
                ))}
                <p className="caption">{w.clinicPreview}</p>
              </div>
            </div>
          </div>
        </section>
        <div className="reveal progress-shell">
          <ProgressSection c={c} />
        </div>
        <div className="reveal">
          <TeamSection c={c} />
        </div>
        <section className="section wrap faq-section reveal">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>{w.faq}</h2>
            <a href={`/support?lang=${locale}`} className="text-link">
              {w.contact}
            </a>
          </div>
          <div>
            {c.faqs?.map(([q, a], i) => (
              <details key={i}>
                <summary>
                  {q}
                  <span>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="beta" className="wrap reveal">
          <div className="beta-section">
            <div>
              <p className="eyebrow">{w.beta} / iOS & Android</p>
              <h2>{w.next}</h2>
              <p>{w.nextBody}</p>
              <StoreLinks />
              <small>{w.betaNote}</small>
            </div>
            <div className="beta-mark" aria-hidden="true">
              <Image src="/logo.svg" alt="" width={240} height={240} />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{w.footer}</p>
            <a href="mailto:saqtauai@gmail.com">saqtauai@gmail.com</a>
          </div>
          <div>
            <strong>{t("product")}</strong>
            <a href="#app">SaqtauAI</a>
            <a href="#beta">{t("tester")}</a>
            <a
              href="https://www.instagram.com/saqtau.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <div>
            <strong>{w.tools}</strong>
            <a href={doctor}>SaqtauDr</a>
            <button onClick={() => openDemo(true)}>{t("demo")}</button>
            <a href={`/support?lang=${locale}`}>{t("help")}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SaqtauAI · Astana, Kazakhstan
          </span>
          <Link href={`/privacy?lang=${locale}`}>{w.privacy}</Link>
          <LanguagePicker />
        </div>
      </footer>
      <DemoForm c={c} locale={locale} />
      {lightbox && (
        <Modal
          title={t(lightbox.label)}
          description={c.screenNote}
          onClose={() => setLightbox(null)}
        >
          <Image
            className="screen-lightbox"
            src={`/app-preview/${lightbox.file}.webp`}
            width={400}
            height={868}
            alt={t(lightbox.label)}
          />
        </Modal>
      )}
    </div>
  );
}
export default function MarketingPage() {
  return (
    <LocaleProvider>
      <Page />
    </LocaleProvider>
  );
}
