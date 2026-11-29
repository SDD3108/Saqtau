"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Button } from "@/src/ui/button";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
const text = {
  ru: [
    "Пациент дома. Врач рядом.",
    "Saqtau Dr. — кабинет врача внутри SaqtauAI. Сканы, лечение и сообщения — в одной карточке.",
    "Подключить клинику",
    "Скан → врачу",
    "Запросить скан",
    "Назначения и напоминания",
    "Чат и рекомендации",
    "Пульс и лечение на одном графике",
    "История показателей и приёма лекарств помогает врачу наблюдать изменения между приёмами.",
    "В разработке · демонстрация интерфейса",
  ],
  en: [
    "Patient at home. Doctor close by.",
    "Saqtau Dr. connects scans, treatment and messages in one patient record.",
    "Connect your clinic",
    "Scans for your doctor",
    "Request a check-in",
    "Treatment and reminders",
    "Chat and recommendations",
    "Pulse and treatment, together",
    "View readings and medication history between visits.",
    "In development · interface preview",
  ],
  kk: [
    "Пациент үйде. Дәрігер жақын.",
    "Saqtau Dr. — өлшеулер, емдеу және хабарламалар бір пациент картасында.",
    "Клиниканы қосу",
    "Өлшеу → дәрігерге",
    "Өлшеуді сұрау",
    "Емдеу және еске салулар",
    "Чат және ұсыныстар",
    "Пульс пен емдеу бір графикте",
    "Қабылдаулар арасындағы көрсеткіштер мен дәрі қабылдау тарихы.",
    "Әзірленуде · интерфейс үлгісі",
  ],
};
export default function DoctorSection() {
  const { i18n } = useTranslation();
  const t = text[i18n.language] || text.ru;
  const open = useSiteStore((s) => s.setDemoOpen);
  return (
    <section id="saqtau-dr" className="section wrap dr-section">
      <p className="eyebrow">03 / SAQTAU DR.</p>
      <div className="heading-row">
        <h2>{t[0]}</h2>
        <p>{t[1]}</p>
      </div>
      <Button className="primary-btn" onClick={() => open(true)}>
        {t[2]}
      </Button>
      <p className="screen-note">{t[9]}</p>
      <Image
        className="dr-dashboard"
        src="/showcase/dashboard.svg"
        width={1003}
        height={704}
        alt="Saqtau Dr. dashboard"
      />
      <div className="dr-cards">
        {t.slice(3, 7).map((x) => (
          <article key={x}>
            <h3>{x}</h3>
            <span>SAQTAU DR.</span>
          </article>
        ))}
      </div>
      <div className="clinic-promo">
        <div>
          <h2>{t[7]}</h2>
          <p>{t[8]}</p>
        </div>
        <Image src="/showcase/chart.svg" width={561} height={328} alt={t[7]} />
      </div>
    </section>
  );
}
