import React, { useState, useEffect } from "react"

// base palette
const palette = {
  olive: "#6B7D5C",
  beige: "#EFE9E1",
  beigeDeep: "#E6DED2",
  graphite: "#2B2D31",
  graphiteSoft: "#3A3D45",
}

// bilingual copy and positioning (only plain quotes, no escapes inside)
const copy = {
  en: {
    nav: {
      about: "About",
      system: "System",
      offer: "What you get",
      clients: "For whom",
      booking: "Book",
    },
    hero: {
      title: "I am a certified VIA-Mentor.",
      subtitle:
        "People come to me when they need a solid, tangible result in the fastest and most ecological way. I am a walking idea bank for your realization and I know the path to victory.",
      cta: "Book free diagnostic",
    },
    about: {
      kicker: "Clarity instead of noise",
      title: "How I work",
      text:
        "I do not work with complainers or people who blame everyone around. I give concrete recommendations and simple solutions so you can implement your request in a short time. I do not do long trauma work when you need to move forward. We focus your attention on key actions and measurable results.",
      lines: [
        "I develop your key skills and demanded competencies of the coming decades so you become stronger and more confident in real action.",,
        "I raise your personal caliber and your ability to act fast, decisively and boldly so you take a different place in life and in your field.",,
        "For you this means a strong positioning, a clear conceptual vision of life and fast, tangible growth.",
      ],
    },
    system: {
      kicker: "VIA system",
      title: "Three clear steps",
      blocks: [
        {
          title: "Diagnose",
          text:
            "We fix your Point A, name the real request and see which limits are objective and which are only mental noise.",
        },
        {
          title: "Design",
          text:
            "We translate the goal into two or three concrete steps for the next weeks with simple metrics and deadlines.",
        },
        {
          title: "Do",
          text:
            "You act. We debrief, remove friction and update the route. The focus is always on result, not on process for the sake of process.",
        },
      ],
    },
    offer: {
      kicker: "Free 60 minute diagnostic",
      title: "What you get from the first call",
      text:
        "During the first one hour free diagnostic you receive around six concrete ways to speed up the implementation of your request. You start acting the same day. In two or three months of close mentoring you can close the core request.",
    },
    clients: {
      kicker: "For whom",
      title: "Who this is for",
      text:
        "For strong people who are tired of theory and want a clear path to action. For migrants, creators, entrepreneurs and professionals who feel that they are capable of more but are stuck in chaos and doubt.",
    },
    book: {
      title: "Book your free diagnostic",
      caption:
        "Step 1 - fill the form. Step 2 - confirm with a one time code. Step 3 - choose a time in the calendar.",
      name: "Name",
      email: "Email",
      ig: "Instagram handle",
      tg: "Telegram username",
      tz: "Timezone",
      dt: "Preferred date and time",
      channel: "Channel",
      note: "Short note about your request",
      btnCode: "Request code",
      btnConfirm: "Confirm and send",
      note2:
        "Your data is sent to a Google Form and to a Telegram bot where I receive the request. No spam and no sharing with third parties.",
      otpPlaceholder: "Enter one time code",
      otpInfo: "The code comes to your Telegram or email depending on what you entered.",
    },
    footer: {
      mission:
        "My mission is to grow the well being of society and to launch the energy of action, result and success into the masses.",
      rights: "All rights reserved",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      system: "Система",
      offer: "Что получите",
      clients: "Кому подходит",
      booking: "Запись",
    },
    hero: {
      title: "Я дипломированный VIA-ментор.",
      subtitle:
        "Ко мне обращаются люди, которым нужен твёрдый, осязаемый результат самым быстрым и экологичным путём. Я ходячий банк идей для вашей реализации и я точно знаю путь к победе.",
      cta: "Записаться на бесплатную диагностику",
    },
    about: {
      kicker: "Ясность вместо шума",
      title: "Как я работаю",
      text:
        "Я принципиально не работаю с нытиками и теми, кто винит всех вокруг. Я даю конкретные рекомендации и простые решения, с помощью которых вы реализуете свой запрос в короткие сроки. Я не занимаюсь долгими проработками травм, когда нужно идти вперёд. Мы фокусируем внимание на ключевых действиях и измеримом результате.",
      lines: [
        "Я развиваю самые важные навыки и востребованные компетенции человека ближайших десятилетий.",
        "Я повышаю калибр личности и способность действовать быстро, решительно и смело.",
        "Ты формируешь новое сильное позиционирование и концептуальное видение жизни для быстрого роста.",
      ],
    },
    system: {
      kicker: "Система VIA",
      title: "Три понятных шага",
      blocks: [
        {
          title: "Диагностика",
          text:
            "Фиксируем Точку А, формулируем настоящий запрос, отделяем реальные ограничения от ментального шума.",
        },
        {
          title: "Дизайн",
          text:
            "Переводим цель в два или три конкретных шага на ближайшие недели с понятными метриками и сроками.",
        },
        {
          title: "Действие",
          text:
            "Ты действуешь. Мы делаем разбор, снимаем трение и обновляем маршрут. Фокус всегда на результате, а не на процессе ради процесса.",
        },
      ],
    },
    offer: {
      kicker: "Бесплатная диагностика 60 минут",
      title: "Что ты получаешь уже на первой встрече",
      text:
        "За час бесплатной диагностики ты получаешь около шести конкретных решений, как ускориться в реализации своего запроса. В этот же день ты начинаешь действовать. А за два-три месяца плотной работы закрываешь основную задачу.",
    },
    clients: {
      kicker: "Кому подходит",
      title: "Для кого это",
      text:
        "Для сильных людей, которым надоела теория и нужен понятный путь к действию. Для мигрантов, творцов, предпринимателей и специалистов, которые чувствуют, что могут больше, но застряли в хаосе и сомнениях.",
    },
    book: {
      title: "Запишись на бесплатную диагностику",
      caption:
        "Шаг 1 - заполни форму. Шаг 2 - подтверди одноразовым кодом. Шаг 3 - выбери время в календаре.",
      name: "Имя",
      email: "Email",
      ig: "Ник в Instagram",
      tg: "Ник в Telegram",
      tz: "Часовой пояс",
      dt: "Желаемая дата и время",
      channel: "Канал связи",
      note: "Кратко о запросе",
      btnCode: "Запросить код",
      btnConfirm: "Подтвердить и отправить",
      note2:
        "Данные уходят в Google форму и Telegram-боту, где я вижу заявку. Никакого спама и передачи третьим лицам.",
      otpPlaceholder: "Введи одноразовый код",
      otpInfo: "Код приходит в твой Telegram или на email в зависимости от указанных данных.",
    },
    footer: {
      mission:
        "Моя миссия - рост благосостояния общества и запуск в массы энергии действия, результативности и успеха.",
      rights: "Все права защищены",
    },
  },
}

// integration config placeholders
const INTEGRATIONS = {
  googleFormId: "REPLACE_WITH_GOOGLE_FORM_ID",
  googleFields: {
    name: "entry.1111111111",
    email: "entry.2222222222",
    instagram: "entry.3333333333",
    telegram: "entry.4444444444",
    timezone: "entry.5555555555",
    datetimeLocal: "entry.6666666666",
    channel: "entry.7777777777",
    note: "entry.8888888888",
  },
  telegramWebhook: "https://your-server.example.com/telegram-webhook",
  telegramUser: "Alyenka_Z",
  calendlyUrl: "https://calendly.com/your-handle/diagnostic-60",
  calcomUrl: "https://cal.com/your-handle/diagnostic-60",
}

function Section({ id, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
      {children}
    </section>
  )
}

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full opacity-40 blur-3xl" style={{ background: palette.olive }} />
      <div className="absolute right-[-120px] top-20 h-[22rem] w-[22rem] rounded-full opacity-30 blur-3xl" style={{ background: palette.beigeDeep }} />
      <div className="absolute bottom-[-140px] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl" style={{ background: palette.graphiteSoft }} />
    </div>
  )
}

function BookingForm({ lang }) {
  const t = copy[lang].book
  const [provider, setProvider] = useState("calendly")
  const [tz, setTz] = useState("America/Los_Angeles")
  const [dt, setDt] = useState("")
  const [messageInfo, setMessageInfo] = useState("")

  function formatDateParts(raw) {
    if (!raw) return { dateLabel: "", timeLabel: "" }
    const parts = raw.split("T")
    if (parts.length !== 2) return { dateLabel: raw, timeLabel: "" }
    const date = parts[0]
    const time = parts[1].slice(0, 5)
    const dParts = date.split("-")
    if (dParts.length !== 3) return { dateLabel: date, timeLabel: time }
    const year = dParts[0]
    const month = dParts[1]
    const day = dParts[2]
    const dateLabelRu = day + "." + month + "." + year
    const dateLabelEn = year + "-" + month + "-" + day
    return {
      dateLabel: lang === "ru" ? dateLabelRu : dateLabelEn,
      timeLabel: time,
    }
  }

  function buildText() {
    const base = formatDateParts(dt)
    if (!base.dateLabel || !base.timeLabel) return ""
    if (lang === "ru") {
      return (
        "Здравствуйте, Алёна! Я хочу записаться на безоплатную диагностику " +
        base.dateLabel +
        " в " +
        base.timeLabel +
        " (часовой пояс: " +
        tz +
        ")."
      )
    }
    return (
      "Hello Alena! I would like to book a free diagnostic on " +
      base.dateLabel +
      " at " +
      base.timeLabel +
      " (time zone: " +
      tz +
      ")."
    )
  }

  const previewText = buildText()

  function openTelegram() {
    if (!dt) {
      setMessageInfo(lang === "ru" ? "Сначала выбери дату и время." : "Please choose date and time first.")
      return
    }
    const text = buildText()
    if (!text) {
      setMessageInfo(lang === "ru" ? "Проверь корректность даты." : "Check the date format.")
      return
    }
    const baseUrl = "https://t.me/" + INTEGRATIONS.telegramUser
    const url = baseUrl + "?text=" + encodeURIComponent(text)
    if (typeof window !== "undefined") {
      window.open(url, "_blank")
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid gap-3 rounded-2xl border border-white/40 bg-white/80 p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 text-xs text-[color:var(--graphiteSoft)]">
          <div className="flex flex-col gap-1">
            <span>{t.tz}</span>
            <select
              value={tz}
              onChange={function (e) {
                setTz(e.target.value)
              }}
              className="h-10 rounded-lg border border-[color:var(--graphiteSoft)]/30 bg-white px-2 text-xs focus:border-[color:var(--olive)]"
            >
              <option value="America/Los_Angeles">America/Los_Angeles</option>
              <option value="America/Denver">America/Denver</option>
              <option value="America/Chicago">America/Chicago</option>
              <option value="America/New_York">America/New_York</option>
              <option value="Europe/Moscow">Europe/Moscow</option>
              <option value="Europe/London">Europe/London</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span>{t.dt}</span>
            <input
              value={dt}
              onChange={function (e) {
                setDt(e.target.value)
              }}
              name="dt"
              type="datetime-local"
              className="h-10 rounded-lg border border-[color:var(--graphiteSoft)]/30 bg-white px-2 text-xs focus:border-[color:var(--olive)]"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[color:var(--graphiteSoft)]/20 bg-[color:var(--beigeDeep)]/40 p-3">
          <div className="mb-1 text-xs font-semibold text-[color:var(--graphite)]">
            {lang === "ru" ? "Предпросмотр сообщения" : "Message preview"}
          </div>
          <p className="text-xs text-[color:var(--graphiteSoft)] whitespace-pre-line min-h-[3.2rem]">
            {previewText || (lang === "ru" ? "После выбора даты появится текст сообщения для Telegram." : "After you choose date and time you will see the Telegram message here.")}
          </p>
        </div>

        <button
          type="button"
          onClick={openTelegram}
          className="mt-1 h-11 rounded-xl border border-[color:var(--graphite)] bg-[color:var(--graphite)] px-4 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.01]"
        >
          {lang === "ru" ? "Открыть Telegram с сообщением" : "Open Telegram with message"}
        </button>

        {messageInfo && (
          <p className="mt-1 text-xs text-[color:var(--graphiteSoft)]">{messageInfo}</p>
        )}

        <p className="mt-1 text-[10px] text-[color:var(--graphiteSoft)]">{t.note2}</p>
      </div>

      <div className="rounded-2xl border border-white/40 bg-white/60 p-3 shadow-sm">
        <div className="mb-3 flex items-center justify-between text-xs text-[color:var(--graphiteSoft)]">
          <span>{lang === "ru" ? "Календарь" : "Calendar"}</span>
          <select
            value={provider}
            onChange={function (e) {
              setProvider(e.target.value)
            }}
            className="rounded-md border border-[color:var(--graphiteSoft)]/40 bg-white px-2 py-1 text-xs"
          >
            <option value="calendly">Calendly</option>
            <option value="calcom">Cal.com</option>
          </select>
        </div>
        <div className="overflow-hidden rounded-xl border border-[color:var(--graphiteSoft)]/20 bg-[color:var(--beigeDeep)]/40">
          {provider === "calendly" ? (
            <iframe title="Calendly" src={INTEGRATIONS.calendlyUrl} className="h-[520px] w-full" />
          ) : (
            <iframe title="Cal.com" src={INTEGRATIONS.calcomUrl} className="h-[520px] w-full" />
          )}
        </div>
      </div>
    </div>
  )
}

export default function ViaMentorLanding() {
  const [lang, setLang] = useState("ru")
  const t = copy[lang]
  const heroImg =
    "https://raw.githubusercontent.com/AlenaSprite/VIA-Foto/163855096623ee2fafd0cb9afc67de5c192767cf/Gemini_Generated_Image_fmf129fmf129fmf1.jpg"

  return (
    <div
      className="min-h-screen bg-[color:var(--beige)] text-[color:var(--graphite)]"
      style={{
        "--olive": palette.olive,
        "--beige": palette.beige,
        "--beigeDeep": palette.beigeDeep,
        "--graphite": palette.graphite,
        "--graphiteSoft": palette.graphiteSoft,
      }}
    >
      <HeroBackground />

      <nav className="sticky top-0 z-30 border-b border-white/30 bg-[color:var(--beige)]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div
              className="h-8 w-8 rounded-xl"
              style={{
                background: "linear-gradient(135deg, var(--olive), var(--graphite))",
                boxShadow: "0 0 0 1px rgba(0,0,0,0.06)",
              }}
            />
            <div className="text-xs font-semibold tracking-wide text-[color:var(--graphite)]">VIA Mentor</div>
          </div>
          <div className="hidden items-center gap-5 text-xs md:flex">
            <a href="#about" className="hover:text-[color:var(--olive)]">
              {t.nav.about}
            </a>
            <a href="#system" className="hover:text-[color:var(--olive)]">
              {t.nav.system}
            </a>
            <a href="#offer" className="hover:text-[color:var(--olive)]">
              {t.nav.offer}
            </a>
            <a href="#clients" className="hover:text-[color:var(--olive)]">
              {t.nav.clients}
            </a>
            <a href="#booking" className="hover:text-[color:var(--olive)]">
              {t.nav.booking}
            </a>
          </div>
          <button
            onClick={function () {
              setLang(lang === "ru" ? "en" : "ru")
            }}
            className="rounded-full border border-[color:var(--graphiteSoft)]/40 bg-white/80 px-3 py-1 text-xs font-semibold text-[color:var(--graphite)] shadow-sm"
          >
            {lang === "ru" ? "RU | EN" : "EN | RU"}
          </button>
        </div>
      </nav>

      <Section id="hero">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-3xl opacity-60 blur-2xl"
              style={{ background: "radial-gradient(circle at 20% 0, var(--olive), transparent 60%)" }}
            />
            <img
              src={heroImg}
              alt="Alena Grigoreva portrait"
              className="relative z-10 aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center rounded-full border border-[color:var(--graphiteSoft)]/30 bg-white/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[color:var(--graphiteSoft)]">
              VIA Mentor
            </div>
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[color:var(--graphite)] md:text-4xl">
              {t.hero.title}
            </h1>
            <p className="mb-6 text-sm leading-relaxed text-[color:var(--graphiteSoft)] md:text-[15px]">
              {t.hero.subtitle}
            </p>
            <a
              href="#booking"
              className="inline-flex h-11 items-center rounded-full border border-[color:var(--olive)] bg-[color:var(--olive)] px-5 text-xs font-semibold uppercase tracking-wide text-white shadow-md"
            >
              {t.hero.cta}
            </a>
          </div>
        </div>
      </Section>

      <Section id="about">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[color:var(--olive)]">
              {t.about.kicker}
            </div>
            <h2 className="mb-3 text-2xl font-bold text-[color:var(--graphite)] md:text-3xl">
              {t.about.title}
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-[color:var(--graphiteSoft)] md:text-[15px]">
              {t.about.text}
            </p>
            <div className="space-y-2 text-sm text-[color:var(--graphite)]">
              {t.about.lines.map(function (line, i) {
                return <p key={i}>{line}</p>
              })}
            </div>
          </div>
          <div className="rounded-2xl border border-white/40 bg-white/70 p-4 text-xs text-[color:var(--graphiteSoft)] shadow-sm">
            <p className="mb-2 font-semibold">{lang === "ru" ? "Формат работы" : "Format"}</p>
            <p className="mb-2">
              {lang === "ru"
                ? "Онлайн, индивидуально. Я работаю в двух форматах: персональный проект и менторское сопровождение."
                : "Online, individual. I work in two formats: personal project and ongoing mentoring."}
            </p>
            <p className="mb-1 font-semibold">{lang === "ru" ? "Продолжительность" : "Duration"}</p>
            <p>
              {lang === "ru"
                ? "Первая диагностика 60 минут. Персональный проект включает распаковку личности и карту ресурсов. Менторство длится два-три месяца и включает развитие hard и soft skills, mindset роста и расширение сознания."
                : "First diagnostic is 60 minutes. The personal project includes identity decoding and a resource map. Mentoring lasts two to three months and develops hard and soft skills, a growth mindset and expanded awareness."}
            </p>
          </div>
        </div>
      </Section>

      <Section id="system">
        <div className="mb-6 text-[10px] uppercase tracking-[0.2em] text-[color:var(--olive)]">
          {t.system.kicker}
        </div>
        <h2 className="mb-3 text-2xl font-bold text-[color:var(--graphite)] md:text-3xl">
          {t.system.title}
        </h2>
        <div className="mb-6">
          <img
            src="https://raw.githubusercontent.com/AlenaSprite/VIA-Foto/main/three_steps.jpg"
            alt="Three VIA steps"
            className="w-full rounded-2xl border border-white/40 shadow-sm mb-6"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {t.system.blocks.map(function (block, i) {
            return (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl border border-white/40 bg-white/80 p-4 text-sm text-[color:var(--graphiteSoft)] shadow-sm"
              >
                <div className="mb-2 text-xs font-semibold text-[color:var(--graphite)]">{block.title}</div>
                <p className="text-[13px] leading-relaxed">{block.text}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section id="offer">
        <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[color:var(--olive)]">
          {t.offer.kicker}
        </div>
        <h2 className="mb-3 text-2xl font-bold text-[color:var(--graphite)] md:text-3xl">
          {t.offer.title}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[color:var(--graphiteSoft)] md:text-[15px]">
          {t.offer.text}
        </p>
      </Section>

      <Section id="clients">
        <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[color:var(--olive)]">
          {t.clients.kicker}
        </div>
        <h2 className="mb-3 text-2xl font-bold text-[color:var(--graphite)] md:text-3xl">
          {t.clients.title}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[color:var(--graphiteSoft)] md:text-[15px]">
          {t.clients.text}
        </p>
      </Section>

      <Section id="booking">
        <h2 className="mb-3 text-2xl font-bold text-[color:var(--graphite)] md:text-3xl">
          {t.book.title}
        </h2>
        <p className="mb-5 max-w-2xl text-sm text-[color:var(--graphiteSoft)] md:text-[15px]">
          {t.book.caption}
        </p>
        <BookingForm lang={lang} />
      </Section>

      <footer className="border-t border-white/40 bg-[color:var(--beige)]/90 py-6 text-center text-[11px] text-[color:var(--graphiteSoft)]">
        <div className="mx-auto max-w-4xl px-4">
          <p className="mb-1">{t.footer.mission}</p>
          <p>
            © {new Date().getFullYear()} VIA Mentor. {t.footer.rights}.
          </p>
        </div>
      </footer>
    </div>
  )
}
