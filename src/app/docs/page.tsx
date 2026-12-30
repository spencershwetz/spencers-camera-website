import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { appStoreUrl, docsSections, product, screenshots, siteUrl } from "../siteContent";

const title = "Video Camera Guide for iPhone and iPad";
const description =
  "Learn how to set shutter angle, record Apple Log, preview LUTs and pair a remote camera in Spencer’s Camera. Includes audio, storage and export settings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/docs" },
  openGraph: {
    title: `${title} - ${product.name}`,
    description,
    url: "/docs",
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

export default function DocsPage() {
  const guideSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Spencer’s Camera guide",
    description,
    url: `${siteUrl}/docs`,
    articleSection: docsSections.map((section) => section.title),
    image: `${siteUrl}${screenshots[1].src}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema) }}
      />
      <main className="subpage docsPage">
        <nav className="topbar subpageTopbar" aria-label="Primary navigation">
          <Link className="brand" href="/">
            <Image src="/product/app-icon.png" alt="Spencer's Camera app icon" width={42} height={42} />
            <span>{product.name}</span>
          </Link>
          <div className="navLinks">
            <Link href="/docs" aria-current="page">Docs</Link>
            <Link href="/faq">FAQ</Link>
            <a href={appStoreUrl}>App Store</a>
          </div>
        </nav>

        <header className="subpageHero docsHero">
          <div>
            <p className="sectionKicker">Documentation</p>
            <h1>Spencer&apos;s Camera guide</h1>
            <p>
              A complete user guide for setup, modes, settings, monitoring,
              capture formats, remote operation, playback, export, and field
              troubleshooting.
            </p>
          </div>
          <Image
            src={screenshots[1].src}
            alt={screenshots[1].alt}
            width={828}
            height={1800}
            sizes="(max-width: 720px) 70vw, 340px"
            preload
          />
        </header>

        <div className="docsLayout">
          <aside aria-label="Documentation sections">
            <p>Contents</p>
            {docsSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </aside>

          <section className="docsContent">
            {docsSections.map((section) => (
              <article id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <p>{section.summary}</p>
                <ol>
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
