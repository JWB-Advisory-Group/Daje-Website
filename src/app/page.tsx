import Image from "next/image";
import { AtSign, CalendarCheck, Clock3, MapPin, MessageSquareText, Phone, Sparkles, Star, Wheat } from "lucide-react";
import { OrderSystem } from "@/components/order-system";
import { GoogleReviews } from "@/components/google-reviews";
import {
  answerBlocks,
  brand,
  breads,
  bundles,
  contact,
  customerFavorites,
  dolci,
  faqs,
  focaccia,
  hours,
  images,
  neighbors,
  owners,
  revenueFeatures,
  reviewsMeta,
  specialOrders,
  trustProof,
  upcomingHoliday,
} from "@/lib/daje-data";

const menuItemToSchema = (item: { name: string; notes: string; price?: number; regularPrice?: number }) => ({
  "@type": "MenuItem",
  name: item.name,
  description: item.notes,
  offers: item.price || item.regularPrice
    ? {
        "@type": "Offer",
        price: item.price ?? item.regularPrice,
        priceCurrency: "USD",
        availability: "https://schema.org/LimitedAvailability",
      }
    : undefined,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Bakery", "Restaurant", "LocalBusiness"],
      "@id": "https://www.dajemedfield.com/#bakery",
      name: "Daje Medfield",
      alternateName: ["Daje", "Daje Bakery", "Daje Roman Bakery"],
      description: `Daje is a Roman-style Italian bakery at ${contact.address} in ${contact.city}, ${contact.state}. Crafted by hand. Rooted in Italy. Walk-ins are welcome while fresh goods last; pre-orders and special orders help guarantee specific focaccia, bread, pastries, antipasto, holidays, and recurring pickup needs.`,
      url: "https://www.dajemedfield.com/",
      logo: "https://www.dajemedfield.com/photos/daje-made-with-love.png",
      image: [
        "https://www.dajemedfield.com/photos/p-hero-rossa.jpg",
        "https://www.dajemedfield.com/photos/p-antipasto-board.jpg",
        "https://www.dajemedfield.com/photos/p-bomboloni-dusted.jpg",
        "https://www.dajemedfield.com/photos/p-bread-loaves.jpg",
        "https://www.dajemedfield.com/photos/p-storefront.jpg",
      ],
      telephone: `+1-${contact.phone}`,
      priceRange: "$",
      slogan: brand.shortSlogan,
      servesCuisine: ["Italian", "Roman", "Focaccia Romana", "Italian Bakery", "Bomboloni", "Croissants", "Antipasto"],
      menu: "https://www.dajemedfield.com/#menu",
      hasMap: "https://maps.google.com/?q=26+Park+St,+Medfield+MA+02052",
      paymentAccepted: "Cash, Credit Card",
      acceptsReservations: false,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: reviewsMeta.aggregateRating,
        reviewCount: reviewsMeta.totalReviews,
        bestRating: 5,
        worstRating: 1,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressLocality: contact.city,
        addressRegion: contact.state,
        postalCode: contact.zip,
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: contact.lat,
        longitude: contact.lng,
      },
      openingHoursSpecification: hours
        .filter((h) => h.opens && h.closes)
        .map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.day,
          opens: h.opens,
          closes: h.closes,
        })),
      areaServed: neighbors.map((name) => ({ "@type": "City", name })),
      sameAs: [contact.instagram],
      potentialAction: {
        "@type": "OrderAction",
        name: "Pre-order and special order by text",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `sms:${contact.preorderSms}`,
          actionPlatform: ["http://schema.org/MobileWebPlatform", "http://schema.org/IOSPlatform", "http://schema.org/AndroidPlatform"],
        },
      },
    },
    {
      "@type": "Menu",
      "@id": "https://www.dajemedfield.com/#menu",
      name: "Daje Medfield Pre-Order Menu",
      description: "Limited-availability Italian bakery menu for walk-ins, pre-orders, special orders, holidays, and recurring pickup requests.",
      hasMenuSection: [
        { "@type": "MenuSection", name: "Focaccia", hasMenuItem: focaccia.map(menuItemToSchema) },
        { "@type": "MenuSection", name: "Dolci", hasMenuItem: dolci.map(menuItemToSchema) },
        { "@type": "MenuSection", name: "Bread", hasMenuItem: breads.map(menuItemToSchema) },
        { "@type": "MenuSection", name: "Special Orders", hasMenuItem: specialOrders.map(menuItemToSchema) },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const quickTextBody = "Hi Daje, I would like to pre-order for pickup. My name is __.";
const quickTextHref = `sms:${contact.preorderSms}?&body=${encodeURIComponent(quickTextBody)}`;
const mapHref = "https://maps.google.com/?q=26+Park+St,+Medfield+MA+02052";
const jsonLdPayload = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload }} />

      <div className="ribbon" aria-label="Daje quick information">
        <div className="ribbon-track">
          <span>Pre-order text {contact.preorderText}</span>
          <span>{brand.shortSlogan}</span>
          <span>Walk-ins welcome while supply lasts</span>
          <span>Pre-order to guarantee favorites</span>
          <span>Roman-style focaccia</span>
          <span>Bomboloni</span>
          <span>Hand-laminated croissants</span>
          <span>{contact.address}, {contact.city} {contact.state}</span>
          <span>Made fresh daily</span>
        </div>
      </div>

      <a className="skip-link" href="#top">Skip to main content</a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Daje Medfield home">
          <span className="brand-copy">
            <span>Daje<span>.</span></span>
            <small>Roman bakery · Medfield</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#menu-start">Menu</a>
          <a href="#party-orders">Party Orders</a>
          <a href="#story">Story</a>
          <a href="#visit-start">Visit</a>
        </nav>
        <a className="nav-cta" href={quickTextHref}>
          <MessageSquareText size={16} />
          Text to pre-order
        </a>
      </header>

      <main id="top">
        {upcomingHoliday.enabled ? (
          <a className="holiday-banner" href={quickTextHref}>
            <span className="micro">Holiday pre-orders open</span>
            <strong>{upcomingHoliday.name} pickup {upcomingHoliday.pickupDate}</strong>
            <span className="holiday-banner-meta">Order by {upcomingHoliday.orderBy} · {upcomingHoliday.copy}</span>
          </a>
        ) : null}

        <section className="hero container">
          <div className="hero-copy">
            <p className="slogan-line">{brand.slogan}</p>
            <h1>
              Roman focaccia,<br />
              warm out of the oven<span>.</span>
            </h1>
            <p className="hero-lede">
              Slow-fermented focaccia, hand-laminated croissants, and bomboloni —
              baked fresh on Park Street. Walk in for the case while it lasts,
              or text to reserve a tray for the weekend.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={quickTextHref}>Text to Pre-Order</a>
              <a className="button secondary" href="#menu-start">View Menu</a>
              <a className="button tertiary" href="#party-orders">Plan a Party Order →</a>
            </div>
            <div className="hero-proof" aria-label="Daje at a glance">
              <span className="hero-proof-rating">
                <Star size={14} aria-hidden="true" fill="currentColor" strokeWidth={0} />
                <strong>{reviewsMeta.aggregateRating.toFixed(1)}</strong>
                <small>· {reviewsMeta.totalReviews} Google reviews</small>
              </span>
              <span className="hero-proof-sep" aria-hidden="true">·</span>
              <span>Open Tue-Sun · {contact.address}</span>
            </div>
            <div className="hero-meta" aria-label="Bakery details">
              <div>
                <span>Fresh case</span>
                <strong>Tue-Fri 6a-4p</strong>
              </div>
              <div>
                <span>Weekend</span>
                <strong>Sat-Sun 8a-2p</strong>
              </div>
              <div>
                <span>Text ahead</span>
                <strong>{contact.preorderText}</strong>
              </div>
              <div>
                <span>Pickup</span>
                <strong>{contact.address}</strong>
              </div>
            </div>
          </div>
          <div className="hero-media">
            <Image
              src={images.hero}
              alt="Rossa alla Romana focaccia — tomato, chili, olives, and herbs on slow-fermented Roman dough"
              width={1200}
              height={1600}
              sizes="(max-width: 760px) 100vw, 624px"
              priority
              fetchPriority="high"
              loading="eager"
            />
            <div className="hero-media-note">
              <strong>Pre-order to guarantee</strong>
              <span>Fresh batches move quickly.</span>
            </div>
          </div>
          <div className="availability-grid" aria-label="Daje availability promise">
            <article>
              <Wheat aria-hidden="true" />
              <h2>Walk in early.</h2>
              <p>Fresh goods are limited, and the case is strongest early. Come by for the day&apos;s bake while it lasts.</p>
            </article>
            <article>
              <Clock3 aria-hidden="true" />
              <h2>Text to guarantee.</h2>
              <p>If you need a specific flavor, quantity, or pickup window, start with a text request and wait for Daje to confirm.</p>
            </article>
            <article>
              <CalendarCheck aria-hidden="true" />
              <h2>Plan the weekend.</h2>
              <p>Full sheet focaccia, antipasto boards, office lunches, and holidays need clear lead time so the kitchen can bake fresh.</p>
            </article>
          </div>
        </section>

        <section className="case container" aria-labelledby="case-title">
          <div className="case-head">
            <div>
              <p className="section-num">From the case</p>
              <h2 id="case-title">{customerFavorites.heading}</h2>
            </div>
            <p>{customerFavorites.copy}</p>
          </div>
          <div className="case-rail">
            {customerFavorites.items.map((item) => (
              <a className="case-tile" href={quickTextHref} key={item.name}>
                <div className="case-tile-media">
                  <Image src={item.image} alt={item.name} width={240} height={180} sizes="(max-width: 760px) 70vw, 240px" />
                </div>
                <div className="case-tile-body">
                  <strong>{item.name}</strong>
                  <span>{item.note}</span>
                  <em>Reserve before sell-out →</em>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="quick-order container" aria-label="Ways to order from Daje">
          <a href={quickTextHref}>
            <span>Quick Text Order</span>
            <strong>Already know what you want?</strong>
            <small>Open a short text to start a pickup request.</small>
          </a>
          <a href="#menu-start">
            <span>Build Pickup Order</span>
            <strong>Focaccia, dolci, and bread.</strong>
            <small>Choose items, pickup date, and window.</small>
          </a>
          <a href="#party-orders">
            <span>Plan Party Order</span>
            <strong>Full sheets, boards, and offices.</strong>
            <small>Use advance notice for larger quantities.</small>
          </a>
        </section>

        <section className="storefront">
          <div className="storefront-inner">
            <Image
              src={images.storefront}
              alt="Inside Daje on Park Street — Italian baguettes in the bread basket against the warm yellow wall of the bakery"
              width={1200}
              height={1600}
              sizes="(max-width: 760px) 100vw, 360px"
            />
            <p>{owners.primary} &amp; {owners.partner}, Park Street since {owners.since}. Roman craft, MetroWest warmth.</p>
          </div>
        </section>

        <section id="party-orders" className="party-section container">
          <div className="party-head">
            <div>
              <p className="section-num">01 - Party and catering</p>
              <h2>Make the table feel Italian.</h2>
            </div>
            <p>
              Focaccia sheets, antipasto boards, pastry reservations, office lunches, holidays, and family gatherings belong in a
              clear pre-order path, not a vague last-minute text.
            </p>
          </div>
          <div className="revenue-grid">
            {revenueFeatures.map((item) => (
              <article key={item.id}>
                <Image src={item.image} alt="" width={360} height={230} />
                <div>
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <a href={item.href}>{item.cta}</a>
                </div>
              </article>
            ))}
          </div>
          <div className="proof-strip" aria-label="Why customers trust Daje orders">
            {trustProof.map((proof) => (
              <div key={proof.label}>
                <span>{proof.label}</span>
                <strong>{proof.value}</strong>
                <p>{proof.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="bundles" className="bundles container" aria-labelledby="bundles-title">
          <div className="bundles-head">
            <div>
              <p className="section-num">Pickup bundles</p>
              <h2 id="bundles-title">One tap. Whole table fed.</h2>
            </div>
            <p>Pre-built combos for the moments customers ask about most. Each bundle is a single text-ready request.</p>
          </div>
          <div className="bundles-grid">
            {bundles.map((bundle) => (
              <article className="bundle-card" key={bundle.id}>
                <div className="bundle-media">
                  <Image src={bundle.image} alt={bundle.name} width={360} height={230} sizes="(max-width: 760px) 100vw, 360px" />
                  {bundle.badge ? <span className="bundle-badge">{bundle.badge}</span> : null}
                </div>
                <div className="bundle-body">
                  <p className="bundle-serves">Serves {bundle.serves} · ${bundle.price}</p>
                  <h3>{bundle.name}</h3>
                  <p>{bundle.copy}</p>
                  <ul>
                    {bundle.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <a className="button primary" href={quickTextHref}>
                    Text to reserve
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div id="menu-start" className="anchor-target" aria-hidden="true" />
        <section id="menu" className="menu-section container">
          <OrderSystem />
        </section>

        <GoogleReviews />

        <section id="story" className="story container">
          <div className="story-image">
            <Image
              src={images.shop}
              alt="Trays of just-baked Roman focaccia stacked at the Daje counter, ready for the case"
              width={1200}
              height={1600}
              sizes="(max-width: 980px) 100vw, 538px"
            />
          </div>
          <div className="story-copy">
            <p className="section-num">02 - Our story</p>
            <h2>A Roman bakery in Medfield.</h2>
            <p>
              {owners.story}
            </p>
            <p>
              The advantage is not novelty. It is quality people can feel: slow-fermented focaccia, pastry cream made in
              house, croissants folded by hand, and a bakery case that changes with the morning because freshness matters.
            </p>
            <div className="credentials">
              <div><span>Style</span><strong>Focaccia romana</strong></div>
              <div><span>Fermentation</span><strong>24-48 hours</strong></div>
              <div><span>Pastry</span><strong>Bomboloni + cornetti</strong></div>
              <div><span>Orders</span><strong>Payment-confirmed</strong></div>
            </div>
            <p className="story-signoff">{owners.signoff}</p>
          </div>
        </section>

        <section id="craft" className="craft">
          <div className="container">
            <p className="section-num">03 - The craft</p>
            <h2>Fresh food needs planning.</h2>
            <div className="craft-grid">
              <article>
                <Sparkles />
                <h3>Slow-fermented dough</h3>
                <p>Roman focaccia rests cold for flavor, structure, and a crisp, airy bite.</p>
              </article>
              <article>
                <Sparkles />
                <h3>Handmade pastry</h3>
                <p>Bomboloni, muffins, and croissants are handled like bakery work, not commodity inventory.</p>
              </article>
              <article>
                <Sparkles />
                <h3>Advance-order discipline</h3>
                <p>Five-day notice, pickup details, and payment confirmation protect the bakery from waste while keeping the customer path easy.</p>
              </article>
              <article>
                <Sparkles />
                <h3>Pickup accountability</h3>
                <p>Name, phone, pickup window, and order ID travel together to reduce confusion and no-shows.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="gallery container" aria-label="Daje bakery photos">
          <div className="gallery-head">
            <div>
              <p className="section-num">04 - From the case</p>
              <h2>What people come back for.</h2>
            </div>
            <p>A few frames from the bench, the case, and the morning rush. Focaccia trays, hand-folded croissants, sugared bomboloni, and the bread basket — straight from Park Street.</p>
          </div>
          <div className="photo-rail">
            {images.carousel.map((image) => (
              <figure key={image.src}>
                <Image src={image.src} alt={image.title} width={229} height={164} />
                <figcaption>
                  <strong>{image.title}</strong>
                  <span>{image.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div id="visit-start" className="anchor-target" aria-hidden="true" />
        <section id="visit" className="visit container">
          <div>
            <p className="section-num">05 - Visit</p>
            <h2>Park Street, Medfield.</h2>
          </div>
          <div className="visit-grid">
            <article>
              <h3>Hours</h3>
              {hours.map((row) => (
                <div className="hour-row" key={row.day}>
                  <span>{row.day}</span>
                  <strong>{row.label}</strong>
                </div>
              ))}
            </article>
            <article>
              <h3>Find and reach us</h3>
              <p className="address">{contact.address}<br />{contact.city}, {contact.state} {contact.zip}</p>
              <a href={`tel:${contact.phone.replace(/\D/g, "")}`}><Phone size={16} /> {contact.phone}</a>
              <a href={quickTextHref}><MessageSquareText size={16} /> Text {contact.preorderText}</a>
              <a href={mapHref} target="_blank" rel="noreferrer"><MapPin size={16} /> Google Maps</a>
              <a href={contact.instagram} target="_blank" rel="noreferrer"><AtSign size={16} /> @daje.medfield</a>
            </article>
          </div>
        </section>

        <section className="faq container" aria-labelledby="faq-title">
          <div>
            <p className="section-num">06 - Questions</p>
            <h2 id="faq-title">Answers for customers.</h2>
          </div>
          <div>
            <div className="answer-grid" aria-label="Fast answers about Daje">
              {answerBlocks.map((item) => (
                <article key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-mark">Daje<span>.</span></div>
            <p>{brand.slogan} Roman-style focaccia, bread, bomboloni, croissants, antipasto, and Italian bakery craft in Medfield, Massachusetts.</p>
          </div>
          <div>
            <h3>Pre-order</h3>
            <a href="#menu-start">Build an order</a>
            <a href={quickTextHref}>Text {contact.preorderText}</a>
            <a href={`tel:${contact.phone.replace(/\D/g, "")}`}>Call {contact.phone}</a>
          </div>
          <div>
            <h3>Nearby towns</h3>
            <p>{neighbors.join(" - ")}</p>
          </div>
        </div>
      </footer>

      <nav className="mobile-action-bar" aria-label="Daje quick actions">
        <a href={quickTextHref}><MessageSquareText size={18} /><span>Text</span></a>
        <a href={`tel:${contact.phone.replace(/\D/g, "")}`}><Phone size={18} /><span>Call</span></a>
        <a href="#menu-start"><Wheat size={18} /><span>Menu</span></a>
        <a href={mapHref} target="_blank" rel="noreferrer"><MapPin size={18} /><span>Map</span></a>
      </nav>
    </>
  );
}
