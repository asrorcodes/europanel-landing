import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const EMAIL = "europanel.uz@gmail.com";
const PHONE = "+998 77 260 07 37";
const UPDATED = "2026-12-31";

type Section = { h: string; p: string[] };
type Doc = { title: string; updated: string; sections: Section[] };

const docs: Record<string, Doc> = {
  uz: {
    title: "Maxfiylik siyosati",
    updated: "Oxirgi yangilanish",
    sections: [
      {
        h: "Biz kimmiz",
        p: [
          "PAWN Factory — zavodlar uchun buyurtmalar, ishlab chiqarish, ombor va mijozlarni boshqarish ilovasi. Uni yakka tartibdagi dasturchi Asrorbek Valiev (O'zbekiston) ishlab chiqaradi va nashr etadi. Ilovadan zavod xodimlari va hamkorlar foydalanadi; akkauntlarni zavodning administratori ochadi. Foydalanuvchilar kiritgan ishchi ma'lumotlar tegishli zavodga tegishli bo'lib, biz ularni faqat xizmat ko'rsatish uchun qayta ishlaymiz.",
        ],
      },
      {
        h: "Qanday ma'lumotlar qayta ishlanadi",
        p: [
          "Akkaunt ma'lumotlari: login, ism-familiya, telefon raqami, rol. Parol faqat shifrlangan (xesh) ko'rinishda saqlanadi.",
          "Ishchi ma'lumotlar: buyurtmalar, mijozlar, to'lovlar, ombor, ishlab chiqarish va xodimlar ish haqi yozuvlari — foydalanuvchilar tizimga o'zlari kiritgan ma'lumotlar.",
          "Texnik ma'lumotlar: serverning xavfsizlik jurnallari (IP-manzil, so'rov vaqti) va qurilmada saqlanadigan kirish tokeni.",
          "Biz reklama, kuzatuv (tracking) yoki analitika xizmatlaridan foydalanmaymiz va ma'lumotlarni sotmaymiz.",
        ],
      },
      {
        h: "AI yordamchi (faqat administrator va kuzatuvchi rollari)",
        p: [
          "Yordamchiga yozilgan savol va u bilan bog'liq buyurtma/mijoz ma'lumotlari javob tayyorlash uchun Google Gemini xizmatiga yuboriladi. Boshqa rollar bu funksiyadan foydalanmaydi.",
        ],
      },
      {
        h: "Saqlash va xavfsizlik",
        p: [
          "Ma'lumotlar bulutdagi serverda (PostgreSQL) saqlanadi va faqat himoyalangan HTTPS ulanish orqali uzatiladi. Kirish rollar bo'yicha cheklangan.",
        ],
      },
      {
        h: "Akkaunt va ma'lumotlarni o'chirish",
        p: [
          `Akkauntni o'chirish yoki ma'lumotlaringizni so'rash/o'chirish uchun ${EMAIL} manziliga yozing yoki ${PHONE} raqamiga qo'ng'iroq qiling. So'rov 30 kun ichida bajariladi. Buxgalteriya va qonunchilik talab qiladigan yozuvlar (to'lovlar, hujjatlar) zarur muddatga saqlanib qolishi mumkin.`,
        ],
      },
      {
        h: "Bolalar",
        p: ["Ilova bolalar uchun mo'ljallanmagan."],
      },
      {
        h: "Aloqa",
        p: [`${EMAIL} · ${PHONE}`],
      },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    updated: "Последнее обновление",
    sections: [
      {
        h: "Кто мы",
        p: [
          "PAWN Factory — приложение для управления заказами, производством, складом и клиентами на заводах. Его разрабатывает и публикует индивидуальный разработчик Asrorbek Valiev (Узбекистан). Приложением пользуются сотрудники заводов и партнёры; учётные записи создаёт администратор завода. Рабочие данные, которые вносят пользователи, принадлежат соответствующему заводу, а мы обрабатываем их только для предоставления сервиса.",
        ],
      },
      {
        h: "Какие данные обрабатываются",
        p: [
          "Данные учётной записи: логин, ФИО, номер телефона, роль. Пароль хранится только в зашифрованном (хеш) виде.",
          "Рабочие данные: заказы, клиенты, платежи, склад, производство и записи по зарплате — информация, которую пользователи вносят в систему сами.",
          "Технические данные: журналы безопасности сервера (IP-адрес, время запроса) и токен входа, хранящийся на устройстве.",
          "Мы не используем рекламу, трекинг и аналитические сервисы и не продаём данные.",
        ],
      },
      {
        h: "AI-помощник (только роли администратора и наблюдателя)",
        p: [
          "Текст вопроса и связанные данные заказа/клиента отправляются в сервис Google Gemini для подготовки ответа. Другие роли эту функцию не используют.",
        ],
      },
      {
        h: "Хранение и безопасность",
        p: [
          "Данные хранятся на облачном сервере (PostgreSQL) и передаются только по защищённому соединению HTTPS. Доступ ограничен по ролям.",
        ],
      },
      {
        h: "Удаление аккаунта и данных",
        p: [
          `Чтобы удалить аккаунт или запросить/удалить свои данные, напишите на ${EMAIL} или позвоните по номеру ${PHONE}. Запрос выполняется в течение 30 дней. Записи, которые обязаны храниться по закону и для бухгалтерии (платежи, документы), могут сохраняться в необходимый срок.`,
        ],
      },
      {
        h: "Дети",
        p: ["Приложение не предназначено для детей."],
      },
      {
        h: "Контакты",
        p: [`${EMAIL} · ${PHONE}`],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated",
    sections: [
      {
        h: "Who we are",
        p: [
          "PAWN Factory is an app for managing orders, production, warehouse and clients in factories. It is developed and published by an individual developer, Asrorbek Valiev (Uzbekistan). It is used by factory staff and partners; accounts are created by the factory administrator. The business data users enter belongs to their factory, and we process it only to provide the service.",
        ],
      },
      {
        h: "What data we process",
        p: [
          "Account data: username, full name, phone number, role. Passwords are stored only in hashed form.",
          "Business data: orders, clients, payments, warehouse, production and payroll records — information that users enter into the system themselves.",
          "Technical data: server security logs (IP address, request time) and a sign-in token stored on the device.",
          "We do not use advertising, tracking or analytics services, and we do not sell data.",
        ],
      },
      {
        h: "AI assistant (administrator and viewer roles only)",
        p: [
          "The text of a question and the related order/client data are sent to Google Gemini to generate an answer. Other roles do not use this feature.",
        ],
      },
      {
        h: "Storage and security",
        p: [
          "Data is stored on a cloud server (PostgreSQL) and transmitted only over secure HTTPS. Access is restricted by role.",
        ],
      },
      {
        h: "Deleting your account and data",
        p: [
          `To delete your account, or to request or delete your data, email ${EMAIL} or call ${PHONE}. Requests are completed within 30 days. Records that must be kept for accounting or legal reasons (payments, documents) may be retained for the required period.`,
        ],
      },
      {
        h: "Children",
        p: ["The app is not intended for children."],
      },
      {
        h: "Contact",
        p: [`${EMAIL} · ${PHONE}`],
      },
    ],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const doc = docs[locale] ?? docs.en;
  return {
    title: `${doc.title} — ${siteConfig.name}`,
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const doc = docs[locale] ?? docs.en;

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-16 sm:py-24">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">{doc.title}</h1>
      <p className="mt-2 text-sm opacity-70">
        {doc.updated}: {UPDATED}
      </p>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-semibold">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-2 leading-relaxed opacity-90">
              {t}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
