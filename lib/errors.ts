interface SupabaseLikeError {
  message?: string;
  code?: string;
  details?: string;
  hint?: string;
  status?: number;
  error_code?: string;
}

function rawError(error: unknown): string {
  const e = (error ?? {}) as SupabaseLikeError;
  return [e.error_code, e.code, e.message, e.details, e.hint, e.status]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function isPermissionError(error: unknown): boolean {
  const raw = rawError(error);
  return (
    raw.includes("42501") ||
    raw.includes("permission denied") ||
    raw.includes("row-level security") ||
    raw.includes("rls")
  );
}

export function describeSupabaseError(error: unknown): string {
  const raw = rawError(error);

  if (
    raw.includes("email_provider_disabled") ||
    raw.includes("email logins are disabled")
  ) {
    return "Email-вход отключён в Supabase Auth. Включите Email в разделе Authentication → Providers и создайте пользователя.";
  }
  if (raw.includes("42501") || raw.includes("permission denied")) {
    return "Нет прав у ключа Supabase. Выполните SQL-настройку из supabase/setup.sql в SQL Editor.";
  }
  if (raw.includes("row-level security") || raw.includes("rls")) {
    return "Правила доступа Supabase блокируют операцию. Проверьте RLS-политики из supabase/setup.sql.";
  }
  if (raw.includes("invalid login credentials")) {
    return "Неверный email или пароль.";
  }
  if (raw.includes("email not confirmed")) {
    return "Email не подтверждён. Подтвердите его в Supabase Auth.";
  }
  if (raw.includes("user not found")) {
    return "Пользователь с таким email не найден в Supabase Auth.";
  }
  if (
    raw.includes("jwt") ||
    raw.includes("401") ||
    raw.includes("session") ||
    raw.includes("refresh token")
  ) {
    return "Сессия истекла. Войдите снова.";
  }
  if (raw.includes("failed to fetch") || raw.includes("network")) {
    return "Нет связи с Supabase. Проверьте интернет и повторите.";
  }

  const message = (error as SupabaseLikeError | null)?.message;
  return message ? `Ошибка базы: ${message}` : "Не удалось выполнить запрос. Попробуйте ещё раз.";
}
