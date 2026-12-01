"use client";

import Image from "next/image";
import { Globe2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import PartnersMarquee from "@/src/components/PartnersMarquee/PartnersMarquee";

const pilotCopy = {
  ru: {
    title: "Платные пилоты",
    countries: ["Китай", "Канада", "Южная Корея"],
    locations: [
      "Синин",
      "Шанхай",
      "Мусони, Онтарио",
      "Онтарио",
      "Нунавик, Квебек",
      "Остров Чеджу",
      "Канвондо, отдалённый восток",
    ],
    summary: "3 страны · 11 клиник и медицинских организаций",
  },
  en: {
    title: "Paid pilots",
    countries: ["China", "Canada", "South Korea"],
    locations: [
      "Xining",
      "Shanghai",
      "Moosonee, Ontario",
      "Ontario",
      "Nunavik, Quebec",
      "Jeju Island",
      "Gangwon, remote eastern region",
    ],
    summary: "3 countries · 11 clinics and healthcare organisations",
  },
  kk: {
    title: "Ақылы пилоттық жобалар",
    countries: ["Қытай", "Канада", "Оңтүстік Корея"],
    locations: [
      "Синин",
      "Шанхай",
      "Мусони, Онтарио",
      "Онтарио",
      "Нунавик, Квебек",
      "Чеджу аралы",
      "Канвондо, шалғай шығыс өңірі",
    ],
    summary: "3 ел · 11 клиника және медициналық ұйым",
  },
};

const pilotCountries = [
  {
    code: "CN",
    clinics: [
      {
        name: "Qinghai Provincial People's Hospital",
        local: "青海省人民医院",
        location: 0,
      },
      {
        name: "Qinghai Provincial Cardiovascular and Cerebrovascular Disease Specialist Hospital",
        local: "青海省心脑血管病专科医院",
        location: 0,
      },
      {
        name: "Jiahui International Hospital",
        local: "嘉会国际医院",
        location: 1,
      },
      {
        name: "SinoUnitedHealth",
        local: "曜影医疗",
      },
    ],
  },
  {
    code: "CA",
    clinics: [
      {
        name: "Weeneebayko Area Health Authority",
        location: 2,
      },
      {
        name: "Sioux Lookout Meno Ya Win Health Centre",
        location: 3,
      },
      {
        name: "Inuulitsivik Health Centre",
        location: 4,
      },
    ],
  },
  {
    code: "KR",
    clinics: [
      {
        name: "Incheon Medical Center",
        local: "인천광역시의료원",
      },
      {
        name: "Seogwipo Medical Center",
        local: "서귀포의료원",
        location: 5,
      },
      {
        name: "Sokcho Medical Center",
        local: "속초의료원",
        location: 6,
      },
      {
        name: "Kangwon National University Hospital",
        local: "강원대학교병원",
      },
    ],
  },
];

export default function ProgressSection({ c }) {
  const { i18n } = useTranslation();
  const language = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "ru"
  ).split("-")[0];

  const t = pilotCopy[language] || pilotCopy.ru;

  const partners = [
    {
      name: "Incheon Medical Center",
      src: "/partners/Incheon_Medical_Center_white.png",
    },
    {
      name: "Inuulitsivik Health Centre",
      src: "/partners/Inuulitsivik_Health_Centre_white.png",
    },
    {
      name: "Jiahui International Hospital",
      src: "/partners/Jiahui_International_Hospital_white.png",
    },
    {
      name: "Kangwon National University Hospital",
      src: "/partners/Kangwon_National_University_Hospital_white.png",
    },
    {
      name: "Qinghai Cardiovascular Hospital",
      src: "/partners/Qinghai_Cardiovascular_Hospital_white.png",
    },
    {
      name: "Seogwipo Medical Center",
      src: "/partners/Seogwipo_Medical_Center_white.png",
    },
    {
      name: "SinoUnited Health",
      src: "/partners/SinoUnited_Health_white.png",
    },
    {
      name: "Sioux Lookout Meno Ya Win Health Centre",
      src: "/partners/Sioux_Lookout_Meno_Ya_Win_Health_Centre_white.png",
    },
    {
      name: "Weeneebayko Area Health Authority",
      src: "/partners/Weeneebayko_Area_Health_Authority_white.png",
    },
  ];

  return (
    <section className="section wrap progress-section" id="progress">
      <div className="section-heading">
        <p className="eyebrow">{c.tractionTag}</p>
        <div className="heading-row">
          <h2>{c.tractionTitle}</h2>
          <p>{c.tractionIntro}</p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Globe2
          size={25}
          aria-hidden="true"
          className="shrink-0 text-[#c3a0ff]"
        />
        <h3 className="text-xl font-medium text-[#f2f0f7]">
          {t.title}
        </h3>
        <p className="text-sm text-[#aaa6b8] lg:ml-auto">
          {t.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {pilotCountries.map((country, index) => (
          <article
            key={country.code}
            className="min-w-0 rounded-2xl border border-white/10 bg-[#111119] p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-5">
              <h3 className="text-2xl font-medium text-[#f2f0f7]">
                {t.countries[index]}
              </h3>

              <span
                className="flex shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                <Image
                  src={`/flag/${
                    {
                      CN: "china",
                      CA: "canada",
                      KR: "kr",
                    }[country.code]
                  }.png`}
                  alt=""
                  width={40}
                  height={28}
                  className="h-7 w-10 object-contain"
                />
              </span>
            </div>

            <ul className="m-0 list-none divide-y divide-white/10 p-0">
              {country.clinics.map((clinic) => (
                <li
                  key={clinic.name}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <p className="m-0 break-words text-sm font-medium leading-relaxed text-[#f2f0f7]">
                    {clinic.name}
                  </p>

                  {clinic.local && (
                    <p
                      lang={country.code === "CN" ? "zh" : "ko"}
                      className="mb-0 mt-1 break-words text-sm leading-relaxed text-[#aaa6b8]"
                    >
                      {clinic.local}
                    </p>
                  )}

                  {clinic.location !== undefined && (
                    <p className="mb-0 mt-1 text-xs leading-relaxed text-[#aaa6b8]">
                      {t.locations[clinic.location]}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="source-note">{c.pilotNote}</p>

      {/* <div className="award-panel">
        <p className="eyebrow">{c.award}</p>
        <strong>$18,000</strong>
        <p>{c.places}</p>
      </div> */}

      <div className="funding">
        <div className="funding-intro">
          <p className="eyebrow">BACKED BY BELIEF</p>
          <h2>{c.funding}</h2>
        </div>

        <div className="funding-data">
          <div className="funding-row">
            <div>
              <p className="funding-text">
                <span className="status-dot" />
                {c.grants}
              </p>
              <strong>$25,000</strong>
            </div>
            <div className="funding-logos">
              <span>MEDPRIX</span>
              <span>HealthBay</span>
              <span>+MediSense</span>
            </div>
          </div>

          <div className="funding-row pending-funding">
            <div>
              <p>
                <span className="pending-dot" />
                {c.progress}
              </p>
              <strong>$125,000</strong>
              <small>{c.progressNote}</small>
            </div>
            <div className="funding-logos">
              <span>WOMENA</span>
              <span>
                spade <small>ventures</small>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="partners">
        <p>{c.partners}</p>
        <PartnersMarquee>
          {partners.map((partner) => (
            <span className="partner-item" key={partner.src}>
              <Image
                src={partner.src}
                alt=""
                width={40}
                height={40}
              />
              <span>{partner.name}</span>
            </span>
          ))}
        </PartnersMarquee>
      </div>
    </section>
  );
}