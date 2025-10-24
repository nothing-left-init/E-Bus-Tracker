'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Bus } from 'lucide-react';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Bus className="h-7 w-7 text-foreground" />
          <span className="font-bold sm:inline-block font-headline text-lg">
            E-Bus Tracker
          </span>
        </Link>
        <div className="flex-1" />
        <nav className="flex items-center gap-2">
          <Button variant={pathname === '/login' ? 'secondary' : 'ghost'} asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button variant="default" asChild>
            <Link href="/register">Register</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
