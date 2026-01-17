"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";

const features = [
  {
    name: "Экспертиза в законах 2026",
    description:
      "Глубоко разбираемся во всех тонкостях нового утилизационного сбора и таможенного оформления.",
    icon: ShieldCheck,
  },
  {
    name: "Прозрачное ценообразование",
    description:
      "Предоставляем полный расчет стоимости автомобиля до его покупки, включая все сборы и налоги.",
    icon: Sparkles,
  },
  {
    name: "Поддержка на всех этапах",
    description:
      "Сопровождаем вас от выбора автомобиля на аукционе до получения ключей в России.",
    icon: Truck,
  },
];

export function About() {
  return (
    <section className="py-24 sm:py-32 bg-secondary/50">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.8 }}
          className="text-center"
        >
          <h2 className="text-base font-semibold leading-7 text-brand-blue">
            Почему мы?
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ваш надежный партнер в мире импортных автомобилей
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Мы не просто привозим автомобили. Мы строим мост между вашей мечтой и новой реальностью автомобильного рынка, гарантируя безопасность и выгоду.
          </p>
        </motion.div>

        <div className="mt-20">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 * (index + 1) }}
                viewport={{ once: true, amount: 0.8 }}
                className="relative pl-16"
              >
                <dt className="text-base font-semibold leading-7 text-foreground">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue">
                    <feature.icon
                      className="h-6 w-6 text-white"
                      aria-hidden="true"
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
