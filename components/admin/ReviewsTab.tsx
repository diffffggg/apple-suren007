import { useState } from "react";
import { Loader2, MessageSquareText, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/contexts/StoreContext";
import { formatDate, initials } from "@/lib/format";
import { Stars } from "@/components/site/Stars";
import { AdminErrorBanner } from "./AdminUi";

export function ReviewsTab() {
  const {
    adminReviews,
    errors,
    loading,
    refreshReviews,
    removeReview,
  } = useStore();
  const [deletingId, setDeletingId] = useState<string | number | null>(null);

  const handleDelete = async (id: string | number) => {
    setDeletingId(id);
    const error = await removeReview(id);
    setDeletingId(null);
    if (error) toast.error(error);
    else toast.success("Отзыв удалён.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[19px] font-semibold tracking-[-0.025em] text-graphite">
            Отзывы{" "}
            <span className="ml-1 text-[13px] font-medium text-graphite/35">
              {adminReviews.length}
            </span>
          </h2>
          <p className="mt-1 text-[11px] text-graphite/45">
            Удаление происходит сразу — один клик по корзине.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refreshReviews()}
          className="btn-glass inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[12px] font-semibold text-graphite/65"
        >
          <RefreshCw
            size={14}
            className={loading.reviews ? "animate-spin" : ""}
          />
          Обновить
        </button>
      </div>

      {errors.reviews ? (
        <AdminErrorBanner
          title="Нет доступа к таблице reviews"
          message={errors.reviews}
          onRetry={() => void refreshReviews()}
        />
      ) : null}

      {adminReviews.length === 0 && !errors.reviews ? (
        <>
          <div className="admin-card flex flex-col items-center justify-center rounded-[26px] px-6 py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/20 bg-champagne/40 text-gold-deep">
              <MessageSquareText size={22} strokeWidth={1.5} />
            </span>
            <p className="mt-4 text-[16px] font-semibold tracking-[-0.02em]">
              Пока нет отзывов в базе
            </p>
            <p className="mt-1.5 max-w-[330px] text-[11.5px] leading-5 text-graphite/45">
              Как только покупатель отправит отзыв через форму на сайте, он
              появится в этом списке.
            </p>
          </div>
        </>
      ) : (
        <div className={loading.reviews ? "space-y-3 opacity-70" : "space-y-3"}>
          {adminReviews.map((review) => (
            <article key={review.id} className="admin-card p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gradient-to-br from-champagne via-[#ecd6b0] to-sand font-serif text-[17px] italic text-gold-deep">
                    {initials(review.author_name)}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold text-graphite">
                      {review.author_name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-graphite/35">
                      {formatDate(review.created_at)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(review.id)}
                  disabled={deletingId === review.id}
                  aria-label={`Удалить отзыв ${review.author_name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-destructive/15 bg-white/55 text-destructive/60 transition hover:border-destructive/30 hover:text-destructive disabled:opacity-50"
                >
                  {deletingId === review.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} strokeWidth={1.7} />
                  )}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Stars value={review.rating} size={13} />
                <span className="text-[9.5px] text-graphite/30">
                  {review.rating} из 5
                </span>
                {review.model_name ? (
                  <span className="rounded-full border border-gold/15 bg-white/45 px-2.5 py-0.5 text-[9px] font-medium text-gold-deep/70">
                    {review.model_name}
                  </span>
                ) : null}
              </div>

              <p className="mt-2.5 text-[12px] leading-6 text-graphite/65">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
