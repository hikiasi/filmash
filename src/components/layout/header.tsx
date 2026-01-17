import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          {/* Logo Placeholder */}
          <div className="h-8 w-8 rounded-full bg-brand-blue" />
          <span className="font-bold text-lg">Филмаш</span>
        </Link>
        <nav className="flex items-center space-x-4">
          <Button asChild>
            <Link href="https://t.me/philmash" target="_blank">
              <Send className="mr-2 h-4 w-4" /> Telegram
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
