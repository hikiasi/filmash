"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";

const cases = [
  {
    model: "Kia Carnival",
    year: 2023,
    description: "Привезен из Южной Кореи. Полностью растаможен с уплатой льготного утильсбора.",
    imageUrl: "https://via.placeholder.com/400x300.png?text=Kia+Carnival",
  },
  {
    model: "Hyundai Palisade",
    year: 2022,
    description: "Оформлен на физическое лицо, что позволило сэкономить более 1 млн. рублей на сборах.",
    imageUrl: "https://via.placeholder.com/400x300.png?text=Hyundai+Palisade",
  },
  {
    model: "Toyota Alphard",
    year: 2021,
    description: "Сложный случай с гибридным двигателем. Успешно прошли все инстанции и получили ПТС.",
    imageUrl: "https://via.placeholder.com/400x300.png?text=Toyota+Alphard",
  },
];

export function Cases() {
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
            Успешные кейсы
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Автомобили, которые мы уже доставили
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Каждый из этих автомобилей — это история успешного решения сложных задач и довольного клиента.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((car, index) => (
            <motion.div
              key={car.model}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>{car.model}</CardTitle>
                  <CardDescription>{car.year}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video overflow-hidden rounded-lg border">
                    <Image
                      src={car.imageUrl}
                      alt={car.model}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{car.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
