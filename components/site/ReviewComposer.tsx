import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/contexts/StoreContext";
import { ResponsiveModal } from "./ResponsiveModal";
import { StarPicker } from "./Stars";

interface FormState {
  name: string;
  model: string;
  rating: number;
  comment: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  model: "",
  rating: 5,
  comment: "",
};

export function ReviewComposer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { addReview } = useStore();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(EMPTY_FORM);
      setErrors({});
      setSubmitError(null);
      setSubmitting(false);
    }
  }, [open]);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = "Напишите, как к вам обращаться.";
    }
    if (form.comment.trim().length < 5) {
      next.comment = "Добавьте пару слов о покупке — минимум 5 символов.";
    }
    if (form.rating < 1 || form.rating > 5) {
      next.rating = "Выберите оценку от 1 до 5.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    const result = await addReview({
      author_name: form.name.trim(),
      model_name: form.model.trim() || null,
      rating: form.rating,
      comment: form.comment.trim(),
    });
    setSubmitting(false);

    if (result.ok) {
      onOpenChange(false);
      toast.success("Спасибо! Отзыв опубликован.");
      return;
    }

    setSubmitError(result.error ?? "Не удалось отправить отзыв.");
  };

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title="Поделитесь впечатлениями"
      description="Расскажите о покупке — это поможет другим выбрать модель."
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="review-name" className="lux-label">
            Ваше имя <span className="text-gold">*</span>
          </label>
          <input
            id="review-name"
            type="text"
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            placeholder="Например, Анна"
            maxLength={60}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className="lux-input"
          />
          {errors.name ? (
            <p className="mt-1.5 text-[11px] text-destructive">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="review-model" className="lux-label">
            Какую модель купили{" "}
            <span className="font-normal normal-case tracking-normal text-graphite/35">
              (необязательно)
            </span>
          </label>
          <input
            id="review-model"
            type="text"
            value={form.model}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, model: event.target.value }))
            }
            placeholder="iPhone 16 Pro"
            maxLength={80}
            className="lux-input"
          />
        </div>

        <div>
          <span className="lux-label text-center">Ваша оценка</span>
          <StarPicker
            value={form.rating}
            onChange={(rating) =>
              setForm((prev) => ({ ...prev, rating }))
            }
          />
          {errors.rating ? (
            <p className="mt-1.5 text-center text-[11px] text-destructive">
              {errors.rating}
            </p>
          ) : null}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="review-comment" className="lux-label">
              Ваш отзыв <span className="text-gold">*</span>
            </label>
            <span className="mb-1.5 text-[10px] text-graphite/30">
              {form.comment.length}/1200
            </span>
          </div>
          <textarea
            id="review-comment"
            value={form.comment}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, comment: event.target.value }))
            }
            placeholder="Что понравилось, как прошла проверка, помогли ли с настройкой..."
            rows={4}
            maxLength={1200}
            aria-invalid={Boolean(errors.comment)}
            className="lux-input min-h-[124px] resize-none leading-6"
          />
          {errors.comment ? (
            <p className="mt-1.5 text-[11px] text-destructive">
              {errors.comment}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <div className="rounded-2xl border border-destructive/20 bg-[#fbf0ed] px-4 py-3 text-[11.5px] leading-5 text-destructive">
            {submitError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="btn-graphite inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Публикуем...
            </>
          ) : (
            "Опубликовать отзыв"
          )}
        </button>
        <p className="text-center text-[10px] leading-5 text-graphite/35">
          Отзыв появится в ленте сразу после публикации.
        </p>
      </form>
    </ResponsiveModal>
  );
}
