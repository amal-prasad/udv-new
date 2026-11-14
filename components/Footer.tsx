import Image from "next/image";
import Link from "next/link";

import { LOGO_LIGHT } from "@/lib/images";
import { SITE } from "@/lib/site-config";

const QUICK_LINKS = [
  { label: "Trips", href: "/trips" },
  { label: "Destinations", href: "/destinations" },
  { label: "Solo group trips", href: "/group-trips-for-solo-travellers" },
  { label: "Private trips", href: "/private-trips" },
  { label: "About", href: "/about" },
  // Reviews link returns with real reviews (lib/social-proof.ts).
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#plan" },
];

// TODO(client): Terms & Conditions (/terms), Cancellation Policy
// (/cancellation-policy) and Privacy Policy (/privacy-policy) go back here once
// the client sends the copy (docs/owner-todo.md). Linking to 404s until then
// only hurts crawl quality.
const LEGAL_LINKS: { label: string; href: string }[] = [];

// Size stays at the call site — the legal row is text-xs, the columns text-sm.
const FOOTER_LINK_CLASS =
  "text-cloud underline-offset-4 transition-colors hover:text-dawn hover:underline focus-visible:underline focus-visible:text-dawn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dawn/60 rounded-sm";

export function Footer() {
  return (
    <footer className="w-full bg-ink px-4 pb-8 pt-[8vh] text-paper">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
          {/* LOGO_LIGHT is already knocked out to paper-white at the asset
              level. `brightness-0 invert` would flatten the globe's internal
              detail into one solid blob — and the intrinsic size must match
              the asset's real 424x190 bounding box or next/image warns. */}
          <Image
            src={LOGO_LIGHT}
            alt="Untouch Destination"
            width={424}
            height={190}
            className="h-12 w-auto"
          />
          <p className="max-w-xs text-sm text-cloud">
            Small-group trips for people who'd rather show up solo than not
            go at all.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
          <h3 className="font-display text-sm font-semibold text-paper">
            Quick links
          </h3>
          <ul className="flex flex-col items-center gap-2 md:items-start">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={`text-sm ${FOOTER_LINK_CLASS}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
          <h3 className="font-display text-sm font-semibold text-paper">
            Get in touch
          </h3>
          <ul className="flex flex-col items-center gap-2 md:items-start">
            <li>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm ${FOOTER_LINK_CLASS}`}
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`text-sm ${FOOTER_LINK_CLASS}`}>
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-sm ${FOOTER_LINK_CLASS}`}
              >
                {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-6 border-t border-mist/20 pt-6 text-center text-xs text-cloud md:flex-row md:items-center md:justify-between md:text-left">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={FOOTER_LINK_CLASS}>
              {link.label}
            </Link>
          ))}
          <a
            href="https://scorebadge.com/site/untouchdestination.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Untouch Destination's website report on Scorebadge"
          >
            {/* The provider renders the real scan status; never hardcode a score. */}
            <img
              src="https://scorebadge.com/badge/untouchdestination.com.svg"
              alt="Untouch Destination website scan status on Scorebadge"
              width={180}
              height={22}
              loading="lazy"
            />
          </a>
        </div>
        <p>
          © 2026 Untouch Destination. Based in Chandigarh, with trips across
          Himachal, Uttarakhand & beyond.
        </p>
      </div>
    </footer>
  );
}
