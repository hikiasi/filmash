"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-br from-brand-blue to-foreground/70 bg-clip-text text-transparent">
          Привезем автомобиль из-за границы под ключ
        </h1>
        <p className="mt-6 text-lg max-w-2xl mx-auto leading-8 text-muted-foreground">
          Надежный импорт автомобилей в Россию в новых реалиях 2026 года. Возьмем на себя все сложности с утилизационным сбором и таможней.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-10"
      >
        <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white">
          Получить консультацию
        </Button>
      </motion.div>
    </section>
  );
}
