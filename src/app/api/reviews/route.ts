import { NextResponse } from "next/server";
import { curatedReviews, reviewsMeta } from "@/lib/daje-data";

export type ReviewItem = {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
};

export type ReviewsResponse = {
  rating: number;
  total: number;
  reviews: ReviewItem[];
  googleProfileUrl: string;
  generatedAt: string;
};

// Curated reviews are the homepage source of truth.
// "Newest" is not the same as "best" — six hand-picked, on-brand
// quotes convert better than a random Google feed.
export const revalidate = 3600;

export async function GET() {
  const payload: ReviewsResponse = {
    rating: reviewsMeta.aggregateRating,
    total: reviewsMeta.totalReviews,
    reviews: curatedReviews.map((r) => ({
      author: r.author,
      rating: r.rating,
      text: r.text,
      relativeTime: r.relativeTime,
    })),
    googleProfileUrl: reviewsMeta.googleProfileUrl,
    generatedAt: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
