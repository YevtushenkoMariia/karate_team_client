import { useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  Clock3,
  CircleHelp,
  Mail,
  Search,
  Settings,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

import Avatar from "@/shared/components/Avatar";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import FormField from "@/shared/components/FormField";
import PageShell from "@/shared/components/PageShell";
import TextareaField from "@/shared/components/TextareaField";

const COLORS = [
  { name: "Білий", token: "--white", value: "#fafafa" },
  { name: "Світлий сірий", token: "--light-grey", value: "#f5f5f5" },
  { name: "Додатковий світлий", token: "--dark-white", value: "#f5f5f5" },
  { name: "Сірий", token: "--grey", value: "#e7e7e7" },
  { name: "Текст другорядний", token: "--dark-grey", value: "#666c72" },
  { name: "Текст приглушений", token: "--medium-black", value: "#596169" },
  { name: "Чорнильний", token: "--black", value: "#051228" },
  { name: "Основний червоний", token: "--red", value: "#dc1c33" },
  { name: "Червоний hover", token: "--middle-red", value: "#c71b2b" },
  { name: "Темний червоний", token: "--dark-red", value: "#950d1d" },
  { name: "Рожевий", token: "--pink", value: "#f89dae" },
  { name: "Світлий рожевий", token: "--light-pink", value: "#ffccd6" },
  { name: "Рожевий фон", token: "--bg-light-pink", value: "#fff5f6" },
  { name: "Основний зелений", token: "--green", value: "#4d6323" },
  { name: "Світлий зелений", token: "--light-green", value: "#819638" },
  {
    name: "Дуже світлий зелений",
    token: "--super-light-green",
    value: "#f0f5f0",
  },
] as const;

const ICONS = [
  { label: "Профіль", Icon: UserRound },
  { label: "Групи", Icon: UsersRound },
  { label: "Плани", Icon: CalendarDays },
  { label: "Активність", Icon: Activity },
  { label: "Повідомлення", Icon: Mail },
  { label: "Сповіщення", Icon: Bell },
  { label: "Налаштування", Icon: Settings },
  { label: "Допомога", Icon: CircleHelp },
  { label: "Безпека", Icon: ShieldCheck },
  { label: "Пошук", Icon: Search },
] as const;

function Section({
  id,
  number,
  title,
  description,
  children,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="space-y-4">
      <div className="flex items-start gap-3">
        <span className="mt-1 font-mono text-xs font-semibold text-(--red)">
          {number}
        </span>
        <div>
          <h2 id={`${id}-title`} className="text-section-title">
            {title}
          </h2>
          <p className="mt-1 text-small text-(--dark-grey)">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function UiIdentity() {
  const [sampleInput, setSampleInput] = useState("");
  const [sampleMessage, setSampleMessage] = useState("");
  const [sampleDate, setSampleDate] = useState("");
  const [sampleTime, setSampleTime] = useState("");
  const [isToggleSelected, setIsToggleSelected] = useState(true);

  return (
    <PageShell title="UI Identity List">
      <div className="mx-auto max-w-[1440px] space-y-10">
        <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:gap-10 lg:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-(--red) uppercase">
              Karate Team · інтерфейс
            </p>
            <p className="mt-3 text-body">
              Каталог наявних візуальних рішень: кольорів, шрифтів, станів
              елементів та іконок. Зразки використовують компоненти й токени
              проєкту.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--super-light-green) px-4 py-2 text-small-bold text-(--green)">
            <Check aria-hidden="true" className="h-4 w-4" />
            ADMIN only
          </span>
        </Card>

        <Section
          id="colors"
          number="01"
          title="Кольорова палітра"
          description="Основні кольори з CSS theme; наведення показує точне значення токена."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {COLORS.map((color) => (
              <div
                key={color.token}
                className="group rounded-2xl border border-(--grey) bg-(--white) p-3 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0"
                title={`${color.token}: ${color.value}`}
              >
                <div
                  className="h-14 rounded-xl border border-(--grey)/70"
                  style={{ backgroundColor: `var(${color.token})` }}
                />
                <p className="mt-3 truncate text-small-bold text-(--black)">
                  {color.name}
                </p>
                <p className="mt-1 font-mono text-xs text-(--dark-grey)">
                  {color.value}
                </p>
                <p className="mt-1 font-mono text-[10px] text-(--dark-grey)">
                  var({color.token})
                </p>
              </div>
            ))}
          </div>
          <Card className="p-4">
            <p className="text-small-bold text-(--black)">Похідні UI-токени</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-(--active-nav-bg) px-3 py-1.5 text-(--dark-red)">
                Активна навігація
              </span>
              <span className="rounded-full bg-(--hover-nav-bg) px-3 py-1.5 text-(--black)">
                Hover навігації
              </span>
              <span className="rounded-full border border-(--border-soft) px-3 py-1.5 text-(--dark-grey)">
                М’яка рамка
              </span>
              <span className="rounded-full bg-(--avatar-bg) px-3 py-1.5 text-(--green)">
                Фон аватарки
              </span>
            </div>
          </Card>
        </Section>

        <Section
          id="typography"
          number="02"
          title="Типографіка"
          description="Заголовки й текст використовують Montserrat; розмір адаптується до ширини екрана для назви сторінки."
        >
          <Card className="divide-y divide-(--grey) p-4 sm:p-6">
            <div className="pb-5">
              <p className="text-display text-(--red)">404</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Великі числа · Montserrat · 60 px · bold · колір від місця
              </p>
            </div>
            <div className="py-5">
              <p className="text-page-title">Заголовок сторінки</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat · 24 px, від 640 px — 30 px · bold
              </p>
            </div>
            <div className="py-5">
              <p className="text-modal-title">Заголовок модального вікна</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat · 24 px · bold
              </p>
            </div>
            <div className="py-5">
              <p className="text-section-title">Заголовок секції</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat · 20 px · semibold
              </p>
            </div>
            <div className="py-5">
              <p className="text-body">Основний текст інтерфейсу</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat · 16 px · regular
              </p>
            </div>
            <div className="grid gap-4 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-caption">Підпис і допоміжний текст</p>
                <p className="mt-1 text-xs text-(--dark-grey)">14 px</p>
              </div>
              <div>
                <p className="text-label">Мітка поля</p>
                <p className="mt-1 text-xs text-(--dark-grey)">12 px</p>
              </div>
              <div>
                <p className="text-button text-(--black)">Текст кнопки</p>
                <p className="mt-1 text-xs text-(--dark-grey)">
                  16 px · semibold
                </p>
              </div>
              <div>
                <p className="text-wordmark">Karate Team</p>
                <p className="mt-1 text-xs text-(--dark-grey)">
                  Напис бренду · 14 px · bold
                </p>
              </div>
            </div>
            <p className="pt-4 text-xs text-(--dark-grey)">
              Montserrat — єдиний шрифт проєкту: заголовки й основний текст,
              товщини 400, 500, 600 і 700.
            </p>
          </Card>
        </Section>

        <Section
          id="buttons"
          number="03"
          title="Кнопки та стани"
          description="Наведення на зразки показує hover; клавіатурний фокус — Tab. Кнопки також можна натискати."
        >
          <Card className="p-4 sm:p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {(
                [
                  ["primary", "Primary"],
                  ["secondary", "Secondary"],
                  ["outline", "Outline"],
                  ["ghost", "Ghost"],
                ] as const
              ).map(([variant, label]) => (
                <div
                  key={variant}
                  className="flex flex-col gap-3 rounded-2xl border border-(--grey) p-4"
                >
                  <p className="text-small-bold text-(--black)">{label}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant={variant} size="sm">
                      Наведи / натисни
                    </Button>
                    <Button variant={variant} size="sm" disabled>
                      Disabled
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-(--grey) pt-5">
              <Button
                size="sm"
                icon={<Mail aria-hidden="true" className="h-4 w-4" />}
              >
                З іконкою
              </Button>
              <Button size="sm" isLoading loadingLabel="Завантаження">
                Збереження
              </Button>
              <button
                type="button"
                aria-pressed={isToggleSelected}
                onClick={() => setIsToggleSelected((selected) => !selected)}
                className={`rounded-full px-4 py-2 text-small-bold transition ${
                  isToggleSelected
                    ? "bg-(--red) text-(--white)"
                    : "bg-(--grey)/40 text-(--dark-grey) hover:text-(--red)"
                }`}
              >
                {isToggleSelected ? "Вибрано" : "Не вибрано"}
              </button>
              <span className="text-xs text-(--dark-grey)">
                За замовчуванням — primary, розмір md; підтримуються sm і md.
                Перемикач показує вибраний стан із форми підтримки.
              </span>
            </div>
          </Card>
        </Section>

        <Section
          id="fields"
          number="04"
          title="Поля введення"
          description="Зразки інтерактивні: спробуй фокус, введення, помилку та disabled."
        >
          <Card className="grid gap-6 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Text field
                </p>
                <FormField
                  id="identity-name"
                  placeholder="Наприклад, Марія"
                  value={sampleInput}
                  onChange={(event) => setSampleInput(event.target.value)}
                  aria-label="Ім'я"
                  icon={<UserRound aria-hidden="true" className="h-5 w-5" />}
                />
              </div>
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Поле з помилкою
                </p>
                <FormField
                  id="identity-email"
                  type="email"
                  placeholder="name@example.com"
                  value=""
                  onChange={() => undefined}
                  aria-label="Електронна пошта"
                  error="Перевірте формат адреси"
                />
              </div>
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Disabled field
                </p>
                <FormField
                  id="identity-disabled"
                  placeholder="Недоступне для редагування"
                  value=""
                  onChange={() => undefined}
                  aria-label="Недоступне для редагування"
                  disabled
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Дата з календарем
                </p>
                <FormField
                  id="identity-date"
                  type="date"
                  value={sampleDate}
                  onChange={(event) => setSampleDate(event.target.value)}
                  aria-label="Оберіть дату"
                  icon={<CalendarDays aria-hidden="true" className="h-5 w-5" />}
                />
                <p className="mt-1 px-2 text-xs text-(--dark-grey)">
                  Відкриває календар браузера; формат дати локалізується.
                </p>
              </div>
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Час із time-picker
                </p>
                <FormField
                  id="identity-time"
                  type="time"
                  value={sampleTime}
                  onChange={(event) => setSampleTime(event.target.value)}
                  aria-label="Оберіть час"
                  icon={<Clock3 aria-hidden="true" className="h-5 w-5" />}
                />
                <p className="mt-1 px-2 text-xs text-(--dark-grey)">
                  Вибір часу через системний контрол, без ручного набору.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-small-bold text-(--black)">Textarea</p>
                <TextareaField
                  id="identity-message"
                  label="Повідомлення"
                  hint="Підказка під полем"
                  placeholder="Введіть текст…"
                  rows={4}
                  value={sampleMessage}
                  onChange={(event) => setSampleMessage(event.target.value)}
                />
              </div>
              <div className="rounded-2xl bg-(--light-grey) p-4 text-xs leading-relaxed text-(--dark-grey)">
                Поля мають заокруглення 16 px, світлий сірий фон і червону рамку
                під час фокусу. Помилка показується червоним текстом під полем.
              </div>
            </div>
          </Card>
        </Section>

        <Section
          id="cards"
          number="05"
          title="Картки та контейнери"
          description="Базова Card повторюється в списках і формах; окремі картки додають hover-ефект."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-5">
              <p className="text-small-bold text-(--black)">Базова картка</p>
              <p className="mt-2 text-small text-(--dark-grey)">
                Біла поверхня · рамка 2 px · радіус 20 px · легка тінь.
              </p>
            </Card>
            <Card className="cursor-pointer p-5 transition hover:border-(--red) hover:shadow-md">
              <p className="text-small-bold text-(--black)">
                Картка з hover (наведи)
              </p>
              <p className="mt-2 text-small text-(--dark-grey)">
                Для інтерактивних карток рамка може змінюватися на червону, тінь
                — посилюватися.
              </p>
            </Card>
            <Card className="flex items-center gap-4 p-5 md:col-span-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--avatar-bg) text-(--green)">
                <UsersRound aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-small-bold text-(--black)">
                  Контентна картка з іконкою
                </p>
                <p className="mt-1 text-small text-(--dark-grey)">
                  Круглі іконкові підкладки використовують avatar/background
                  token.
                </p>
              </div>
            </Card>
            <Card className="p-5 md:col-span-2">
              <p className="text-small-bold text-(--black)">Аватарки</p>
              <div className="mt-4 flex flex-wrap items-end gap-5">
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="sm" />
                  <span className="text-xs text-(--dark-grey)">sm · 36 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="md" />
                  <span className="text-xs text-(--dark-grey)">md · 64 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="lg" />
                  <span className="text-xs text-(--dark-grey)">lg · 80 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar size="md" />
                  <span className="text-xs text-(--dark-grey)">
                    Без ініціалів
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="icons"
          number="06"
          title="Іконки"
          description="Основний набір — Lucide React: лінійні іконки, стандартний розмір 20 px, керована товщина штриха."
        >
          <Card className="p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {ICONS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-(--grey) p-3"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-(--dark-grey)"
                    strokeWidth={1.75}
                  />
                  <span className="text-small text-(--black)">{label}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-(--grey) pt-4 text-xs text-(--dark-grey)">
              Для автентифікації також є локальні SVG-іконки: user, mail, lock,
              eye та eye-off.
            </p>
          </Card>
        </Section>

        <p className="pb-2 text-center text-xs text-(--dark-grey)">
          UI Identity List · джерела токенів і компонентів — поточний код
          застосунку.
        </p>
      </div>
    </PageShell>
  );
}
