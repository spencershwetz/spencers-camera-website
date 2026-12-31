import Image from "next/image";
import Link from "next/link";
import {
  appStoreUrl,
  faqItems,
  featureGroups,
  product,
  screenshots,
  siteUrl,
  supportEmail,
} from "./siteContent";

function AppStoreBadge({ location }: { location: string }) {
  return (
    <a
      className="appStoreBadge"
      href={appStoreUrl}
      rel="noopener"
      data-analytics-event="app_store_click"
      data-analytics-location={location}
      aria-label="Download Spencer's Camera on the App Store"
    >
      <Image
        src="/app-store-badge.svg"
        alt="Download Spencer's Camera on the App Store"
        width={156}
        height={52}
      />
    </a>
  );
}

export default function Home() {
  const homepageFaqs = faqItems.slice(0, 3);

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.storeName,
    alternateName: product.name,
    applicationCategory: "PhotoApplication",
    operatingSystem: "iOS, iPadOS, watchOS",
    image: `${siteUrl}/product/app-icon.png`,
    screenshot: screenshots.map((shot) => `${siteUrl}${shot.src}`),
    author: { "@type": "Person", name: "Spencer Shwetz" },
    url: `${siteUrl}/`,
    sameAs: [appStoreUrl],
    downloadUrl: appStoreUrl,
    installUrl: appStoreUrl,
    description: product.description,
    featureList: product.features,
    offers: {
      "@type": "Offer",
      name: "Free download",
      price: "0",
      priceCurrency: "USD",
      description:
        "Free to download on the App Store. Full access requires an in-app purchase, with one-time purchase and subscription options available.",
      url: appStoreUrl,
      availability: "https://schema.org/InStock",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: product.name,
    url: `${siteUrl}/`,
    description: product.description,
    publisher: {
      "@type": "Person",
      name: "Spencer Shwetz",
      email: supportEmail,
      sameAs: [appStoreUrl],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="heroBackdrop" aria-hidden="true" />
          <nav className="topbar" aria-label="Primary navigation">
            <Link className="brand" href="/">
              <Image src="/product/app-icon.png" alt="Spencer's Camera app icon" width={42} height={42} sizes="42px" />
              <span>{product.name}</span>
            </Link>
            <div className="navLinks">
              <Link href="/docs">Docs</Link>
              <Link href="/faq">FAQ</Link>
              <a href="#features">Features</a>
            </div>
          </nav>

          <div className="heroInner">
            <div className="heroCopy">
              <p className="eyebrow">{product.subtitle}</p>
              <h1 id="hero-title">Spencer&apos;s Camera</h1>
              <p className="heroLead">
                Lock your shutter angle as the light changes. Shoot in Apple
                Log and preview your own LUT while you record.
              </p>
              <div className="heroActions">
                <AppStoreBadge location="hero" />
                <Link className="secondaryCta" href="/docs">
                  Camera guide
                </Link>
              </div>
            </div>

            <div className="phoneStage">
              <Image
                className="phoneShot"
                src={screenshots[0].src}
                alt={screenshots[0].alt}
                width={784}
                height={1600}
                sizes="(max-width: 720px) 72vw, 360px"
                preload
              />
            </div>
          </div>
        </section>

        <section id="features" className="section featureIntro">
          <div className="sectionCopy">
            <p className="sectionKicker">Camera controls</p>
            <h2>Manual exposure or shutter priority?</h2>
            <p>
              For an interview under steady lights, lock both shutter and ISO.
              For a walk from shade into sunlight, choose Shutter Priority.
              Spencer’s Camera adjusts ISO while keeping your shutter angle
              fixed, so motion blur stays consistent.
            </p>
          </div>
          <div className="featureGrid">
            {featureGroups.map((feature) => (
              <article className="feature" key={feature.title}>
                <p>{feature.eyebrow}</p>
                <h3>{feature.title}</h3>
                <span>{feature.body}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="imageStrip" aria-label="Spencer's Camera screenshots">
          {screenshots.slice(1).map((shot) => (
            <figure key={shot.src}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={784}
                height={1600}
                sizes="(max-width: 900px) 42vw, 280px"
                loading="lazy"
              />
              <figcaption>{shot.title}</figcaption>
            </figure>
          ))}
        </section>

        <section className="creatorNote" aria-labelledby="creator-note-title">
          <div>
            <p className="sectionKicker">From Spencer</p>
            <h2 id="creator-note-title">A camera app with a name behind it.</h2>
          </div>
          <div className="creatorNoteCopy">
            <p>
              My background is in the film industry as a Digital Imaging
              Technician, where technology and storytelling meet every day.
              Spencer&apos;s Camera came from that same place: wanting an iOS video
              camera that feels fast on set, serious about the image, and still
              personal.
            </p>
            <p>
              The app took months of nights after work to turn what was in my
              head into something real. Spencer&apos;s Camera started as a working
              title, but I kept the name because I wanted the accountability.
              I hope it helps you get better at your craft, capture what matters,
              and tell your story.
            </p>
            <p className="signature">Made by Spencer.</p>
          </div>
        </section>

        <section className="section workflowBand">
          <div className="sectionCopy">
            <p className="sectionKicker">Workflow</p>
            <h2>Recording formats and monitoring.</h2>
          </div>
          <div className="workflowList">
            <article>
              <h3>Capture</h3>
              <p>
                24 to 240 fps, 4K, Open Gate, H.264, HEVC, Dolby Vision, HLG HDR,
                Apple Log, Apple Log 2, ProRes RAW, and ProRes RAW HQ on
                supported devices.
              </p>
            </article>
            <article>
              <h3>Monitor</h3>
              <p>
                LUT preview, EL Zone, audio metering, timecode, recording
                indicators, aspect guides, grid, center markers, level feedback,
                and external monitor support.
              </p>
            </article>
            <article>
              <h3>Control</h3>
              <p>
                Camera Control button, Apple Watch, AirPods stem controls, custom
                function buttons, lens presets, remote camera, and external
                storage support.
              </p>
            </article>
          </div>
        </section>

        <section className="docsTeaser">
          <div>
            <p className="sectionKicker">Docs</p>
            <h2>Set up your first shoot.</h2>
          </div>
          <p>
            Start with <Link href="/docs#exposure-controls">exposure settings</Link>,
            load a <Link href="/docs#color-grading-luts">custom LUT</Link> or
            pair a <Link href="/docs#remote-camera">remote camera</Link>.
          </p>
          <Link className="textLink" href="/docs">
            Open documentation
          </Link>
        </section>

        <section className="section faqPreview">
          <div className="sectionCopy">
            <p className="sectionKicker">FAQ</p>
            <h2>Before you download</h2>
            <Link className="textLink" href="/faq">
              All camera FAQs
            </Link>
          </div>
          <div className="faqList">
            {homepageFaqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="finalCta">
          <Image src="/product/app-icon.png" alt="Spencer's Camera app icon" width={72} height={72} sizes="72px" />
          <p className="sectionKicker">Spencer&apos;s Camera</p>
          <h2>Get {product.storeName} on the App Store.</h2>
          <AppStoreBadge location="final-cta" />
        </section>
      </main>
    </>
  );
}
