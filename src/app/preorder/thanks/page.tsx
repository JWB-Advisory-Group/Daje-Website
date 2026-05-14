import type { Metadata } from "next";
import Link from "next/link";
import { contact, reviewsMeta } from "@/lib/daje-data";
import { ThanksClient } from "./thanks-client";

export const metadata: Metadata = {
  title: "Your pre-order is on its way to Daje",
  description:
    "Daje confirms availability, timing, and payment before baking. Your request is in our inbox.",
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <main id="top" className="thanks-page">
      <section className="container thanks-shell">
        <p className="section-num">Pre-order received</p>
        <h1>
          Grazie<span>.</span>
        </h1>
        <p className="thanks-lede">
          Your text request just opened in your messaging app. Hit send when
          you&apos;re ready, and Daje will reply to confirm availability, pickup
          timing, and payment before we bake.
        </p>

        <ThanksClient />

        <div className="thanks-grid">
          <article>
            <h2>What happens next</h2>
            <ol>
              <li>You send the pre-filled text from your phone.</li>
              <li>Daje reviews it and replies with confirmation + payment.</li>
              <li>We bake fresh and text when your order is ready for pickup.</li>
            </ol>
          </article>
          <article>
            <h2>Need to change something?</h2>
            <p>
              Reply to the same text thread. Or call{" "}
              <a href={`tel:${contact.phone.replace(/\D/g, "")}`}>
                {contact.phone}
              </a>{" "}
              during open hours.
            </p>
          </article>
          <article className="thanks-upsell">
            <h2>While you wait</h2>
            <p>
              Loved your last Daje pickup? A 30-second Google review helps
              another Medfield family find us.
            </p>
            <a
              className="button primary"
              href={reviewsMeta.googleProfileUrl}
              rel="noreferrer noopener"
              target="_blank"
            >
              Leave a Google review
            </a>
          </article>
        </div>

        <div className="thanks-footer">
          <Link className="button secondary" href="/">
            Back to Daje
          </Link>
          <Link className="button secondary" href="/#menu-start">
            View today&apos;s menu
          </Link>
        </div>
      </section>
    </main>
  );
}
