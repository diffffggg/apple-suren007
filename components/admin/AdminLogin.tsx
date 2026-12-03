import { useEffect, useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  SUPABASE_ANON_KEY,
  SUPABASE_DASHBOARD_URL,
  SUPABASE_URL,
} from "@/lib/supabase";
import { Logo } from "@/components/site/Logo";

type Status = "checking" | "ok" | "denied" | "unknown";

function useDiagnostics() {
  const [auth, setAuth] = useState<Status>("checking");
  const [tables, setTables] = useState<Status>("checking");

  useEffect(() => {
    let active = true;

    fetch(`${SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_ANON_KEY },
    })
      .then((response) => response.json())
      .then((json) => {
        if (!active) return;
        const emailEnabled = Boolean(json?.external?.email);
        setAuth(emailEnabled ? "ok" : "denied");
      })
      .catch(() => active && setAuth("unknown"));

    Promise.all(
      ["products", "settings", "reviews"].map((table) =>
        fetch(`${SUPABASE_URL}/rest/v1/${table}?select=id&limit=1`, {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        }),
      ),
    )
      .then((responses) => {
        if (!active) return;
        setTables(responses.every((response) => response.ok) ? "ok" : "denied");
      })
      .catch(() => active && setTables("unknown"));

    return () => {
      active = false;
    };
  }, []);

  return { auth, tables };
}

function StatusRow({
  label,
  status,
  okText,
  failText,
}: {
  label: string;
  status: Status;
  okText: string;
  failText: string;
}) {
  const isOk = status === "ok";
  const isChecking = status === "checking";
  const isUnknown = status === "unknown";

  return (
    <div className="flex items-center justify-between gap-3 border-b border-gold/10 py-2 last:border-0">
      <span className="text-[10.5px] text-graphite/50">{label}</span>
      <span
        className={`inline-flex items-center gap-1.5 text-[10px] font-medium ${
          isChecking || isUnknown
            ? "text-graphite/35"
            : isOk
              ? "text-stock-green"
              : "text-stock-amber"
        }`}
      >
        {isChecking ? (
          <Loader2 size={11} className="animate-spin" />
        ) : isOk ? (
          <CheckCircle2 size={11} />
        ) : (
          <AlertCircle size={11} />
        )}
        {isChecking
          ? "Проверяем..."
          : isUnknown
            ? "не удалось проверить"
            : isOk
              ? okText
              : failText}
      </span>
    </div>
  );
}

export function AdminLogin() {
  const { signIn } = useAuth();
  const diagnostics = useDiagnostics();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const hasIssue =
    diagnostics.auth === "denied" || diagnostics.tables === "denied";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Введите email и пароль.");
      return;
    }
    setSubmitting(true);
    const message = await signIn(email, password);
    setSubmitting(false);
    if (message) setError(message);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="hero-glow hero-glow-champagne -right-24 -top-24 h-[520px] w-[520px] opacity-80" />
        <div className="hero-glow hero-glow-warm right-[10%] top-[30%] h-[380px] w-[380px] opacity-60" />
      </div>

      <header className="container-lux relative flex h-20 items-center justify-between">
        <Link
          href="/"
          aria-label="Apple Suren — на сайт"
          className="flex min-h-11 items-center"
        >
          <Logo />
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/70 bg-white/50 px-4 text-[11.5px] font-medium text-graphite/55 backdrop-blur transition hover:border-gold/30 hover:text-graphite"
        >
          <ArrowLeft size={13} />
          На сайт
        </Link>
      </header>

      <main className="container-lux relative grid min-h-[calc(100vh-5rem)] items-center gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden lg:block">
          <p className="eyebrow">Приватная зона</p>
          <h1 className="mt-4 text-[clamp(2.6rem,4.4vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            Ваша витрина.
            <br />
            <span className="metal-text">Ваши правила.</span>
          </h1>
          <p className="mt-5 max-w-[440px] text-[14px] leading-7 text-graphite/55">
            Товары, отзывы и контакты — в одном спокойном пространстве.
            Изменения сразу появляются на витрине Apple Suren.
          </p>

          <div className="relative mt-6 aspect-[613/470] max-w-[470px]">
            <div className="hero-glow hero-glow-cool absolute left-[14%] top-[12%] h-[70%] w-[72%] opacity-80" />
            <div className="hero-glow hero-glow-warm absolute left-[26%] top-[26%] h-[56%] w-[56%] opacity-80" />
            <img
              src="/images/iphone-hero.webp"
              alt="iPhone в титановом корпусе"
              className="photo-shadow relative z-10 h-full w-full object-contain"
            />
            <div className="glass-plaque absolute bottom-[10%] left-[4%] z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-graphite text-gold">
                <Lock size={14} strokeWidth={1.8} />
              </span>
              <span className="text-[10.5px] font-semibold text-graphite/75">
                Только для владельца
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[440px]">
          <div className="glass-panel rounded-[32px] p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gradient-to-br from-white/90 to-champagne/60 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              <Lock size={20} strokeWidth={1.6} />
            </div>
            <h2 className="mt-5 text-[27px] font-semibold leading-tight tracking-[-0.035em] text-graphite">
              Вход в панель управления
            </h2>
            <p className="mt-2 text-[12.5px] leading-6 text-graphite/50">
              Доступ только для владельца Apple Suren. Вход по Email и паролю
              Supabase Auth.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="admin-email" className="lux-label">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="owner@example.com"
                  autoComplete="email"
                  inputMode="email"
                  className="lux-input"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="lux-label">
                  Пароль
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="lux-input pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                    className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-graphite/35 transition hover:bg-champagne/50 hover:text-graphite"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error ? (
                <div className="rounded-2xl border border-destructive/20 bg-[#fbf0ed] px-4 py-3 text-[11.5px] leading-5 text-destructive">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="btn-graphite inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold disabled:cursor-wait disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Проверяем...
                  </>
                ) : (
                  "Войти"
                )}
              </button>
            </form>

            <div className="mt-5 rounded-2xl border border-gold/15 bg-white/35 p-3.5">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-gold-deep/60">
                Подключение Supabase
              </p>
              <div className="mt-1">
                <StatusRow
                  label="Email-вход"
                  status={diagnostics.auth}
                  okText="включён"
                  failText="отключён"
                />
                <StatusRow
                  label="Таблицы products / settings / reviews"
                  status={diagnostics.tables}
                  okText="доступны"
                  failText="нет прав"
                />
              </div>

              {hasIssue ? (
                <div className="mt-2 rounded-xl bg-champagne/35 p-3">
                  <p className="text-[10px] font-semibold text-graphite/70">
                    Чтобы открыть панель:
                  </p>
                  <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[9.5px] leading-4 text-graphite/55">
                    <li>
                      Authentication → Providers → Email → включить провайдер.
                    </li>
                    <li>
                      SQL Editor → выполнить supabase/setup.sql из проекта.
                    </li>
                    <li>
                      Authentication → Users → создать владельца с Email и
                      паролем, включив Auto Confirm User.
                    </li>
                    <li>
                      Не включать регистрацию новых пользователей — только
                      аккаунт владельца.
                    </li>
                  </ol>
                  <a
                    href={SUPABASE_DASHBOARD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[9.5px] font-semibold text-gold-deep hover:underline"
                  >
                    Открыть Supabase
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          <p className="mt-4 text-center text-[9.5px] tracking-[0.08em] text-graphite/30">
            Защищено Supabase Auth · Apple Suren
          </p>
        </div>
      </main>
    </div>
  );
}
