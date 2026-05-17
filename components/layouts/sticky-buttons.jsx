"use client";
import Link from "next/link";
import {
  Bot,
  ClipboardCheck,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";

const sideButtons = [
  {
    label: "Free Psychometric Test",
    href: "#programmes",
    position: "left",
    icon: ClipboardCheck,
  },
  {
    label: "Apply Now",
    href: "#admission",
    position: "right",
    icon: Send,
  },
  {
    label: "Enquire Now",
    href: "#contact",
    position: "right",
    icon: MessageCircle,
  },
];

export default function StickyButtons() {
  return (
    <>
      <div className="fixed left-0 bottom-1 z-50 hidden -translate-y-1/2 md:block">
        {sideButtons
          .filter((button) => button.position === "left")
          .map((button) => (
            <VerticalButton key={button.label} button={button} side="left" />
          ))}
      </div>

      <div className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-16 rounded-l-md md:flex">
        {sideButtons
          .filter((button) => button.position === "right")
          .map((button) => (
            <VerticalButton key={button.label} button={button} side="right" />
          ))}
      </div>

      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3">
        <Link
          href="tel:+917567756758"
          aria-label="Call now"
          className="flex size-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-1 hover:bg-green-700"
        >
          <PhoneCall className="size-5" />
        </Link>

        <Link
          href="#contact"
          aria-label="Open chatbot"
          className="flex size-12 items-center justify-center rounded-full bg-red-700 text-white shadow-lg shadow-red-900/20 transition hover:-translate-y-1 hover:bg-red-800"
        >
          <Bot className="size-5" />
        </Link>
      </div>
    </>
  );
}

function VerticalButton({ button, side }) {
  const Icon = button.icon;
  const sideClass = side === "left" ? "rounded-r-lg" : "rounded-l-lg";

  return (
    <Link
      href={button.href}
      className={`flex items-center gap-2 bg-red-700 px-4 py-1 text-sm font-semibold text-white shadow-lg shadow-red-900/20 transition hover:bg-red-800 ${sideClass} [writing-mode:vertical-rl]`}
    >
      <Icon className="size-4 rotate-90" />
      <span>{button.label}</span>
    </Link>
  );
}
