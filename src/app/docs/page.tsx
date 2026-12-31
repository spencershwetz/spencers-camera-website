import { CameraWalk } from "./CameraWalk";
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
            <a data-analytics-event="app_store_click" data-analytics-location="docs" href={appStoreUrl}><Image src="/app-store-badge.svg" width={120} height={40} alt="Download Spencer’s Camera on the App Store" /></a>
          </div>
        </nav>

        <header className="subpageHero docsHero">
          <div>
            <p className="sectionKicker">Documentation</p>
            <h1>Spencer&apos;s Camera guide</h1>
            <p>
              Follow a sunset shoot from shutter speed to playback. Scroll through the steps or tap a screenshot to enlarge it.
            </p>
            <p className="tourLinks">
              <a href="#quick-start">First recording ↓</a>
              <a href="#exposure-controls">Exposure ↓</a>
              <a href="#color-grading-luts">LUTs ↓</a>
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
                <CameraWalk id={section.id} title={section.title} />
                <ol>
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                {section.id === "exposure-controls" && (
                  <p><a href="https://falsecolorapp.com/">Explore false color exposure charts</a></p>
                )}
                {section.id === "color-grading-luts" && (
                  <p><a href="https://lutdesigner.com/make-a-cube-lut/">Learn how to make a .cube LUT on iPhone or iPad</a></p>
                )}
                {section.id === "color-grading-luts" && (
                  <p><a data-analytics-event="app_store_click" data-analytics-location="lut-guide" href={appStoreUrl + "&ppid=461b4225-052e-4a1d-8515-3437f7d2531d"}><Image src="/app-store-badge.svg" width={156} height={52} alt="See the Log and LUT workflow on the App Store" /></a></p>
                )}
              </article>
            ))}
          </section>
        </div>
        <a className="guideDownload" data-analytics-event="app_store_click" data-analytics-location="docs-footer" href={appStoreUrl}>
          <Image src="/app-store-badge.svg" width={156} height={52} alt="Download Spencer’s Camera on the App Store" />
        </a>
      </main>
    </>
  );
}
