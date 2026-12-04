"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { teamCopy } from "./teamCopy";
import Link from "next/link";
const advisors = [
  [
    "Kim Kyung-hee",
    "LG Future Medical Scientist. Премии AstraZeneca и Mayo Clinic за исследования терминальной сердечной недостаточности. Награды Корейского общества кардиологов за лучшие статьи (2019, 2020).",
    "Clinical AI Advisor, Heart Failure",
  ],
  [
    "Park Sang-won",
    "Соавтор азиатского регистра внезапной сердечной смерти при сердечной недостаточности (ASIAN-HF, European Journal of Heart Failure).",
    "Arrhythmia & Patient Safety Advisor",
  ],
  [
    "Emiliana Franco",
    "Кардиолог, сертифицирована по эхокардиографии. Обучалась тяжёлой сердечной недостаточности и кардиологическим исследованиям. Помогала создавать первый электронный регистр пациентов с сердечной недостаточностью в Jackson Memorial Hospital, Майами.",
    "Clinical Data & Heart Failure Advisor",
  ],
  [
    "Andre Dias",
    "Кардиолог Baptist Health, автор публикаций о синдроме такоцубо (стрессовой кардиомиопатии), участник национальных и международных исследований.",
    "Clinical Research Advisor",
  ],
  [
    "Meng Wei",
    "Член Американского колледжа кардиологии (FACC) и Европейского общества кардиологов (FESC). Заместитель председателя кардиологического отделения Шанхайской медицинской ассоциации. Входит в редколлегию китайской версии журнала JACC.",
    "Senior Clinical Advisor, Cardiology & China",
  ],
  [
    "Nathaniel Moulson",
    "Руководит исследованием виртуальной кардиореабилитации для сельских районов и ведёт исследования по цифровой медицине.",
    "Digital Health & Remote Care Advisor",
  ],
];
const members = [
  {
    id: "yerkin",
    photo: "yerkin",
    name: "Yerkin Sayanur",
    translations: null,
    link: "",
  },
  {
    id: "yerkezhan",
    photo: "yerkezhan",
    name: "Abil Yerkezhan",
    link: "",
    translations: {
      ru: {
        role: "CMO / Менеджер продукта",
        bio: "Полуфиналистка международного конкурса Technovation Girls · Участница NYAS Junior Academy",
      },
      en: {
        role: "CMO / Product Manager",
        bio: "Technovation Girls Global Semi-Finalist · NYAS Junior Academy Member",
      },
      kk: {
        role: "CMO / Өнім менеджері",
        bio: "Technovation Girls халықаралық байқауының жартылай финалисі · NYAS Junior Academy мүшесі",
      },
    },
  },
  {
    id: "damir",
    photo: "damir",
    name: "Satimov Damir",
    link: "https://www.linkedin.com/in/damir-satimov-81402b308",
    translations: {
      ru: {
        role: "CTO / Ведущий разработчик",
        bio: "Middle+ Full Stack разработчик · BIL · Архитектура веб- и мобильных приложений",
      },
      en: {
        role: "CTO / Lead Developer",
        bio: "Middle+ Full Stack Developer · BIL · Web & Mobile Architecture",
      },
      kk: {
        role: "CTO / Жетекші әзірлеуші",
        bio: "Middle+ Full Stack әзірлеуші · BIL · Веб және мобильді қосымшалар архитектурасы",
      },
    },
  },
  {
    id: "amirkhan",
    photo: "amirkhan",
    name: "Temirzhanov Amirkhan",
    link: "",
    translations: {
      ru: {
        role: "COO",
        bio: "LaunchX · Акселерационная программа в Сан-Франциско · Привлёк $60 000 для стартапов",
      },
      en: {
        role: "COO / Chief Operating Officer",
        bio: "LaunchX · San Francisco Acceleration Program · Raised $60,000 for Startups",
      },
      kk: {
        role: "COO / Операциялық директор",
        bio: "LaunchX · Сан-Францискодағы акселерациялық бағдарлама · Стартаптарға $60 000 инвестиция тартқан",
      },
    },
  },
  {
    id: "ismatulla",
    photo: "isma",
    name: "Akpar Ismatulla",
    link: "",
    translations: {
      ru: {
        role: "COS",
        bio: "Качество продукта · Операционные процессы",
      },
      en: {
        role: "COS",
        bio: "Product Quality · Operations",
      },
      kk: {
        role: "COS",
        bio: "Өнім сапасы · Операциялық процестер",
      },
    },
  },
  {
    id: "almansur",
    photo: "alma",
    name: "Yersaiyn Almansur",
    link: "",
    translations: {
      ru: {
        role: "Backend-инженер",
        bio: "API · Архитектура данных · Серверная инфраструктура",
      },
      en: {
        role: "Backend Engineer",
        bio: "API · Data Architecture · Server Infrastructure",
      },
      kk: {
        role: "Backend инженері",
        bio: "API · Деректер архитектурасы · Сервер инфрақұрылымы",
      },
    },
  },
  {
    id: "amina",
    photo: "amina",
    name: "Isabek Amina",
    link: "",
    translations: {
      ru: {
        role: "CBDO",
        bio: "Студент NYU Shanghai по специальности «Биология» · Научный ассистент в области вычислительной химии · Стажёр в сфере здравоохранения",
      },
      en: {
        role: "CBDO",
        bio: "Biology student at NYU Shanghai · Research assistant in computational chemistry · Healthcare intern",
      },
      kk: {
        role: "CBDO",
        bio: "NYU Shanghai биология факультетінің студенті · Есептеу химиясы бойынша ғылыми ассистент · Медицина саласының тағылымгері",
      },
    },
  },
  {
    id: "alish",
    photo: "alish",
    name: "Galymbek Alisher",
    link: "",
    translations: {
      ru: {
        role: "UI/UX-дизайнер",
        bio: "Студент колледжа AITU · UI/UX-дизайн в Figma · Победитель конкурса",
      },
      en: {
        role: "UI/UX Designer",
        bio: "AITU College student · UI/UX design in Figma · Competition winner",
      },
      kk: {
        role: "UI/UX дизайнері",
        bio: "AITU колледжінің студенті · Figma-да UI/UX дизайн · Байқау жеңімпазы",
      },
    },
  },
  {
    id: "arkat",
    photo: "arkat",
    name: "Asanov Arkat",
    link: "",
    translations: {
      ru: {
        role: "CSO",
        bio: "Студент колледжа AITU · UI/UX-дизайн в Figma · Победитель конкурса",
      },
      en: {
        role: "CSO",
        bio: "IOAI іріктеу кезеңі — 740 қатысушының ішінде 15-орын · JOAI — 204 қатысушының ішінде 17-орын",
      },
      kk: {
        role: "CSO",
        bio: "Отборочный этап IOAI — 15-е место из 740 · JOAI — 17-е место из 204",
      },
    },
  },
];
export default function TeamSection({ c }) {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "ru").split(
    "-",
  )[0];
  const locale = ["ru", "en", "kk"].includes(language) ? language : "ru";
  const t = teamCopy[locale];
  return (
    <section className="section wrap team-section" id="team">
      <div className="section-heading">
        <p className="eyebrow">{c.teamTag}</p>
        <div className="heading-row">
          <h2>{c.teamTitle}</h2>
          <p>{c.teamIntro}</p>
        </div>
      </div>
      <div className="founders">
        {members.slice(0, 9).map((member) => {
          const translated = member.translations
            ? member.translations[locale] || member.translations.ru
            : { role: c.founder, bio: c.founderBio };
          return (
            <article key={member.id} onClick={() => {}}>
              <Link href={member.link}>
                {member.photo ? (
                  <Image
                    unoptimized
                    src={`/${member.photo}.png`}
                    alt={member.name}
                    width={350}
                    height={350}
                    loading="lazy"
                  />
                ) : (
                  <div className="team-initials">
                    {member.name
                      .split(" ")
                      .filter(Boolean)
                      .map((part) => part[0])
                      .join("")}
                  </div>
                )}

                <div>
                  <span>{translated.role}</span>
                  <h3>{member.name}</h3>
                  <p>{translated.bio}</p>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
      <div className="advisors-heading">
        <h3>{c.advisors}</h3>
      </div>
      <div className="advisors">
        {advisors.map(([name, org], index) => (
          <article key={name}>
            <Image
              className="advisor-photo rounded-t-xl"
              src={`/scientists/${index + 1}.jpeg`}
              alt={name}
              width={160}
              height={160}
            />
            <span>{t.advisorRoles[index]}</span>
            <h4>{name}</h4>
            <p>{t.short[index]}</p>
            <details>
              <summary>{c.moreBio}</summary>
              <p>{locale === "ru" ? org : t.bios[index]}</p>
            </details>
          </article>
        ))}
      </div>
      <p className="source-note">{c.advisorNote}</p>
    </section>
  );
}
