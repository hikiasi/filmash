"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck } from "lucide-react";

export function FiscalInfo() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.8 }}
          className="text-center"
        >
          <h2 className="text-base font-semibold leading-7 text-brand-blue">
            Фискальная разведка
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Новые правила 2026: что нужно знать об утильсборе
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            С 2026 года импорт автомобилей стал сложнее. Мы поможем вам разобраться во всех нюансах и избежать финансовых потерь.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, amount: 0.8 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <Alert variant="destructive" className="bg-yellow-100/50 border-yellow-300 text-yellow-900">
            <AlertTriangle className="h-4 w-4 !text-yellow-600" />
            <AlertTitle className="text-yellow-800 font-bold">Ключевое изменение для физлиц</AlertTitle>
            <AlertDescription className="text-yellow-700">
              Льготный утильсбор (3 400 / 5 200 руб.) применяется только для автомобилей с мощностью двигателя **до 160 л.с.** При превышении этого порога сбор рассчитывается по коммерческой ставке и может достигать миллионов рублей.
            </AlertDescription>
          </Alert>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Новая методика расчета</AccordionTrigger>
              <AccordionContent>
                С 1 декабря 2025 года размер утильсбора зависит не только от объема двигателя и возраста авто, но и от его мощности в лошадиных силах. Это делает расчет сложнее и требует экспертной оценки.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Риск перерасчета по коммерческой ставке</AccordionTrigger>
              <AccordionContent>
                Если вы продаете автомобиль, ввезенный по льготной ставке, в течение первых 12 месяцев, таможенные органы могут доначислить утильсбор до полной коммерческой ставки. Мы поможем юридически грамотно оформить все документы.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Почему стоит довериться нам?</AccordionTrigger>
              <AccordionContent>
                Наша команда проводит полную "фискальную разведку" для каждого автомобиля. Мы заранее просчитываем все возможные расходы, проверяем юридическую чистоту и гарантируем, что вы заплатите минимально возможный утильсбор в рамках закона.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
