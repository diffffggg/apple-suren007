import { Fingerprint, RefreshCw, Store } from "lucide-react";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    number: "01",
    icon: Fingerprint,
    title: "100% оригинал",
    text: "Проверяем по серийному номеру и IMEI до оплаты — вы видите всё сами.",
  },
  {
    number: "02",
    icon: RefreshCw,
    title: "Помощь с настройкой",
    text: "Настроим телефон и перенесём данные со старого — контакты, фото и приложения останутся на месте.",
  },
  {
    number: "03",
    icon: Store,
    title: "Самовывоз из магазина",
    text: "Забирайте покупку лично: покажем устройство, поможем активировать и ответим на все вопросы.",
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="relative py-20 sm:py-24">
      <div className="container-lux">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[600px]">
            <p className="eyebrow">Почему Apple Suren</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.05] tracking-[-0.048em] text-graphite">
              Спокойствие в каждой детали
            </h2>
          </Reveal>
          <Reveal className="max-w-[330px] lg:pb-1" delay={80}>
            <p className="text-[13.5px] leading-6 text-graphite/50">
              Мы не торопим с выбором: покажем устройство, объясним разницу
              моделей и дадим проверить всё до оплаты.
            </p>
          </Reveal>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={index * 90}>
                <article className="card-titanium group relative h-full overflow-hidden rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_30px_60px_-36px_rgba(184,146,90,0.55)] sm:p-7">
                  <span className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-gradient-to-br from-white/90 to-champagne/55 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <span className="font-serif text-[34px] italic leading-none text-gold/25">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.025em] text-graphite">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-graphite/55">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
