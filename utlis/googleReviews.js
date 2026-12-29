// Google reviews for the testimonials section.
// Refresh the data with `npm run sync:reviews`, then redeploy.
//
// Import this from server components (pages) only and pass the result down as
// props, so the full JSON file isn't shipped to the browser.
import data from "@/data/google-reviews.json";

const MIN_RATING = 4;
const MIN_LENGTH = 40; // skips rating-only and "10/10" style reviews

const reviews = data.reviews || [];

const formatDate = (isoDate) =>
  new Intl.DateTimeFormat("en-NZ", {
    month: "long",
    year: "numeric",
    timeZone: "Pacific/Auckland",
  }).format(new Date(isoDate));

const average = reviews.length
  ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  : 0;

const items = reviews
  .filter(
    (review) =>
      review.rating >= MIN_RATING &&
      (review.snippet || "").trim().length >= MIN_LENGTH
  )
  .sort((a, b) => new Date(b.iso_date) - new Date(a.iso_date))
  .map((review) => ({
    id: review.review_id,
    name: review.user.name,
    avatar: review.user.thumbnail || null,
    rating: review.rating,
    text: review.snippet.trim(),
    date: formatDate(review.iso_date),
    link: review.link,
  }));

// `average` and `total` cover every synced review, not just the ones shown.
export const getGoogleReviews = (limit = 6) => ({
  items: items.slice(0, limit),
  average: average.toFixed(1),
  total: reviews.length,
  url: `https://search.google.com/local/reviews?placeid=${data.placeId}`,
});
