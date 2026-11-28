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
} from "lucide-react";
import {
  LocaleProvider,
  LanguagePicker,
  useLocale,
} from "@/src/common/locale/LocaleProvider";
import { Button } from "@/src/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/src/ui/accordion";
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
    <div className="mt-7 flex flex-wrap gap-3 [&_a]:grid [&_a]:min-w-40 [&_a]:gap-1 [&_a]:rounded-xl [&_a]:border [&_a]:border-primary/20 [&_a]:bg-card [&_a]:px-5 [&_a]:py-3 [&_a]:transition-colors hover:[&_a]:bg-muted [&_span]:text-xs [&_span]:text-muted-foreground [&_strong]:font-medium">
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
    const nodes = root.current.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.visible = "true";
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
  const image = ["home", "history", "family", "assistant"][tab];
  return (
    <div className="overflow-x-clip" ref={root} id="top">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-card focus:p-4 focus:shadow-lg"
        href="#main"
      >
        {t("continue")}
      </a>
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-6 lg:py-8 [&>nav]:order-3 [&>nav]:grid [&>nav]:grid-cols-2 sm:[&>nav]:flex [&>nav]:w-full [&>nav]:justify-between [&>nav]:gap-3 [&>nav]:border-t [&>nav]:pt-4 [&>nav]:text-sm lg:[&>nav]:order-none lg:[&>nav]:w-auto lg:[&>nav]:gap-6 lg:[&>nav]:border-0 lg:[&>nav]:pt-0 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <Brand />
        <nav aria-label={t("home")}>
          <a href="#app">{t("product")}</a>
          <a href="#technology">{t("technology")}</a>
          <a href="#clinics">{t("forClinics")}</a>
          <a href="#team">{t("team")}</a>
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <LanguagePicker />
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href={doctor}>{t("login")}</Link>
          </Button>
        </div>
      </header>
      <div
        className={`fixed left-1/2 top-3 z-40 flex w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border bg-background px-4 py-3 shadow-lg transition-all duration-300 [&>a:not([data-brand])]:hidden sm:[&>a:not([data-brand])]:block ${scrolled ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[150%] opacity-0"}`}
        inert={!scrolled}
      >
        <Brand />
        <a href="#beta">{t("tester")}</a>
        <Btn onClick={() => openDemo(true)}>{t("demo")}</Btn>
      </div>
      <main id="main">
        <section className="grid items-center gap-10 pb-14 pt-8 lg:grid-cols-[1.07fr_1fr] lg:gap-14 lg:pb-20 [&_h1]:text-[clamp(2.75rem,5.3vw,4.75rem)] [&_h1]:font-medium [&_h1]:leading-[1.06] [&_h1]:tracking-[-0.055em] [&_em]:font-serif [&_em]:font-normal [&_em]:text-primary/80 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {w.beta} · SaqtauAI
            </p>
            <h1>{w.hero}</h1>
            <p className="my-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {w.intro}
            </p>
            <Button asChild size="lg">
              <a href="#beta">{t("tester")}</a>
            </Button>
            <a
              className="ml-5 inline-flex py-3 text-sm font-medium text-primary hover:underline"
              href="#app"
            >
              {t("product")}{" "}
            </a>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              {w.small}
            </p>
          </div>
          <div className="relative flex h-[500px] items-end justify-center overflow-hidden rounded-t-[140px] rounded-b-3xl bg-secondary pt-12 lg:h-[620px]">
            <div className="pointer-events-none absolute left-1/2 top-28 size-[520px] -translate-x-1/2 rounded-full border border-primary/10 " />
            <div className="pointer-events-none absolute left-1/2 top-28 size-[520px] -translate-x-1/2 rounded-full border border-primary/10 !top-48 !size-[380px]" />
            <span className="absolute top-9 text-xs font-medium tracking-[0.22em] text-primary/80">
              A MOMENT FOR YOU
            </span>
            <div className="relative w-[250px] translate-y-20 -rotate-6 rounded-[40px] bg-[#242b28] p-2 shadow-2xl motion-safe:animate-phone-in lg:w-[280px] [&_img]:h-auto [&_img]:rounded-[32px]">
              <Image
                src="/app-preview/home.webp"
                width={420}
                height={911}
                alt="SaqtauAI check-in"
                priority
              />
            </div>
            <div className="absolute left-3 top-60 flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-lg motion-safe:animate-float-note lg:top-72 [&>div]:grid [&_strong]:text-sm [&_span]:text-xs [&_span]:text-muted-foreground [&_svg]:text-primary">
              <Heart size={22} />
              <div>
                <strong>{w.pulse}</strong>
                <span>{t("rest")} · check-in</span>
              </div>
              <Activity className="ml-2" />
            </div>
            <span className="absolute bottom-5 left-5 rounded-md bg-secondary px-2 py-1 text-xs text-primary">
              20 sec. &nbsp; Just you and your camera.
            </span>
          </div>
        </section>
        <div className="flex flex-col justify-between gap-5 border-y py-6 text-sm text-muted-foreground md:flex-row [&_span]:flex [&_span]:items-center [&_span]:gap-3 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-primary mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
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
        <section
          id="app"
          data-reveal
          className="py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 motion-safe:data-[visible=true]:animate-reveal"
        >
          <div className="mb-9 md:mb-12">
            <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              SaqtauAI / {t("product")}
            </p>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12 [&>p]:max-w-md [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-muted-foreground">
              <h2>{w.app}</h2>
              <p>{w.appBody}</p>
            </div>
          </div>
          <div className="grid overflow-hidden rounded-3xl border bg-muted lg:grid-cols-2">
            <div className="flex h-[400px] items-start justify-center overflow-hidden bg-secondary pt-8 lg:h-[610px] lg:pt-12">
              <Image
                key={image}
                src={`/app-preview/${image}.webp`}
                width={340}
                height={738}
                alt={w.tab[tab]}
                className="h-auto w-[250px] rounded-[38px] border-[7px] border-[#242b28] shadow-xl motion-safe:animate-reveal lg:w-[275px]"
              />
            </div>
            <div className="flex flex-col justify-between gap-7 p-5 sm:p-8 lg:p-10 [&_h3]:mb-4 [&_h3]:text-3xl [&_h3]:font-medium [&_h3]:tracking-tight [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:my-6 [&_ul]:grid [&_ul]:gap-3 [&_ul]:text-base [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li_svg]:mt-1 [&_li_svg]:shrink-0 [&_li_svg]:text-primary">
              <Tabs
                value={String(tab)}
                onValueChange={(value) => setTab(Number(value))}
              >
                <TabsList
                  aria-label={t("product")}
                  className="h-auto! w-full flex-wrap justify-start gap-1 bg-transparent p-0 pb-4"
                >
                  {w.tab.map((label, i) => (
                    <TabsTrigger
                      key={i}
                      value={String(i)}
                      className="min-h-11 flex-none px-3 text-sm"
                    >
                      {label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {w.tab.map((label, i) => (
                  <TabsContent key={i} value={String(i)} className="pt-5">
                    <span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary text-primary">
                      {
                        [
                          <ScanFace key="s" />,
                          <Activity key="a" />,
                          <Users key="u" />,
                          <Heart key="h" />,
                        ][i]
                      }
                    </span>
                    <h3>{c.features[[0, 1, 3, 2][i]][0]}</h3>
                    <p>{c.features[[0, 1, 3, 2][i]][1]}</p>
                    <ul>
                      {c.features[[0, 1, 3, 2][i]][2].map((item) => (
                        <li key={item}>
                          <Check size={17} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                ))}
              </Tabs>
              <a
                href="#beta"
                className="inline-flex py-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                {t("tester")}
              </a>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6 [&_button]:flex [&_button]:flex-col [&_button]:items-center [&_button]:gap-4 [&_button]:overflow-hidden [&_button]:rounded-2xl [&_button]:border [&_button]:bg-card [&_button]:p-3 [&_button]:transition-colors hover:[&_button]:bg-muted sm:[&_button]:p-6 [&_img]:h-auto [&_img]:w-28 [&_img]:rounded-xl [&_span]:text-sm [&_span]:text-muted-foreground">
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
        <section
          id="technology"
          className="bg-muted py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl"
        >
          <div
            data-reveal
            className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 motion-safe:data-[visible=true]:animate-reveal"
          >
            <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              rPPG / {t("technology")}
            </p>
            <h2>{w.tech}</h2>
            <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <div
                className="relative flex h-72 flex-col items-center [&>svg]:h-20 [&>svg]:w-full [&>svg]:fill-none [&>svg]:stroke-primary/60 [&>svg]:stroke-[1.6] [&>span]:text-xs [&>span]:tracking-[0.2em] [&>span]:text-muted-foreground"
                aria-hidden="true"
              >
                <div className="relative text-primary/60">
                  <ScanFace strokeWidth={0.6} size={180} />
                  <div className="absolute left-[10%] top-[20%] h-px w-4/5 bg-primary/60 motion-safe:animate-scan" />
                </div>
                <svg viewBox="0 0 480 100">
                  <path d="M0 55H60L75 45 92 65 111 12 127 88 144 36 160 55H205L222 42 239 60 258 8 277 87 292 38 310 55H354L372 42 388 62 404 15 422 82 440 40 458 55H480" />
                </svg>
                <span>CAMERA → SIGNAL → INSIGHT</span>
              </div>
              <div className="grid gap-7 [&_article]:flex [&_article]:gap-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-medium [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground">
                {c.steps.map(([title, body], i) => (
                  <article key={title}>
                    <span className="mb-5 grid size-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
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
            <div className="mt-10 flex gap-5 border-t pt-8 text-base [&_svg]:shrink-0 [&_svg]:text-primary [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted-foreground">
              <ShieldCheck />
              <div>
                <strong>{w.research}</strong>
                <p>{c.researchBody}</p>
                <p>{c.wellness}</p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="clinics"
          data-reveal
          className="py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 motion-safe:data-[visible=true]:animate-reveal"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 [&_h2]:mb-6 [&>div>p]:leading-relaxed [&>div>p]:text-muted-foreground [&_ul]:my-6 [&_ul]:grid [&_ul]:gap-3 [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li_svg]:mt-1 [&_li_svg]:shrink-0 [&_li_svg]:text-primary">
            <div>
              <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
                SaqtauDr / {t("forClinics")}
              </p>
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
              <div className="flex flex-wrap items-center gap-3">
                <Btn onClick={() => openDemo(true)}>{w.clinicCTA}</Btn>
                <a
                  className="inline-flex py-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  href={doctor}
                >
                  {t("login")}
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border bg-card shadow-[12px_20px_0_var(--color-secondary)]">
              <div className="flex items-center justify-between gap-3 border-b bg-muted p-5 [&>span]:text-sm [&>span]:text-muted-foreground">
                <Brand doctor href={doctor} />
                <span>Workspace</span>
              </div>
              <div className="p-5 sm:p-6 [&>small]:text-sm [&>small]:text-muted-foreground [&_h3]:mt-2 [&_h3]:text-2xl [&_h3]:font-medium">
                <small>{w.overview}</small>
                <h3>{w.patients}</h3>
                <div className="my-6 flex gap-14 border-b pb-5 [&>div]:grid [&_strong]:text-4xl [&_strong]:font-medium [&_span]:text-sm [&_span]:text-muted-foreground">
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
                  <div
                    className="flex items-center gap-3 border-b py-4 text-sm [&>div]:grid [&>div]:flex-1 [&_small]:text-xs [&_small]:text-muted-foreground"
                    key={x}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-medium text-primary">
                      {x}
                    </span>
                    <div>
                      <b>Patient {i + 1}</b>
                      <small>Check-in · today</small>
                    </div>
                    <strong>
                      {[72, 79, 68][i]} <small>BPM</small>
                    </strong>
                    <span className="text-3xl text-primary/60">⌁</span>
                  </div>
                ))}
                <p className="mt-5 text-sm text-muted-foreground">
                  {w.clinicPreview}
                </p>
              </div>
            </div>
          </div>
        </section>
        <div
          data-reveal
          className="motion-safe:data-[visible=true]:animate-reveal bg-muted/70"
        >
          <ProgressSection c={c} />
        </div>
        <div
          data-reveal
          className="motion-safe:data-[visible=true]:animate-reveal"
        >
          <TeamSection c={c} />
        </div>
        <section
          data-reveal
          className="py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-8 border-t lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 [&_h2]:mb-6 motion-safe:data-[visible=true]:animate-reveal"
        >
          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              FAQ
            </p>
            <h2>{w.faq}</h2>
            <a
              href={`/support?lang=${locale}`}
              className="inline-flex py-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              {w.contact}
            </a>
          </div>
          <Accordion type="single" collapsible>
            {c.faqs?.map(([question, answer], i) => (
              <AccordionItem value={`faq-${i}`} key={i}>
                <AccordionTrigger className="py-6 text-base">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section
          id="beta"
          data-reveal
          className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 motion-safe:data-[visible=true]:animate-reveal"
        >
          <div className="grid items-center gap-8 rounded-3xl bg-secondary p-6 sm:p-10 lg:grid-cols-[1.4fr_0.6fr] lg:p-14 [&_h2]:mb-6 [&_h2]:whitespace-pre-line [&_h2]:text-4xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl [&_p]:max-w-lg [&_p]:text-muted-foreground [&_small]:mt-5 [&_small]:block [&_small]:text-sm [&_small]:text-muted-foreground">
            <div>
              <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
                {w.beta} / iOS & Android
              </p>
              <h2>{w.next}</h2>
              <p>{w.nextBody}</p>
              <StoreLinks />
              <small>{w.betaNote}</small>
            </div>
            <div
              className="hidden place-items-center opacity-80 lg:grid [&_img]:size-48"
              aria-hidden="true"
            >
              <Image src="/logo.svg" alt="" width={240} height={240} />
            </div>
          </div>
        </section>
      </main>
      <footer className="pb-8 pt-16 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-8 pb-12 lg:grid-cols-[2fr_1fr_1fr] [&>div]:flex [&>div]:flex-col [&>div]:items-start [&>div]:gap-3 [&>div:first-child]:col-span-2 lg:[&>div:first-child]:col-span-1 [&_p]:text-sm [&_p]:text-muted-foreground [&_strong]:mb-1 [&_strong]:text-sm [&_a:not([data-brand])]:text-sm [&_a:not([data-brand])]:text-muted-foreground [&_button]:text-sm [&_button]:text-muted-foreground">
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
        <div className="flex flex-wrap items-center justify-between gap-5 border-t pt-6 text-sm text-muted-foreground">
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
            className="mx-auto h-auto w-full max-w-[300px] rounded-2xl"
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
