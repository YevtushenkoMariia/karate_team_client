import { useState } from "react";
import {
  Activity,
  ArrowLeft,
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
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import FeaturePlaceholder from "@/shared/components/FeaturePlaceholder";
import FormField from "@/shared/components/FormField";
import KarateLevelBadge from "@/shared/components/KarateLevelBadge";
import PageShell from "@/shared/components/PageShell";
import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";
import Spinner from "@/shared/components/Spinner";
import TextareaField from "@/shared/components/TextareaField";
import { KarateLevel } from "@/shared/domain";
import { useToast } from "@/shared/hooks/useToast";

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

/**
 * Похідні фони: задані через color-mix, тому точного hex немає — лишаємо
 * формулу. Вони вже працюють у меню, смужці тижня й іконкових підкладках.
 */
const DERIVED_COLORS = [
  {
    name: "Активний пункт меню",
    token: "--active-nav-bg",
    value: "світлий рожевий 70% + білий",
  },
  {
    name: "Наведення в меню",
    token: "--hover-nav-bg",
    value: "сірий 40% + білий",
  },
  {
    name: "М'яка рамка",
    token: "--border-soft",
    value: "світлий сірий 80% + другорядний текст 5%",
  },
  {
    name: "Підкладка аватарки",
    token: "--avatar-bg",
    value: "світлий зелений 30% + білий",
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
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="space-y-4">
      <div>
        <h2 id={`${id}-title`} className="text-section-title">
          {title}
        </h2>
        <p className="mt-1 text-small text-(--dark-grey)">{description}</p>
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
  const { showError } = useToast();

  return (
    <PageShell title="Елементи інтерфейсу">
      <div className="mx-auto max-w-[1440px] space-y-10">
        <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:gap-10 lg:p-8">
          <div className="max-w-2xl">
            <p className="text-small-bold text-(--red)">
              Інтерфейс Karate Team
            </p>
            <p className="mt-3 text-body">
              Каталог наявних візуальних рішень: кольорів, шрифтів, станів
              елементів та іконок. Зразки використовують компоненти й токени
              проєкту.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--super-light-green) px-4 py-2 text-small-bold text-(--green)">
            <Check aria-hidden="true" className="h-4 w-4" />
            Лише для адміністратора
          </span>
        </Card>

        <Section
          id="colors"
          title="Кольорова палітра"
          description="Основні кольори з CSS theme; наведення показує точне значення токена."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {COLORS.map((color) => (
              <div
                key={color.token}
                className="rounded-2xl border border-(--grey) bg-(--white) p-3 transition-colors hover:border-(--red)"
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
            <p className="text-small-bold text-(--black)">Похідні фони</p>
            <p className="mt-1 text-small text-(--dark-grey)">
              Задані через color-mix, тому точного hex немає — лишається
              формула.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DERIVED_COLORS.map((color) => (
                <div key={color.token} className="min-w-0">
                  <div
                    className="h-10 rounded-xl border border-(--grey)/70"
                    style={{ backgroundColor: `var(${color.token})` }}
                  />
                  <p className="mt-2 truncate text-small-bold text-(--black)">
                    {color.name}
                  </p>
                  <p className="mt-1 text-xs text-(--dark-grey)">
                    {color.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-(--dark-grey)">
                    var({color.token})
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </Section>

        <Section
          id="typography"
          title="Типографіка"
          description="Заголовки й текст використовують Montserrat; розмір адаптується до ширини екрана для назви сторінки."
        >
          <Card className="divide-y divide-(--grey) p-4 sm:p-6">
            <div className="pb-5">
              <p className="text-display text-(--red)">404</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Великі числа, Montserrat 60 px, bold; колір задає місце
              </p>
            </div>
            <div className="py-5">
              <p className="text-page-title">Заголовок сторінки</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat 24 px, від 640 px — 30 px, bold
              </p>
            </div>
            <div className="py-5">
              <p className="text-modal-title">Заголовок модального вікна</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat 24 px, bold
              </p>
            </div>
            <div className="py-5">
              <p className="text-section-title">Заголовок секції</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat 20 px, semibold
              </p>
            </div>
            <div className="py-5">
              <p className="text-body">Основний текст інтерфейсу</p>
              <p className="mt-2 text-xs text-(--dark-grey)">
                Montserrat 16 px, regular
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
                  16 px, semibold
                </p>
              </div>
              <div>
                <p className="text-wordmark">Karate Team</p>
                <p className="mt-1 text-xs text-(--dark-grey)">
                  Напис бренду, 14 px, bold
                </p>
              </div>
              <div>
                <p className="text-body-bold">Виділений основний текст</p>
                <p className="mt-1 text-xs text-(--dark-grey)">16 px, bold</p>
              </div>
              <div>
                <p className="text-small">Дрібний текст</p>
                <p className="mt-1 text-xs text-(--dark-grey)">14 px</p>
              </div>
              <div>
                <p className="text-small-bold">Дрібний виділений</p>
                <p className="mt-1 text-xs text-(--dark-grey)">
                  14 px, semibold
                </p>
              </div>
              <div>
                <p className="text-nav">Пункт навігації</p>
                <p className="mt-1 text-xs text-(--dark-grey)">
                  14 px, bold, другорядний колір
                </p>
              </div>
            </div>
            <p className="pt-4 text-xs text-(--dark-grey)">
              Montserrat — єдиний шрифт проєкту: заголовки й основний текст,
              товщини 400, 500, 600 і 700. Усі ці стилі є готовими класами в
              `index.css` — збирати ті самі розміри й товщини утилітами не
              потрібно.
            </p>
          </Card>
        </Section>

        <Section
          id="buttons"
          title="Кнопки та стани"
          description="Наведення на зразки показує hover; клавіатурний фокус — Tab. Кнопки також можна натискати."
        >
          <Card className="p-4 sm:p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {(
                [
                  ["primary", "головна дія"],
                  ["secondary", "другорядна дія або успіх"],
                  ["outline", "дія поряд із головною"],
                  ["ghost", "тиха дія: скасувати, закрити"],
                ] as const
              ).map(([variant, role]) => (
                <div
                  key={variant}
                  className="flex flex-col gap-3 rounded-2xl border border-(--grey) p-4"
                >
                  <p className="text-small-bold text-(--black)">
                    <span className="font-mono">{variant}</span> — {role}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant={variant} size="sm">
                      Наведи / натисни
                    </Button>
                    <Button variant={variant} size="sm" disabled>
                      Вимкнена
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
          title="Поля введення"
          description="Зразки інтерактивні: спробуй фокус, введення, помилку та disabled."
        >
          <Card className="grid gap-6 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-small-bold text-(--black)">
                  Поле з підписом
                </p>
                <FormField
                  id="identity-name"
                  label="Ім'я"
                  placeholder="Наприклад, Марія"
                  value={sampleInput}
                  onChange={(event) => setSampleInput(event.target.value)}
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
                  Вимкнене поле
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
                <p className="mb-2 text-small-bold text-(--black)">
                  Багаторядкове поле
                </p>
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
                Підпис над полем задає `label`: плейсхолдер зникає після
                введення, тому поле без підпису за хвилину вже не назве себе.
              </div>
            </div>
          </Card>
        </Section>

        <Section
          id="cards"
          title="Картки та контейнери"
          description="Базова Card повторюється в списках і формах. Форму тримає рамка 2 px, тіней немає: інтерактивна картка показує себе зміною кольору рамки."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-5">
              <p className="text-small-bold text-(--black)">Базова картка</p>
              <p className="mt-2 text-small text-(--dark-grey)">
                Біла поверхня, рамка 2 px, радіус 20 px.
              </p>
            </Card>
            <Card className="cursor-pointer p-5 transition-colors hover:border-(--red)">
              <p className="text-small-bold text-(--black)">
                Картка з hover (наведи)
              </p>
              <p className="mt-2 text-small text-(--dark-grey)">
                Рамка стає червоною. Картка не підстрибує й не нарощує тінь:
                такий рух нічого не повідомляє.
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
                  <span className="text-xs text-(--dark-grey)">sm, 36 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="md" />
                  <span className="text-xs text-(--dark-grey)">md, 64 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="lg" />
                  <span className="text-xs text-(--dark-grey)">lg, 80 px</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Марія" surname="Коваль" size="xl" />
                  <span className="text-xs text-(--dark-grey)">
                    xl, 112 px — профіль
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar size="md" />
                  <span className="text-xs text-(--dark-grey)">
                    Без ініціалів
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar name="Юніори" neutral size="md" />
                  <span className="text-xs text-(--dark-grey)">
                    neutral — група, клуб
                  </span>
                </div>
              </div>
              <p className="mt-4 border-t border-(--grey) pt-4 text-xs text-(--dark-grey)">
                Колір походить від імені й дістається людям: пара токенів із
                перевіреним контрастом. Група чи клуб беруть `neutral` — один
                спокійний колір, бо там він нічого не означає.
              </p>
            </Card>

            <Card className="p-5 md:col-span-2">
              <p className="text-small-bold text-(--black)">Ранг у карате</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Avatar name="Дмитро" surname="Кравець" size="sm" />
                  <span className="text-small-bold">Дмитро К.</span>
                  <KarateLevelBadge level={KarateLevel.KYU_3} />
                </div>
                <div className="flex items-center gap-2">
                  <Avatar name="Олег" surname="Панченко" size="sm" />
                  <span className="text-small-bold">Олег П.</span>
                  <KarateLevelBadge level={KarateLevel.DAN_2} />
                </div>
              </div>
              <p className="mt-4 border-t border-(--grey) pt-4 text-xs text-(--dark-grey)">
                Дан стоїть чорним — так пояс позначають у кожній федерації; кю
                лишається стриманим контуром. Кольорів поясів немає свідомо:
                відтінки різняться від школи до школи, а чорний дан — ні.
              </p>
            </Card>
          </div>
        </Section>

        <Section
          id="page"
          title="Каркас сторінки"
          description="Кожна сторінка стоїть на PageShell: він задає заголовок, шлях назад і відступ до вмісту."
        >
          <Card className="p-4 sm:p-6">
            <div className="rounded-2xl border border-(--grey) p-4">
              <span className="-ml-2 mb-1 inline-flex items-center gap-2 rounded-xl py-2 pr-4 pl-2 text-small text-(--dark-grey)">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                До груп
              </span>
              <p className="text-page-title">Карате-клуб «Сокіл»</p>
              <div className="mt-4 h-16 rounded-xl bg-(--light-grey)" />
            </div>
            <p className="mt-4 text-xs text-(--dark-grey)">
              Шлях назад стоїть над заголовком — читається «куди повернутись →
              де я» — і називає місце, а не просто «Назад». Це посилання, тому
              відкривається в новій вкладці. Поки назва їде з сервера, на місці
              заголовка стоїть скелетон тієї самої висоти: «Завантаження…» в h1
              було б неправдою.
            </p>
          </Card>
        </Section>

        <Section
          id="states"
          title="Стани екрана"
          description="Помилка, порожньо й завантаження мають власні спільні компоненти — ці три стани виглядають однаково на всіх сторінках."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <ErrorState
                title="Щось пішло не так"
                message="Не вдалося завантажити дані. Перевірте зв'язок і спробуйте ще раз"
                onRetry={() => undefined}
              />
              <p className="border-t border-(--grey) p-4 text-xs text-(--dark-grey)">
                ErrorState на весь екран: лише він має заголовок. Сигнал несе
                червона іконка, а текст лишається звичайного кольору — його
                треба прочитати, а не злякатися.
              </p>
            </Card>

            <Card>
              <ErrorState
                compact
                message="Не вдалося завантажити список учасників"
                onRetry={() => undefined}
              />
              <p className="border-t border-(--grey) p-4 text-xs text-(--dark-grey)">
                Варіант compact — для помилки всередині блоку.
              </p>
            </Card>

            <Card>
              <EmptyState
                icon={UsersRound}
                message="У вас ще немає груп"
                hint="Приєднайтеся до групи за кодом, який вам дали"
              >
                <Button size="sm">Приєднатися до групи</Button>
              </EmptyState>
              <p className="border-t border-(--grey) p-4 text-xs text-(--dark-grey)">
                EmptyState: та сама будова, що в ErrorState, але іконка
                світло-зелена — порожньо це не помилка. Підказка й кнопка
                показують наступну дію.
              </p>
            </Card>

            <Card>
              <FeaturePlaceholder compact feature="Статистика" />
              <p className="border-t border-(--grey) p-4 text-xs text-(--dark-grey)">
                FeaturePlaceholder для розділів у роботі. Повний варіант ще веде
                посиланням до груп, щоб екран не лишався тупиком.
              </p>
            </Card>

            <Card className="p-4 sm:p-6">
              <p className="text-small-bold text-(--black)">Завантаження</p>
              <div className="mt-4 flex flex-col gap-4">
                <SkeletonScreen
                  label="Зразок завантаження"
                  className="flex flex-col gap-3"
                >
                  <Skeleton className="h-8 w-48 rounded-full" />
                  <Skeleton className="h-20 w-full rounded-[20px]" />
                </SkeletonScreen>
                <div className="flex items-center gap-3 border-t border-(--grey) pt-4">
                  <Spinner label="Зразок спінера" />
                  <span className="text-small text-(--dark-grey)">
                    Spinner для кнопок і невеликих блоків
                  </span>
                </div>
              </div>
              <p className="mt-4 border-t border-(--grey) pt-4 text-xs text-(--dark-grey)">
                Skeleton повторює каркас майбутнього вмісту, SkeletonScreen
                додає підпис для екранного читача. При `prefers-reduced-motion`
                пульсація зникає, а спінер уповільнюється.
              </p>
            </Card>

            <Card className="p-4 sm:p-6">
              <p className="text-small-bold text-(--black)">Тост помилки</p>
              <p className="mt-2 text-small text-(--dark-grey)">
                Повідомлення про невдалу дію приходить тостом: він не забирає
                сторінку й зникає сам.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-4"
                onClick={() => showError("Не вдалося зберегти зміни")}
              >
                Показати тост
              </Button>
            </Card>
          </div>
        </Section>

        <Section
          id="icons"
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
          Джерело токенів і компонентів — поточний код застосунку.
        </p>
      </div>
    </PageShell>
  );
}
