import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { appStoreUrl, faqItems, product, siteUrl } from "../siteContent";

const title = "Camera FAQ, Pricing and Compatibility";
const description =
  "Find Spencer’s Camera on the App Store, check iPhone and iPad compatibility, and get answers about pricing, recording formats, LUTs and remote control.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `${title} - ${product.name}`,
    description,
    url: "/faq",
    siteName: product.name,
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} - ${product.name}`,
    description,
    images: ["/og.png"],
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteUrl}/faq`,
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="subpage">
        <nav className="topbar subpageTopbar" aria-label="Primary navigation">
          <Link className="brand" href="/">
            <Image src="/product/app-icon.png" alt="Spencer's Camera app icon" width={42} height={42} />
            <span>{product.name}</span>
          </Link>
          <div className="navLinks">
            <Link href="/docs">Docs</Link>
            <Link href="/faq" aria-current="page">FAQ</Link>
            <a data-analytics-event="app_store_click" data-analytics-location="faq" href={appStoreUrl}><Image src="/app-store-badge.svg" width={120} height={40} alt="Download Spencer’s Camera on the App Store" /></a>
          </div>
        </nav>

        <header className="subpageHero">
          <p className="sectionKicker">FAQ</p>
          <h1>Spencer&apos;s Camera FAQ</h1>
          <p>
            Practical answers about pricing, compatibility, formats, LUTs,
            privacy, and remote shooting.
          </p>
        </header>

        <section className="faqPageList">
          {faqItems.map((faq) => (
            <article key={faq.question}>
              <h2>{faq.question}</h2>
              <p>{faq.answer}</p>
            </article>
          ))}
        </section>
        <a className="guideDownload" data-analytics-event="app_store_click" data-analytics-location="faq-footer" href={appStoreUrl}>
          <Image src="/app-store-badge.svg" width={156} height={52} alt="Download Spencer’s Camera on the App Store" />
        </a>
      </main>
    </>
  );
}
