import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerColumns, socialLinks, quickLinks } from "../../constants/footer";

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-zinc-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 1st Section */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="#home" className="inline-flex items-center">
              <Image
                src="/logoo.png"
                alt="BrightCampus logo"
                loading="eager"
                width={150}
                height={60}
                className="h-auto w-36"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-600">
              BrightCampus is a modern university focused on practical learning,
              strong mentorship, and career-ready programmes.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((item) => (
                <Link
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="flex size-8 items-center justify-center rounded-lg bg-white text-xs font-semibold text-primary shadow-sm transition-all duration-300 hover:bg-teal-50 hover:text-teal-600 hover:scale-110 hover:shadow-lg"
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={28}
                    height={28}
                    className="w-7"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-lg font-semibold text-zinc-950">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#programmes"
                        className="text-sm text-zinc-600 transition hover:text-primary"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 2nd Section */}
        <div className="mt-12 border-t border-zinc-200 pt-8">
          <h3 className="text-lg font-semibold text-zinc-950">
            Contact Information
          </h3>

          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <ContactItem
              icon={MapPin}
              title="Campus"
              text="BrightCampus, Drive In Road, Ahmedabad, Gujarat, India."
            />
            <ContactItem
              icon={Mail}
              title="Official Email"
              text="connect@brightcampus.edu"
            />
            <ContactItem
              icon={Phone}
              title="Phone Number"
              text="+91 7567 7567 58"
            />
          </div>
        </div>

        {/* 3rd Section */}
        <div className="mt-10 flex flex-col gap-5 border-t border-zinc-200 pt-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright ©2026 BrightCampus. All Rights Reserved.</p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {quickLinks.map((link) => (
              <Link
                key={link}
                href={`#${link.toLowerCase()}`}
                className="transition hover:text-primary"
              >
                {link}
              </Link>
            ))}
            <Link href="#" className="transition hover:text-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// 2nd Section Helper Component
function ContactItem({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="font-semibold text-zinc-950">{title}</p>
        <p className="mt-1 text-sm leading-6 text-zinc-600">{text}</p>
      </div>
    </div>
  );
}
