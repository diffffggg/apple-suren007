import { PenLine } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import { formatDate, initials, pluralizeReviews } from "@/lib/format";
import { Reveal } from "./Reveal";
import { Stars } from "./Stars";

export function ReviewsSection({
  onWriteReview,
}: {
  onWriteReview: () => void;
}) {
  const { reviews, rating, ratingCount } = useStore();

  return (
    <section id="reviews" className="relative py-20 sm:py-24">
      <div className="container-lux">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <Reveal className="max-w-[560px]">
            <p className="eyebrow">Отзывы</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.05] tracking-[-0.048em] text-graphite">
              Отзывы покупателей
            </h2>
            <p className="mt-3 max-w-[500px] text-[14.5px] leading-7 text-graphite/55">
              Настоящие впечатления тех, кто уже держал устройство в руках.
              Оставьте своё — это поможет другим выбрать модель.
            </p>
          </Reveal>

          <Reveal className="w-full lg:max-w-[470px]" delay={80}>
            <div className="glass-panel flex flex-col gap-4 rounded-[28px] p-5 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex items-center gap-4">
                <p className="text-[42px] font-semibold leading-none tracking-[-0.055em] text-graphite">
                  {rating.toFixed(1)}
                </p>
                <div>
                  <Stars value={rating} size={15} />
                  <p className="mt-1.5 text-[10.5px] tracking-[0.04em] text-graphite/45">
                    {ratingCount} {pluralizeReviews(ratingCount)}
                  </p>
                </div>
              </div>
              <div className="hidden h-12 w-px bg-gold/15 sm:block" />
              <button
                type="button"
                onClick={onWriteReview}
                className="btn-graphite inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-[12.5px] font-semibold"
              >
                <PenLine size={15} strokeWidth={1.8} />
                Написать отзыв
              </button>
            </div>
          </Reveal>
        </div>

        {reviews.length === 0 ? (
          <Reveal className="mt-9">
            <div className="card-titanium flex flex-col items-center justify-center rounded-[28px] px-6 py-14 text-center">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-graphite">
                Пока нет отзывов. Будьте первым!
              </h3>
              <button
                type="button"
                onClick={onWriteReview}
                className="btn-graphite mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[12.5px] font-semibold"
              >
                <PenLine size={15} strokeWidth={1.8} />
                Написать отзыв
              </button>
            </div>
          </Reveal>
        ) : (
          <div className="mt-9 md:columns-2 md:gap-5 xl:columns-3">
            {reviews.map((review, index) => (
              <Reveal
                key={review.id}
                delay={Math.min(index, 5) * 60}
                className="mb-5 break-inside-avoid"
              >
                <article className="card-titanium rounded-[28px] p-6">
                <div className="flex items-start justify-between gap-3">
                  <Stars value={review.rating} size={14} />
                  <span
                    aria-hidden
                    className="font-serif text-[38px] italic leading-[0.6] text-gold/30"
                  >
                    “
                  </span>
                </div>
                <p className="mt-4 text-pretty text-[13.5px] leading-7 text-graphite/70">
                  {review.comment}
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-gold/10 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gradient-to-br from-champagne via-[#ecd6b0] to-sand font-serif text-[17px] italic text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                    {initials(review.author_name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold text-graphite">
                      {review.author_name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-graphite/35">
                      {formatDate(review.created_at)}
                    </p>
                  </div>
                  {review.model_name ? (
                    <span className="max-w-[46%] truncate rounded-full border border-gold/15 bg-white/45 px-2.5 py-1 text-[9px] font-medium text-gold-deep/75">
                      {review.model_name}
                    </span>
                  ) : null}
                </div>

                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
