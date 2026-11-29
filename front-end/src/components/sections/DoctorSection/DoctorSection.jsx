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
    "Врач → «Сделайте скан»",
    "Врач → лечение",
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
const details = {
  ru: {
    login: "Войти в Saqtau Dr.",
    only: "Только для врачей и медицинских учреждений",
    body: [
      "Каждый скан в режиме Clinic сам появляется в карточке — с пометкой относительно личной нормы.",
      "Одна кнопка — и пациенту приходит пуш. Срок 24 часа, через 2 часа одно напоминание.",
      "Лекарство, доза, время и дни. Пациент отмечает «Выпил», врач видит процент приёма.",
      "Переписка внутри SaqtauAI. Рекомендация закрепляется у пациента на главной.",
    ],
    badges: [
      "В норме",
      "Выше обычного",
      "Ждём",
      "Получен",
      "Рекомендация",
      "прочитано",
    ],
    title: "Подключение пациента — без паролей",
    steps: [
      "Врач добавляет пациента",
      "SMS-приглашение",
      "Телефон + код из SMS",
      "Дата рождения",
      "Согласие клинике",
      "Режим Clinic включён",
    ],
  },
  en: {
    login: "Sign in to Saqtau Dr.",
    only: "For doctors and healthcare institutions only",
    body: [
      "Every Clinic scan appears in the patient record with a personal-baseline indicator.",
      "One button sends a push. The request lasts 24 hours, with one reminder after 2 hours.",
      "Medicine, dose, time and days. Patients log doses and doctors see adherence.",
      "Chat inside SaqtauAI. Recommendations are pinned on the patient’s home screen.",
    ],
    badges: [
      "Normal",
      "Above usual",
      "Waiting",
      "Received",
      "Recommendation",
      "Read",
    ],
    title: "Patient onboarding — no passwords",
    steps: [
      "Doctor adds patient",
      "SMS invitation",
      "Phone + SMS code",
      "Date of birth",
      "Clinic consent",
      "Clinic mode enabled",
    ],
  },
  kk: {
    login: "Saqtau Dr. жүйесіне кіру",
    only: "Тек дәрігерлер мен медициналық мекемелер үшін",
    body: [
      "Clinic өлшеулері жеке қалыпты деңгей белгісімен пациент картасында пайда болады.",
      "Бір батырма push жібереді. Мерзімі 24 сағат, 2 сағаттан кейін бір еске салу.",
      "Дәрі, доза, уақыт және күндер. Пациент қабылдауды белгілейді, дәрігер пайызын көреді.",
      "SaqtauAI ішіндегі чат. Ұсыныс пациенттің басты экранында бекітіледі.",
    ],
    badges: [
      "Қалыпты",
      "Әдеттегіден жоғары",
      "Күтуде",
      "Алынды",
      "Ұсыныс",
      "Оқылды",
    ],
    title: "Пациентті қосу — құпиясөзсіз",
    steps: [
      "Дәрігер пациентті қосады",
      "SMS-шақыру",
      "Телефон + SMS коды",
      "Туған күні",
      "Клиникаға келісім",
      "Clinic режимі қосылды",
    ],
  },
};
function Icon({ name }) {
  return <Image src={`/showcase/${name}.svg`} width={14} height={14} alt="" />;
}
export default function DoctorSection() {
  const { i18n } = useTranslation();
  const t = text[i18n.language] || text.ru;
  const d = details[i18n.language] || details.ru;
  const open = useSiteStore((s) => s.setDemoOpen);
  return (
    <section id="saqtau-dr" className="section wrap dr-section">
      <p className="eyebrow">03 / SAQTAU DR.</p>
      <div className="heading-row">
        <h2>{t[0]}</h2>
        <p>{t[1]}</p>
      </div>
      <Button className="primary-btn" asChild>
        <a href="/support">{t[2]}</a>
      </Button>
      <a className="dr-login-link" href="https://doctor.saqtauai.com">
        {d.login}
      </a>
      <span className="dr-only">{d.only}</span>
      <p className="screen-note">{t[9]}</p>
      <Image
        className="dr-dashboard"
        src="/showcase/dashboard.svg"
        width={1003}
        height={704}
        alt="Saqtau Dr. dashboard"
      />
      <div className="dr-cards">
        {t.slice(3, 7).map((title, i) => (
          <article key={i}>
            <small className="dr-step-number">0{i + 1}</small>
            <h3>{title}</h3>
            <p>{d.body[i]}</p>
            <div className="dr-status-row">
              {i == 0 ? (
                <>
                  <span className="dr-pill green">
                    <Icon name="yes" />
                    {d.badges[0]}
                  </span>
                  <span className="dr-pill amber">{d.badges[1]}</span>
                </>
              ) : i === 1 ? (
                <>
                  <span className="dr-pill purple">
                    <Icon name="waiting" />
                    {d.badges[2]}
                  </span>
                  <span className="dr-pill green">
                    <Icon name="yes" />
                    {d.badges[3]}
                  </span>
                </>
              ) : i === 2 ? (
                ["yes", "yes", "no", "yes", "dot"].map((x, j) => (
                  <span key={j} className={`dr-dose ${x}`}>
                    <Icon name={x} />
                  </span>
                ))
              ) : (
                <>
                  <span className="dr-pill purple">
                    <Icon name="recomendations" />
                    {d.badges[4]}
                  </span>
                  <span className="dr-pill grey">
                    <Icon name="readed" />
                    {d.badges[5]}
                  </span>
                </>
              )}
            </div>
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
      <div className="dr-onboarding">
        <h3>{d.title}</h3>
        <ol>
          {d.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
