"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { ReviewsResponse } from "@/app/api/reviews/route";

type Props = {
  initialData?: ReviewsResponse | null;
};

function StarRow({ value, size = 14 }: { value: number; size?: number }) {
  const full = Math.round(value);
  return (
    <span className="star-row" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          aria-hidden="true"
          key={i}
          size={size}
          fill={i < full ? "currentColor" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

function ReviewCard({
  author,
  rating,
  text,
  relativeTime,
}: {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
}) {
  return (
    <article className="review-card">
      <Quote aria-hidden="true" className="review-quote-mark" size={28} />
      <StarRow value={rating} />
      <p className="review-text">&ldquo;{text}&rdquo;</p>
      <footer className="review-meta">
        <span className="review-avatar review-avatar-fallback" aria-hidden="true">
          {author.slice(0, 1).toUpperCase()}
        </span>
        <span className="review-author">
          <strong>{author}</strong>
          <small>{relativeTime}</small>
        </span>
      </footer>
    </article>
  );
}

export function GoogleReviews({ initialData = null }: Props) {
  const [data, setData] = useState<ReviewsResponse | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialData) return;

    let cancelled = false;
    fetch("/api/reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!cancelled && json) setData(json as ReviewsResponse);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [initialData]);

  function scrollRail(delta: number) {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: delta, behavior: "smooth" });
  }

  if (loading && !data) {
    return (
      <section className="reviews container" aria-label="Daje customer reviews">
        <div className="reviews-skeleton" aria-hidden="true" />
      </section>
    );
  }

  if (!data) return null;

  return (
    <section className="reviews container" aria-labelledby="reviews-title">
      <header className="reviews-head">
        <div>
          <p className="section-num">In their words</p>
          <h2 id="reviews-title">
            What people in Medfield<span>.</span>
            <br />
            and MetroWest say.
          </h2>
        </div>
        <div className="reviews-aggregate">
          <div className="reviews-aggregate-score">
            <strong>{data.rating.toFixed(1)}</strong>
            <StarRow value={data.rating} size={16} />
          </div>
          <p className="reviews-aggregate-meta">
            <span>{data.total} reviews on Google</span>
            <a href={data.googleProfileUrl} rel="noreferrer noopener" target="_blank">
              Read more on Google →
            </a>
          </p>
        </div>
      </header>

      <div className="reviews-rail-wrap">
        <button
          aria-label="Scroll reviews left"
          className="reviews-nav reviews-nav-prev"
          onClick={() => scrollRail(-360)}
          type="button"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="reviews-rail" ref={railRef} role="list">
          {data.reviews.map((r, idx) => (
            <div key={`${r.author}-${idx}`} role="listitem">
              <ReviewCard {...r} />
            </div>
          ))}
        </div>
        <button
          aria-label="Scroll reviews right"
          className="reviews-nav reviews-nav-next"
          onClick={() => scrollRail(360)}
          type="button"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
