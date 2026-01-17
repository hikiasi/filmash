import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Филмаш. Все права защищены.
        </p>
        <div className="flex items-center space-x-4">
          <Link href="https://t.me/philmash" target="_blank" className="text-sm hover:underline">
            Telegram
          </Link>
        </div>
      </div>
    </footer>
  );
}
