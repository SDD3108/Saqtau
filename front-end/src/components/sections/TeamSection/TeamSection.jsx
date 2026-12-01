"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { teamCopy } from "./teamCopy";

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
export default function TeamSection({ c }) {
  const { i18n } = useTranslation();
  const locale = ["ru", "en", "kk"].includes(i18n.language) ? i18n.language : "ru";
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
        {[
          ["yerkin", "Yerkin Sayanur", c.founder, c.founderBio],
          [
            null,
            "Abil Yerkezhan",
            "Product Manager",
            "Product strategy · User experience",
          ],
          [
            null,
            "Satimov Damir",
            "CTO / Lead Developer",
            "Middle+ Full Stack Developer · BIL · Web & mobile architecture",
          ],
          [
            null,
            "Ғалымбек Әлішер",
            "UX/UI Designer",
            "AITU College · Figma · UX/UI",
          ],
          [null, "Akpar Ismatulla", "COS", "Product quality · Operations"],
          [
            null,
            "Yersaiyn Almansur",
            "Backend Engineer",
            "API · Data architecture · Server infrastructure",
          ],
        ].map(([photo, name, role, bio], index) => (
          <article key={name}>
            {photo ? (
              <Image
                unoptimized
                src={`/${photo}.png`}
                alt={name}
                width={350}
                height={350}
                loading="lazy"
              />
            ) : (
              <div className="team-initials">
                {name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </div>
            )}
            <div>
              <span>{index ? t.roles[index] : role}</span>
              <h3>{name}</h3>
              <p>{index ? t.team[index] : bio}</p>
            </div>
          </article>
        ))}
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
            <details><summary>{c.moreBio}</summary><p>{locale === "ru" ? org : t.bios[index]}</p></details>
          </article>
        ))}
      </div>
      <p className="source-note">{c.advisorNote}</p>
    </section>
  );
}
