"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Programmes", href: "#programmes" },
  { label: "About", href: "#about" },
  { label: "Campus", href: "#campus" },
  { label: "Media", href: "#media" },
  { label: "Career", href: "#career" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        "border-black/10 bg-white/80 shadow-sm shadow-black/5 backdrop-blur-lg",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[90%] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          aria-label="BrightCampus home"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-950 transition-colors duration-200 hover:text-zinc-700"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo0.png"
            alt="BrightCampus logo"
            width={140}
            height={140}
            className="rounded-lg"
          />
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-base font-normal text-zinc-600 transition-all duration-200 hover:bg-zinc-950/5 hover:text-zinc-950"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Input placeholder="Search" className="h-10 rounded-lg shadow-sm" />
          <Button asChild className="h-10 rounded-lg px-4 shadow-sm bg-blue-700 hover:bg-blue-800!">
            <Link href="#admission">Admission</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-900 shadow-sm transition-all duration-200 hover:bg-white hover:shadow-md focus-visible:ring-3 focus-visible:ring-zinc-900/20 lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "grid overflow-hidden border-t border-black/10 bg-white/95 px-4 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 lg:hidden",
          isOpen ? "grid-rows-[1fr] py-4" : "grid-rows-[0fr] py-0",
        )}
      >
        <div className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-zinc-700 transition-all duration-200 hover:bg-zinc-950/5 hover:text-zinc-950"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Button asChild className="mt-3 h-11 w-full rounded-lg shadow-sm">
              <Link href="#admission" onClick={() => setIsOpen(false)}>
                Admission
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
