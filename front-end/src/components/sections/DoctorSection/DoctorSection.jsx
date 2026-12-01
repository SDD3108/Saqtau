"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Button } from "@/src/ui/button";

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
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const imageLang = lang == "kk" || lang == "kz" ? "kz" : lang == "ru" ? "ru" : "en";
  return (
    <section id="saqtau-dr" className="section wrap">
      <p className="eyebrow">03 / SAQTAU DR.</p>
      <div className="heading-row">
        <h2>{t[0]}</h2>
        <p>{t[1]}</p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
      <Button className="primary-btn" asChild>
        <a href="/support">{t[2]}</a>
      </Button>
      <a className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/15 px-5 py-3 text-sm font-semibold hover:bg-white/5" href="https://doctor.saqtauai.com">
        {d.login}
      </a>
      <span className="text-sm text-[#ada8ba]">{d.only}</span>
      </div>
      <p className="screen-note">{t[9]}</p>
      <Image
        className="mt-8 block h-auto w-full rounded-2xl border border-white/15"
        src={`/screens/dashboard_${imageLang}.svg`}
        width={1003}
        height={704}
        alt="Saqtau Dr. dashboard"
      />
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {t.slice(3, 7).map((title, i) => (
          <article key={i} className="flex min-w-0 flex-col rounded-2xl border border-white/15 bg-[#12111a] p-6">
            <small className="mb-5 font-mono text-xs tracking-widest text-[#c5a3ff]">0{i + 1}</small>
            <h3 className="text-xl leading-snug text-[#f4f2f7]">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#ada8ba]">{d.body[i]}</p>
            <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
              {i == 0 ? (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#e1f4eb] text-[#168b6a]">
                    <Icon name="yes" />
                    {d.badges[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#faf0da] text-[#9d690d]">{d.badges[1]}</span>
                </>
              ) : i === 1 ? (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#eee5ff] text-[#6336a9]">
                    <Icon name="waiting" />
                    {d.badges[2]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#e1f4eb] text-[#168b6a]">
                    <Icon name="yes" />
                    {d.badges[3]}
                  </span>
                </>
              ) : i === 2 ? (
                ["yes", "yes", "no", "yes", "dot"].map((x, j) => (
                  <span key={j} className={`inline-flex size-8 items-center justify-center rounded-lg ${x === "yes" ? "bg-[#e1f4eb]" : x === "no" ? "bg-[#fff1f2]" : "bg-[#dddce3]"}`}>
                    <Icon name={x} />
                  </span>
                ))
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#eee5ff] text-[#6336a9]">
                    <Icon name="recomendations" />
                    {d.badges[4]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs leading-tight bg-[#dddce3] text-[#494453]">
                    <Icon name="readed" />
                    {d.badges[5]}
                  </span>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-9 grid items-center gap-8 rounded-2xl border border-white/15 bg-[#12111a] p-6 md:grid-cols-2 md:p-8">
        <div>
          <h2>{t[7]}</h2>
          <p className="mt-5 text-base leading-relaxed text-[#ada8ba]">{t[8]}</p>
        </div>
        <Image className="h-auto w-full rounded-xl" src="/showcase/chart.svg" width={561} height={328} alt={t[7]} />
      </div>
      <div className="mt-9 rounded-2xl border border-white/15 bg-[#12111a] p-6 sm:p-8">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#c5a3ff]">{d.title}</h3>
        <ol className="mt-6 flex list-none flex-wrap items-center gap-3 p-0">
          {d.steps.map((step, i) => (
            <li key={i} className="flex items-center gap-3"><span className={`rounded-full px-4 py-2 text-sm ${i === d.steps.length - 1 ? "bg-[#c5a3ff] font-semibold text-[#1a102c]" : "bg-[#24212f] text-[#d1ccdb]"}`}>{step}</span>{i < d.steps.length - 1 && <span aria-hidden="true" className="text-[#ada8ba]">→</span>}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
