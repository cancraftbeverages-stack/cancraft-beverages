import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/company";
// Footer beverage links point to the hubs only. The existing /beverages/{category} routes are held
// (content/beverageCategories.ts) and deliberately not linked sitewide.
const beverageLinks = [
  { label: "Carbonated beverages", href: "/beverages/carbonated" },
  { label: "Non-carbonated beverages", href: "/beverages/non-carbonated" },
  { label: "All beverages", href: "/beverages" },
  { label: "Guides for founders", href: "/resources" },
];
import { primaryNav, startProjectHref } from "@/content/navigation";
import { privacyPolicy } from "@/content/privacyPolicy";
import { Button } from "@/components/ui/Button";

export function SiteFooter() {
  return (
    <footer className="border-t border-steel-600/20 bg-ink-950 pb-24 pt-16 text-paper-50 lg:pb-16">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-steel-600/20 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-md">
            <Image
              src="/brand/cancraft-icon.png"
              alt="CanCraft Beverages"
              width={44}
              height={42}
              className="h-10 w-auto"
            />
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              {company.legalName} · {company.factory.display}
            </p>
            <p className="mt-1 text-sm text-steel-300">
              <a href={`mailto:${company.contact.email}`} className="hover:text-accent-500">
                {company.contact.email}
              </a>{" "}
              ·{" "}
              <a href={company.contact.phoneHref} className="hover:text-accent-500">
                {company.contact.phoneDisplay}
              </a>
            </p>
          </div>
          <Button href={startProjectHref} size="lg">
            Start Your Project
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-steel-400">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-steel-300 hover:text-accent-500">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-steel-400">
              Beverages
            </p>
            <ul className="mt-4 space-y-2.5">
              {beverageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-steel-300 hover:text-accent-500">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-steel-400">
              Company
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-sm text-steel-300 hover:text-accent-500">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href={company.ownBrand.href}
                  className="text-sm text-steel-300 hover:text-accent-500"
                >
                  {company.ownBrand.name}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-steel-300 hover:text-accent-500">
                  Contact
                </Link>
              </li>
              <li>
                <Link href={privacyPolicy.path} className="text-sm text-steel-300 hover:text-accent-500">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-steel-400">
              Quality
            </p>
            <ul className="mt-4 space-y-2.5">
              <li className="text-sm text-steel-300">{company.fssai.licenceType}</li>
            </ul>
          </div>
        </div>

        <p className="pt-6 text-xs text-steel-400">
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
