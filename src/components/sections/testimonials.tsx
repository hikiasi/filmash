"use client";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    name: "Алексей П.",
    quote: "Все прошло гладко, от консультации до получения машины. Ребята настоящие профессионалы, помогли разобраться со всеми бумагами. Очень доволен своим новым Palisade!",
    avatarUrl: "https://via.placeholder.com/100x100.png?text=АП",
  },
  {
    name: "Екатерина С.",
    quote: "Боялась связываться с привозом из-за границы, но 'Филмаш' сделали процесс максимально понятным и прозрачным. Спасибо за мой новенький Carnival!",
    avatarUrl: "https://via.placeholder.com/100x100.png?text=ЕС",
  },
  {
    name: "Михаил В.",
    quote: "Рекомендую! Помогли привезти гибридный Alphard, с которым были сложности у других компаний. Все четко, в срок и по оговоренной цене.",
    avatarUrl: "https://via.placeholder.com/100x100.png?text=МВ",
  },
];

export function Testimonials() {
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
            Отзывы наших клиентов
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Нам доверяют
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Card className="h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                  <Image
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="rounded-full"
                  />
                  <div className="font-semibold">{testimonial.name}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
